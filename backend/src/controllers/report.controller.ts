import { Request, Response } from 'express';
import { ReportService } from '../services/report.service';
import { asyncHandler } from '../utils/asyncHandler';

const service = new ReportService();

export class ReportController {
  getDashboard = asyncHandler(async (_req: Request, res: Response) => {
    const data = await service.getDashboard();
    res.json({ success: true, data });
  });

  getSalesReport = asyncHandler(async (req: Request, res: Response) => {
    const { from, to, groupBy = 'day' } = req.query;
    const data = await service.getSalesReport({
      from: from as string,
      to: to as string,
      groupBy: groupBy as string,
    });
    res.json({ success: true, data });
  });

  getTopProducts = asyncHandler(async (req: Request, res: Response) => {
    const { limit = '10', from, to } = req.query;
    const data = await service.getTopProducts({
      limit: Number(limit),
      from: from as string,
      to: to as string,
    });
    res.json({ success: true, data });
  });

  getInventory = asyncHandler(async (_req: Request, res: Response) => {
    const data = await service.getInventory();
    res.json({ success: true, data });
  });

  getStockMovements = asyncHandler(async (req: Request, res: Response) => {
    const { from, to, type } = req.query;
    const data = await service.getStockMovementsReport({
      from: from as string,
      to: to as string,
      type: type as string,
    });
    res.json({ success: true, data });
  });
}
