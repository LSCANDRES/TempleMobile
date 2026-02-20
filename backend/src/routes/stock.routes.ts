import { Router } from 'express';
import { StockController } from '../controllers/stock.controller';

const router = Router();
const controller = new StockController();

router.get('/alerts', controller.getAlerts);
router.get('/movements', controller.getMovements);
router.get('/movements/:productId', controller.getMovementsByProduct);
router.post('/entry', controller.registerEntry);
router.post('/adjustment', controller.registerAdjustment);

export { router as stockRoutes };
