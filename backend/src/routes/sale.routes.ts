import { Router } from 'express';
import { SaleController } from '../controllers/sale.controller';

const router = Router();
const controller = new SaleController();

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', controller.create);
router.put('/:id/cancel', controller.cancel);

export { router as saleRoutes };
