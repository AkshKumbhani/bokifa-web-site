import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AdminIcon from '../../components/admin/AdminIcon';
import './Admin.css';

export default function AdminLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Auto-close mobile sidebar when navigating
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  // Lock background scroll when mobile sidebar is open
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [sidebarOpen]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/admin/dashboard', iconName: 'dashboard', tooltip: 'Overview & key metrics' },
    { label: 'Products', path: '/admin/products', iconName: 'products', tooltip: 'Catalog & book inventory' },
    { label: 'Orders', path: '/admin/orders', iconName: 'orders', tooltip: 'Customer fulfillment & tracking' },
    { label: 'Users', path: '/admin/users', iconName: 'users', tooltip: 'Registered customers & roles' },
    { label: 'Need Help', path: '/admin/need-help', iconName: 'help', tooltip: 'Customer complaints & inquiries' },
    { label: 'Wishlist Insights', path: '/admin/wishlist', iconName: 'wishlist', tooltip: 'Demand analytics & wishlists' },
    { label: 'Site Settings', path: '/admin/settings', iconName: 'settings', tooltip: 'Storefront announcement & contact' },
    { label: 'Swagger API Docs', path: 'http://localhost:5000/api-docs', external: true, iconName: 'swagger', tooltip: 'Open interactive Swagger API' },
  ];

  return (
    <div className="admin-container">

      {/* Mobile Backdrop Overlay */}
      <div
        className={`admin-sidebar-backdrop ${sidebarOpen ? 'active' : ''}`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      {/* Responsive Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-header">
          <Link to="/" className="admin-logo-wrapper" data-tooltip="Go to Storefront" data-tooltip-pos="right">
            <img
              src="https://ap-bokifa.myshopify.com/cdn/shop/files/logo.png?v=1729482566"
              alt="Bokifa Admin"
              className="admin-logo-img"
            />
            <span className="admin-badge">ADMIN</span>
          </Link>

          <button
            className="admin-close-sidebar-btn"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close Sidebar"
          >
            ✕
          </button>
        </div>

        <nav className="admin-nav">
          {navItems.map(item => (
            item.external ? (
              <a
                key={item.path}
                href={item.path}
                target="_blank"
                rel="noreferrer"
                className="admin-nav-item"
                data-tooltip={item.tooltip}
                data-tooltip-pos="right"
              >
                <div className="admin-nav-item-content">
                  <span className="admin-nav-icon">
                    <AdminIcon name={item.iconName} size={18} />
                  </span>
                  <span>{item.label}</span>
                </div>
                <span className="admin-nav-badge">API</span>
              </a>
            ) : (
              <Link
                key={item.path}
                to={item.path}
                className={`admin-nav-item ${location.pathname === item.path ? 'active' : ''}`}
                data-tooltip={item.tooltip}
                data-tooltip-pos="right"
              >
                <div className="admin-nav-item-content">
                  <span className="admin-nav-icon">
                    <AdminIcon name={item.iconName} size={18} />
                  </span>
                  <span>{item.label}</span>
                </div>
              </Link>
            )
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <Link
            to="/"
            className="admin-return-store-btn"
            data-tooltip="View Live Bokifa Book Store"
            data-tooltip-pos="right"
          >
            <AdminIcon name="store" size={17} color="#059669" />
            <span>Return to Store</span>
          </Link>
          <button
            onClick={handleLogout}
            className="admin-logout-btn"
            data-tooltip="Sign out of Admin Session"
            data-tooltip-pos="right"
          >
            <AdminIcon name="logout" size={17} color="#dc2626" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Section */}
      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            {/* Hamburger button for mobile/tablet */}
            <button
              className="admin-mobile-toggle-btn"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle Navigation"
              data-tooltip="Open Menu"
            >
              ☰
            </button>

            <div className="admin-topbar-title">
              <h2>Bokifa Management Dashboard</h2>
              <p>Real-time inventory, sales analytics &amp; order fulfillment</p>
            </div>
          </div>

          <div className="admin-topbar-actions">
            <Link
              to="/"
              className="admin-topbar-store-btn"
              data-tooltip="Browse customer-facing shop"
            >
              🏠 View Storefront
            </Link>

            <div
              className="admin-user-profile"
              data-tooltip={`Logged in as ${user?.role || 'admin'}`}
            >
              <div className="admin-avatar">
                {user?.name ? user.name[0].toUpperCase() : 'A'}
              </div>
              <div className="admin-user-info">
                <span className="admin-user-name">{user?.name || 'Admin User'}</span>
                <span className="admin-user-email">{user?.email || 'admin@bokifa.com'}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="admin-content">
          {children}
        </div>
      </div>
    </div>
  );
}
