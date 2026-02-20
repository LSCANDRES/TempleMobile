import { useEffect } from 'react';
import { useStore } from '../store/useStore';
import { FiPackage, FiShoppingCart, FiAlertTriangle, FiDollarSign } from 'react-icons/fi';

export default function Dashboard() {
  const { dashboard, fetchDashboard, loading } = useStore();

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  if (loading) {
    return <div className="loading">Cargando...</div>;
  }

  if (!dashboard) {
    return <div className="loading">Error al cargar datos. Verifica que el backend esté corriendo.</div>;
  }

  const salesTodayTotal = Number(dashboard.salesToday?.total) || 0;
  const salesTodayCount = dashboard.salesToday?.count || 0;
  const salesMonthTotal = Number(dashboard.salesMonth?.total) || 0;
  const salesMonthCount = dashboard.salesMonth?.count || 0;

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">
            <FiDollarSign size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">${salesTodayTotal.toFixed(2)}</span>
            <span className="stat-label">Ventas Hoy ({salesTodayCount})</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <FiShoppingCart size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">${salesMonthTotal.toFixed(2)}</span>
            <span className="stat-label">Ventas Mes ({salesMonthCount})</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple">
            <FiPackage size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{dashboard.totalProducts || 0}</span>
            <span className="stat-label">Productos Activos</span>
          </div>
        </div>

        <div className="stat-card">
          <div className={`stat-icon ${(dashboard.lowStockCount || 0) > 0 ? 'red' : 'gray'}`}>
            <FiAlertTriangle size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{dashboard.lowStockCount || 0}</span>
            <span className="stat-label">Stock Bajo</span>
          </div>
        </div>
      </div>

      {(dashboard.lowStockCount || 0) > 0 && dashboard.lowStockProducts && (
        <div className="section">
          <h2>⚠️ Productos con Stock Bajo</h2>
          <table className="table">
            <thead>
              <tr>
                <th>SKU</th>
                <th>Producto</th>
                <th>Categoría</th>
                <th>Stock</th>
                <th>Mínimo</th>
              </tr>
            </thead>
            <tbody>
              {dashboard.lowStockProducts.map((p) => (
                <tr key={p.id}>
                  <td>{p.sku}</td>
                  <td>{p.name}</td>
                  <td>{p.categoryName}</td>
                  <td className="danger">{p.stock}</td>
                  <td>{p.minStock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="section">
        <h2>Últimas Ventas</h2>
        {dashboard.recentSales && dashboard.recentSales.length > 0 ? (
          <table className="table">
            <thead>
              <tr>
                <th>Nº Venta</th>
                <th>Fecha</th>
                <th>Total</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {dashboard.recentSales.map((sale) => (
                <tr key={sale.id}>
                  <td>{sale.saleNumber}</td>
                  <td>{new Date(sale.createdAt).toLocaleString()}</td>
                  <td>${Number(sale.total).toFixed(2)}</td>
                  <td>
                    <span className={`badge ${sale.status === 'COMPLETED' ? 'success' : 'danger'}`}>
                      {sale.status === 'COMPLETED' ? 'Completada' : 'Anulada'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No hay ventas registradas</p>
        )}
      </div>
    </div>
  );
}
