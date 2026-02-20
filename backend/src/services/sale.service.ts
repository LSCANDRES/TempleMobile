import prisma from '../lib/prisma';
import { AppError } from '../middlewares/errorHandler';

interface GetAllParams {
  page: number;
  limit: number;
  status?: string;
  from?: string;
  to?: string;
}

interface SaleItem {
  productId: number;
  quantity: number;
}

interface CreateSaleData {
  items: SaleItem[];
  discount?: number;
  paymentMethod: 'CASH' | 'CARD' | 'TRANSFER';
}

export class SaleService {
  async getAll({ page, limit, status, from, to }: GetAllParams) {
    const skip = (page - 1) * limit;
    const where: any = {};

    if (status) {
      where.status = status;
    }

    if (from || to) {
      where.date = {};
      if (from) where.date.gte = new Date(from);
      if (to) where.date.lte = new Date(to + 'T23:59:59.999Z');
    }

    const [sales, total] = await Promise.all([
      prisma.sale.findMany({
        where,
        skip,
        take: limit,
        orderBy: { date: 'desc' },
        include: {
          details: {
            include: {
              product: { select: { id: true, sku: true, name: true } },
            },
          },
        },
      }),
      prisma.sale.count({ where }),
    ]);

    return {
      data: sales,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getById(id: number) {
    const sale = await prisma.sale.findUnique({
      where: { id },
      include: {
        details: {
          include: {
            product: { select: { id: true, sku: true, name: true, image: true } },
          },
        },
      },
    });

    if (!sale) {
      throw new AppError('Venta no encontrada', 404);
    }

    return sale;
  }

  async create(data: CreateSaleData) {
    if (!data.items || data.items.length === 0) {
      throw new AppError('La venta debe tener al menos un producto', 400);
    }

    // Validar stock de todos los productos
    const productIds = data.items.map((item) => item.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds }, active: true },
    });

    if (products.length !== productIds.length) {
      throw new AppError('Uno o más productos no existen o están inactivos', 400);
    }

    // Verificar stock suficiente
    for (const item of data.items) {
      const product = products.find((p) => p.id === item.productId);
      if (!product) {
        throw new AppError(`Producto con ID ${item.productId} no encontrado`, 400);
      }
      if (product.stock < item.quantity) {
        throw new AppError(
          `Stock insuficiente para "${product.name}". Disponible: ${product.stock}, Solicitado: ${item.quantity}`,
          400
        );
      }
      if (item.quantity <= 0) {
        throw new AppError('La cantidad debe ser mayor a 0', 400);
      }
    }

    // Generar número de venta
    const saleNumber = await this.generateSaleNumber();

    // Calcular totales
    const details = data.items.map((item) => {
      const product = products.find((p) => p.id === item.productId)!;
      const unitPrice = Number(product.salePrice);
      const subtotal = unitPrice * item.quantity;
      return {
        productId: item.productId,
        quantity: item.quantity,
        unitPrice,
        subtotal,
      };
    });

    const subtotal = details.reduce((sum, d) => sum + d.subtotal, 0);
    const discount = data.discount || 0;
    const total = subtotal - discount;

    if (total < 0) {
      throw new AppError('El descuento no puede ser mayor al subtotal', 400);
    }

    // Crear venta, detalles y movimientos de stock en una transacción
    const sale = await prisma.$transaction(async (tx) => {
      // Crear la venta
      const newSale = await tx.sale.create({
        data: {
          saleNumber,
          subtotal,
          discount,
          total,
          paymentMethod: data.paymentMethod,
          status: 'COMPLETED',
          details: {
            create: details,
          },
        },
        include: {
          details: {
            include: {
              product: { select: { id: true, sku: true, name: true } },
            },
          },
        },
      });

      // Descontar stock y registrar movimientos
      for (const item of data.items) {
        const product = products.find((p) => p.id === item.productId)!;
        const newStock = product.stock - item.quantity;

        await tx.product.update({
          where: { id: item.productId },
          data: { stock: newStock },
        });

        await tx.stockMovement.create({
          data: {
            productId: item.productId,
            type: 'EXIT',
            quantity: item.quantity,
            previousStock: product.stock,
            newStock,
            reason: `Venta #${saleNumber}`,
          },
        });
      }

      return newSale;
    });

    return sale;
  }

  async cancel(id: number, reason: string) {
    if (!reason || reason.trim() === '') {
      throw new AppError('El motivo de anulación es obligatorio', 400);
    }

    const sale = await this.getById(id);

    if (sale.status === 'CANCELLED') {
      throw new AppError('Esta venta ya fue anulada', 400);
    }

    // Anular venta y reponer stock en transacción
    const updatedSale = await prisma.$transaction(async (tx) => {
      const cancelled = await tx.sale.update({
        where: { id },
        data: {
          status: 'CANCELLED',
          cancelReason: reason,
        },
        include: {
          details: {
            include: {
              product: { select: { id: true, sku: true, name: true } },
            },
          },
        },
      });

      // Reponer stock de cada producto
      for (const detail of sale.details) {
        const product = await tx.product.findUnique({
          where: { id: detail.productId },
        });

        if (product) {
          const newStock = product.stock + detail.quantity;

          await tx.product.update({
            where: { id: detail.productId },
            data: { stock: newStock },
          });

          await tx.stockMovement.create({
            data: {
              productId: detail.productId,
              type: 'ENTRY',
              quantity: detail.quantity,
              previousStock: product.stock,
              newStock,
              reason: `Anulación de venta #${sale.saleNumber}`,
            },
          });
        }
      }

      return cancelled;
    });

    return updatedSale;
  }

  private async generateSaleNumber(): Promise<string> {
    const today = new Date();
    const prefix = `V${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}${String(today.getDate()).padStart(2, '0')}`;

    const lastSale = await prisma.sale.findFirst({
      where: {
        saleNumber: { startsWith: prefix },
      },
      orderBy: { saleNumber: 'desc' },
    });

    if (lastSale) {
      const lastNumber = parseInt(lastSale.saleNumber.slice(-4), 10);
      return `${prefix}-${String(lastNumber + 1).padStart(4, '0')}`;
    }

    return `${prefix}-0001`;
  }
}
