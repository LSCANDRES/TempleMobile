import { NavLink, Outlet } from 'react-router-dom';
import { FiHome, FiPackage, FiShoppingCart, FiList, FiAlertTriangle, FiBarChart2 } from 'react-icons/fi';

const navItems = [
  { to: '/', icon: FiHome, label: 'Dashboard' },
  { to: '/products', icon: FiPackage, label: 'Productos' },
  { to: '/categories', icon: FiList, label: 'Categorías' },
  { to: '/pos', icon: FiShoppingCart, label: 'Nueva Venta' },
  { to: '/sales', icon: FiBarChart2, label: 'Ventas' },
  { to: '/stock', icon: FiAlertTriangle, label: 'Stock' },
];

export default function Layout() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>📱 TempleMobile</h1>
        </div>
        <nav className="sidebar-nav">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={20} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
