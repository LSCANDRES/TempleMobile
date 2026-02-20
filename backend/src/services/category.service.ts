import prisma from '../lib/prisma';
import { AppError } from '../middlewares/errorHandler';

export class CategoryService {
  async getAll() {
    return prisma.category.findMany({
      where: { active: true },
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: { products: true },
        },
      },
    });
  }

  async getById(id: number) {
    const category = await prisma.category.findUnique({
      where: { id },
      include: {
        _count: {
          select: { products: true },
        },
      },
    });

    if (!category) {
      throw new AppError('Categoría no encontrada', 404);
    }

    return category;
  }

  async create(data: { name: string; description?: string }) {
    const exists = await prisma.category.findUnique({
      where: { name: data.name },
    });

    if (exists) {
      throw new AppError('Ya existe una categoría con ese nombre', 400);
    }

    return prisma.category.create({
      data: {
        name: data.name,
        description: data.description,
      },
    });
  }

  async update(id: number, data: { name?: string; description?: string; active?: boolean }) {
    await this.getById(id);

    if (data.name) {
      const exists = await prisma.category.findFirst({
        where: { name: data.name, NOT: { id } },
      });

      if (exists) {
        throw new AppError('Ya existe otra categoría con ese nombre', 400);
      }
    }

    return prisma.category.update({
      where: { id },
      data,
    });
  }

  async delete(id: number) {
    await this.getById(id);

    // Desactivar en lugar de eliminar (soft delete)
    return prisma.category.update({
      where: { id },
      data: { active: false },
    });
  }
}
