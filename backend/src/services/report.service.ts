import prisma from '../lib/prisma';

interface SalesReportParams {
  from?: string;
  to?: string;
  groupBy?: string;
}

interface TopProductsParams {
  limit: number;
  from?: string;
  to?: string;
}

interface StockMovementsReportParams {
  from?: string;
  to?: string;
  type?: string;
}

export class ReportService {
  async getDashboard() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const [
      salesToday,
      salesMonth,
      totalProducts,
      allProducts,
      recentSales,
    ] = await Promise.all([
      // Ventas del día
      prisma.sale.aggregate({
        where: {
          status: 'COMPLETED',
          date: { gte: today },
        },
        _sum: { total: true },
        _count: true,
      }),
      // Ventas del mes
      prisma.sale.aggregate({
        where: {
          status: 'COMPLETED',
          date: { gte: startOfMonth },
        },
        _sum: { total: true },
        _count: true,
      }),
      // Total de productos activos
      prisma.product.count({ where: { active: true } }),
      // Productos con stock bajo (todos, para contar y listar)
      prisma.product.findMany({
        where: { active: true },
        select: {
          id: true,
          sku: true,
          name: true,
          stock: true,
          minStock: true,
          category: { select: { name: true } },
        },
        orderBy: { stock: 'asc' },
      }),
      // Últimas 5 ventas
      prisma.sale.findMany({
        take: 5,
        orderBy: { date: 'desc' },
        include: {
          _count: { select: { details: true } },
        },
      }),
    ]);

    // Filtrar productos con stock bajo en JS
    const lowStockAll = allProducts
      .filter((p: any) => p.stock <= p.minStock)
      .map((p: any) => ({
        id: p.id,
        sku: p.sku,
        name: p.name,
        stock: p.stock,
        minStock: p.minStock,
        categoryName: p.category.name,
      }));

    return {
      salesToday: {
        count: salesToday._count,
        total: salesToday._sum.total || 0,
      },
      salesMonth: {
        count: salesMonth._count,
        total: salesMonth._sum.total || 0,
      },
      totalProducts,
      lowStockCount: lowStockAll.length,
      recentSales,
      lowStockProducts: lowStockAll.slice(0, 10),
    };
  }

  async getSalesReport({ from, to, groupBy }: SalesReportParams) {
    const where: any = { status: 'COMPLETED' };

    if (from || to) {
      where.date = {};
      if (from) where.date.gte = new Date(from);
      if (to) where.date.lte = new Date(to + 'T23:59:59.999Z');
    }

    const sales = await prisma.sale.findMany({
      where,
      orderBy: { date: 'asc' },
      include: {
        _count: { select: { details: true } },
      },
    });

    // Agrupar según el parámetro
    const grouped = this.groupSales(sales, groupBy || 'day');

    const totals = await prisma.sale.aggregate({
      where,
      _sum: { total: true, discount: true },
      _count: true,
    });

    return {
      grouped,
      totals: {
        count: totals._count,
        totalSales: totals._sum.total || 0,
        totalDiscount: totals._sum.discount || 0,
      },
    };
  }

  async getTopProducts({ limit, from, to }: TopProductsParams) {
    const where: any = {
      sale: { status: 'COMPLETED' },
    };

    if (from || to) {
      where.sale.date = {};
      if (from) where.sale.date.gte = new Date(from);
      if (to) where.sale.date.lte = new Date(to + 'T23:59:59.999Z');
    }

    const topProducts = await prisma.saleDetail.groupBy({
      by: ['productId'],
      where,
      _sum: {
        quantity: true,
        subtotal: true,
      },
      orderBy: {
        _sum: { quantity: 'desc' },
      },
      take: limit,
    });

    // Obtener nombres de productos
    const productIds = topProducts.map((tp) => tp.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
      select: { id: true, sku: true, name: true, salePrice: true },
    });

    return topProducts.map((tp) => {
      const product = products.find((p) => p.id === tp.productId);
      return {
        product,
        totalQuantity: tp._sum.quantity,
        totalRevenue: tp._sum.subtotal,
      };
    });
  }

  async getInventory() {
    return prisma.product.findMany({
      where: { active: true },
      select: {
        id: true,
        sku: true,
        name: true,
        stock: true,
        minStock: true,
        purchasePrice: true,
        salePrice: true,
        category: { select: { name: true } },
      },
      orderBy: { name: 'asc' },
    });
  }

  async getStockMovementsReport({ from, to, type }: StockMovementsReportParams) {
    const where: any = {};

    if (type) {
      where.type = type;
    }

    if (from || to) {
      where.createdAt = {};
      if (from) where.createdAt.gte = new Date(from);
      if (to) where.createdAt.lte = new Date(to + 'T23:59:59.999Z');
    }

    return prisma.stockMovement.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        product: { select: { id: true, sku: true, name: true } },
      },
    });
  }

  private groupSales(sales: any[], groupBy: string) {
    const groups: Record<string, { date: string; count: number; total: number }> = {};

    for (const sale of sales) {
      const date = new Date(sale.date);
      let key: string;

      switch (groupBy) {
        case 'week':
          const weekStart = new Date(date);
          weekStart.setDate(date.getDate() - date.getDay());
          key = weekStart.toISOString().split('T')[0];
          break;
        case 'month':
          key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
          break;
        default: // day
          key = date.toISOString().split('T')[0];
      }

      if (!groups[key]) {
        groups[key] = { date: key, count: 0, total: 0 };
      }

      groups[key].count++;
      groups[key].total += Number(sale.total);
    }

    return Object.values(groups);
  }
}
