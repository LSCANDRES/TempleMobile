import { Request, Response } from 'express';
import { SaleService } from '../services/sale.service';
import { asyncHandler } from '../utils/asyncHandler';

const service = new SaleService();

export class SaleController {
  getAll = asyncHandler(async (req: Request, res: Response) => {
    const { page = '1', limit = '20', status, from, to } = req.query;
    const result = await service.getAll({
      page: Number(page),
      limit: Number(limit),
      status: status as string,
      from: from as string,
      to: to as string,
    });
    res.json({ success: true, ...result });
  });

  getById = asyncHandler(async (req: Request, res: Response) => {
    const sale = await service.getById(Number(req.params.id));
    res.json({ success: true, data: sale });
  });

  create = asyncHandler(async (req: Request, res: Response) => {
    const sale = await service.create(req.body);
    res.status(201).json({ success: true, data: sale });
  });

  cancel = asyncHandler(async (req: Request, res: Response) => {
    const sale = await service.cancel(Number(req.params.id), req.body.reason);
    res.json({ success: true, data: sale });
  });
}
