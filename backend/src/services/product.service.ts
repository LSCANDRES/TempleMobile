import prisma from '../lib/prisma';
import { AppError } from '../middlewares/errorHandler';

interface GetAllParams {
  page: number;
  limit: number;
  search?: string;
  categoryId?: number;
}

interface CreateProductData {
  sku: string;
  name: string;
  description?: string;
  categoryId: number;
  purchasePrice: number;
  salePrice: number;
  stock?: number;
  minStock?: number;
  image?: string;
}

export class ProductService {
  async getAll({ page, limit, search, categoryId }: GetAllParams) {
    const skip = (page - 1) * limit;

    const where: any = { active: true };

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { sku: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (categoryId) {
      where.categoryId = categoryId;
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: { name: 'asc' },
        include: { category: { select: { id: true, name: true } } },
      }),
      prisma.product.count({ where }),
    ]);

    return {
      data: products,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getById(id: number) {
    const product = await prisma.product.findUnique({
      where: { id },
      include: { category: { select: { id: true, name: true } } },
    });

    if (!product) {
      throw new AppError('Producto no encontrado', 404);
    }

    return product;
  }

  async create(data: CreateProductData) {
    // Validar SKU único
    const existsSku = await prisma.product.findUnique({
      where: { sku: data.sku },
    });

    if (existsSku) {
      throw new AppError('Ya existe un producto con ese SKU', 400);
    }

    // Validar que la categoría exista
    const category = await prisma.category.findUnique({
      where: { id: data.categoryId },
    });

    if (!category || !category.active) {
      throw new AppError('La categoría no existe o está inactiva', 400);
    }

    return prisma.product.create({
      data: {
        sku: data.sku,
        name: data.name,
        description: data.description,
        categoryId: data.categoryId,
        purchasePrice: data.purchasePrice,
        salePrice: data.salePrice,
        stock: data.stock || 0,
        minStock: data.minStock || 0,
        image: data.image,
      },
      include: { category: { select: { id: true, name: true } } },
    });
  }

  async update(id: number, data: Partial<CreateProductData>) {
    await this.getById(id);

    if (data.sku) {
      const existsSku = await prisma.product.findFirst({
        where: { sku: data.sku, NOT: { id } },
      });

      if (existsSku) {
        throw new AppError('Ya existe otro producto con ese SKU', 400);
      }
    }

    if (data.categoryId) {
      const category = await prisma.category.findUnique({
        where: { id: data.categoryId },
      });

      if (!category || !category.active) {
        throw new AppError('La categoría no existe o está inactiva', 400);
      }
    }

    return prisma.product.update({
      where: { id },
      data,
      include: { category: { select: { id: true, name: true } } },
    });
  }

  async delete(id: number) {
    await this.getById(id);

    return prisma.product.update({
      where: { id },
      data: { active: false },
    });
  }

  async getLowStock() {
    return prisma.product.findMany({
      where: {
        active: true,
        stock: { lte: prisma.product.fields?.minStock as any },
      },
      include: { category: { select: { id: true, name: true } } },
      orderBy: { stock: 'asc' },
    });
  }
}
