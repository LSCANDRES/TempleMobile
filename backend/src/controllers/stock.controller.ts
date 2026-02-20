import { Request, Response } from 'express';
import { StockService } from '../services/stock.service';
import { asyncHandler } from '../utils/asyncHandler';

const service = new StockService();

export class StockController {
  getMovements = asyncHandler(async (req: Request, res: Response) => {
    const { page = '1', limit = '20', type, productId } = req.query;
    const result = await service.getMovements({
      page: Number(page),
      limit: Number(limit),
      type: type as string,
      productId: productId ? Number(productId) : undefined,
    });
    res.json({ success: true, ...result });
  });

  getMovementsByProduct = asyncHandler(async (req: Request, res: Response) => {
    const movements = await service.getMovementsByProduct(Number(req.params.productId));
    res.json({ success: true, data: movements });
  });

  registerEntry = asyncHandler(async (req: Request, res: Response) => {
    const movement = await service.registerEntry(req.body);
    res.status(201).json({ success: true, data: movement });
  });

  registerAdjustment = asyncHandler(async (req: Request, res: Response) => {
    const movement = await service.registerAdjustment(req.body);
    res.status(201).json({ success: true, data: movement });
  });

  getAlerts = asyncHandler(async (_req: Request, res: Response) => {
    const alerts = await service.getAlerts();
    res.json({ success: true, data: alerts });
  });
}
