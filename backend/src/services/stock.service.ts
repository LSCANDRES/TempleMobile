import prisma from '../lib/prisma';
import { AppError } from '../middlewares/errorHandler';

interface ProductWithCategory {
  id: number;
  sku: string;
  name: string;
  stock: number;
  minStock: number;
  category: { name: string };
}

interface GetMovementsParams {
  page: number;
  limit: number;
  type?: string;
  productId?: number;
}

interface EntryData {
  productId: number;
  quantity: number;
  reason?: string;
}

interface AdjustmentData {
  productId: number;
  quantity: number; // positivo = sumar, negativo = restar
  reason: string;   // obligatorio en ajustes
}

export class StockService {
  async getMovements({ page, limit, type, productId }: GetMovementsParams) {
    const skip = (page - 1) * limit;
    const where: any = {};

    if (type) {
      where.type = type;
    }

    if (productId) {
      where.productId = productId;
    }

    const [movements, total] = await Promise.all([
      prisma.stockMovement.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          product: { select: { id: true, sku: true, name: true } },
        },
      }),
      prisma.stockMovement.count({ where }),
    ]);

    return {
      data: movements,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getMovementsByProduct(productId: number) {
    return prisma.stockMovement.findMany({
      where: { productId },
      orderBy: { createdAt: 'desc' },
      include: {
        product: { select: { id: true, sku: true, name: true } },
      },
    });
  }

  async registerEntry(data: EntryData) {
    const product = await prisma.product.findUnique({
      where: { id: data.productId },
    });

    if (!product) {
      throw new AppError('Producto no encontrado', 404);
    }

    if (data.quantity <= 0) {
      throw new AppError('La cantidad debe ser mayor a 0', 400);
    }

    const previousStock = product.stock;
    const newStock = previousStock + data.quantity;

    // Actualizar stock y registrar movimiento en transacción
    const [movement] = await prisma.$transaction([
      prisma.stockMovement.create({
        data: {
          productId: data.productId,
          type: 'ENTRY',
          quantity: data.quantity,
          previousStock,
          newStock,
          reason: data.reason || 'Entrada de mercadería',
        },
        include: {
          product: { select: { id: true, sku: true, name: true } },
        },
      }),
      prisma.product.update({
        where: { id: data.productId },
        data: { stock: newStock },
      }),
    ]);

    return movement;
  }

  async registerAdjustment(data: AdjustmentData) {
    if (!data.reason || data.reason.trim() === '') {
      throw new AppError('El motivo es obligatorio para ajustes de stock', 400);
    }

    const product = await prisma.product.findUnique({
      where: { id: data.productId },
    });

    if (!product) {
      throw new AppError('Producto no encontrado', 404);
    }

    const previousStock = product.stock;
    const newStock = previousStock + data.quantity;

    if (newStock < 0) {
      throw new AppError(
        `Stock insuficiente. Stock actual: ${previousStock}, ajuste: ${data.quantity}`,
        400
      );
    }

    const [movement] = await prisma.$transaction([
      prisma.stockMovement.create({
        data: {
          productId: data.productId,
          type: 'ADJUSTMENT',
          quantity: data.quantity,
          previousStock,
          newStock,
          reason: data.reason,
        },
        include: {
          product: { select: { id: true, sku: true, name: true } },
        },
      }),
      prisma.product.update({
        where: { id: data.productId },
        data: { stock: newStock },
      }),
    ]);

    return movement;
  }

  async getAlerts() {
    // Productos cuyo stock actual es <= al stock mínimo
    const products = await prisma.product.findMany({
      where: {
        active: true,
      },
      select: {
        id: true,
        sku: true,
        name: true,
        stock: true,
        minStock: true,
        category: {
          select: { name: true },
        },
      },
      orderBy: { stock: 'asc' },
    });

    // Filtrar en JS: stock <= minStock
    return products
      .filter((p: ProductWithCategory) => p.stock <= p.minStock)
      .map((p: ProductWithCategory) => ({
        id: p.id,
        sku: p.sku,
        name: p.name,
        stock: p.stock,
        minStock: p.minStock,
        categoryName: p.category.name,
      }));
  }
}
