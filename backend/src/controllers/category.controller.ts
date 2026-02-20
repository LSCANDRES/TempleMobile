import { Request, Response } from 'express';
import { CategoryService } from '../services/category.service';
import { asyncHandler } from '../utils/asyncHandler';

const service = new CategoryService();

export class CategoryController {
  getAll = asyncHandler(async (_req: Request, res: Response) => {
    const categories = await service.getAll();
    res.json({ success: true, data: categories });
  });

  getById = asyncHandler(async (req: Request, res: Response) => {
    const category = await service.getById(Number(req.params.id));
    res.json({ success: true, data: category });
  });

  create = asyncHandler(async (req: Request, res: Response) => {
    const category = await service.create(req.body);
    res.status(201).json({ success: true, data: category });
  });

  update = asyncHandler(async (req: Request, res: Response) => {
    const category = await service.update(Number(req.params.id), req.body);
    res.json({ success: true, data: category });
  });

  delete = asyncHandler(async (req: Request, res: Response) => {
    await service.delete(Number(req.params.id));
    res.json({ success: true, message: 'Categoría eliminada correctamente' });
  });
}
