import { Router } from 'express';
import { ReportController } from '../controllers/report.controller';

const router = Router();
const controller = new ReportController();

router.get('/dashboard', controller.getDashboard);
router.get('/sales', controller.getSalesReport);
router.get('/top-products', controller.getTopProducts);
router.get('/inventory', controller.getInventory);
router.get('/stock-movements', controller.getStockMovements);

export { router as reportRoutes };
