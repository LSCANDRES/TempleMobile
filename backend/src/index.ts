import express from 'express';
import cors from 'cors';
import { errorHandler } from './middlewares/errorHandler';
import { categoryRoutes } from './routes/category.routes';
import { productRoutes } from './routes/product.routes';
import { stockRoutes } from './routes/stock.routes';
import { saleRoutes } from './routes/sale.routes';
import { reportRoutes } from './routes/report.routes';

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares globales
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Rutas
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/stock', stockRoutes);
app.use('/api/sales', saleRoutes);
app.use('/api/reports', reportRoutes);

// Middleware de manejo de errores (siempre al final)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});

export default app;
