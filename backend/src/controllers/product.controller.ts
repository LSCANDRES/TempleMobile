import { Request, Response } from 'express';
import { ProductService } from '../services/product.service';
import { asyncHandler } from '../utils/asyncHandler';

const service = new ProductService();

export class ProductController {
  getAll = asyncHandler(async (req: Request, res: Response) => {
    const { page = '1', limit = '10', search, categoryId } = req.query;
    const result = await service.getAll({
      page: Number(page),
      limit: Number(limit),
      search: search as string,
      categoryId: categoryId ? Number(categoryId) : undefined,
    });
    res.json({ success: true, ...result });
  });

  getById = asyncHandler(async (req: Request, res: Response) => {
    const product = await service.getById(Number(req.params.id));
    res.json({ success: true, data: product });
  });

  create = asyncHandler(async (req: Request, res: Response) => {
    const product = await service.create(req.body);
    res.status(201).json({ success: true, data: product });
  });

  update = asyncHandler(async (req: Request, res: Response) => {
    const product = await service.update(Number(req.params.id), req.body);
    res.json({ success: true, data: product });
  });

  delete = asyncHandler(async (req: Request, res: Response) => {
    await service.delete(Number(req.params.id));
    res.json({ success: true, message: 'Producto eliminado correctamente' });
  });

  getLowStock = asyncHandler(async (_req: Request, res: Response) => {
    const products = await service.getLowStock();
    res.json({ success: true, data: products });
  });
}
