export interface Category {
  id: number;
  name: string;
  description?: string;
  active: boolean;
  _count?: { products: number };
}

export interface Product {
  id: number;
  sku: string;
  name: string;
  description?: string;
  purchasePrice: number;
  salePrice: number;
  stock: number;
  minStock: number;
  categoryId: number;
  category?: { id: number; name: string };
  active: boolean;
}

export interface SaleItem {
  productId: number;
  quantity: number;
  product?: Product;
}

export interface SaleDetail {
  id: number;
  productId: number;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  product?: { id: number; sku: string; name: string };
}

export interface Sale {
  id: number;
  saleNumber: string;
  subtotal: number;
  discount: number;
  total: number;
  paymentMethod: 'CASH' | 'CARD' | 'TRANSFER';
  status: 'COMPLETED' | 'CANCELLED';
  cancelReason?: string;
  createdAt: string;
  details?: SaleDetail[];
}

export interface StockAlert {
  id: number;
  sku: string;
  name: string;
  stock: number;
  minStock: number;
  categoryName: string;
}

export interface DashboardData {
  salesToday: { total: number; count: number };
  salesMonth: { total: number; count: number };
  totalProducts: number;
  lowStockCount: number;
  lowStockProducts: StockAlert[];
  recentSales: Sale[];
}
