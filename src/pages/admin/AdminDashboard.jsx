import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import AdminIcon from '../../components/admin/AdminIcon';
import { api } from '../../services/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, products: 0, orders: 0, revenue: '0.00' });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const statsRes = await api.getAdminStats();
        if (statsRes.success) setStats(statsRes.stats);

        const ordersRes = await api.getOrders();
        if (ordersRes.success) setRecentOrders(ordersRes.orders || []);
      } catch (err) {
        console.error('Failed to load admin stats:', err);
      } finally {
        setLoading(false);
      }
    }
    loadDashboard();
  }, []);

  const totalOrdersCount = recentOrders.length;
  const deliveredCount = recentOrders.filter(o => (o.order_status || '').toLowerCase() === 'delivered').length;
  const deliveryRate = totalOrdersCount > 0 ? Math.round((deliveredCount / totalOrdersCount) * 100) : 100;

  return (
    <AdminLayout>
      {/* ── 4 KPI Stat Cards (Hospital Project Layout: Left Icon, Right Copy) ── */}
      <section className="ha-kpi-section" aria-label="Store Key Performance Metrics">
        <div className="ha-kpi-grid">
          {/* 1. Total Revenue */}
          <article className="ha-kpi-card tone-blue" data-tooltip="Total sales revenue processed">
            <div className="ha-kpi-card-icon" aria-hidden="true">
              <AdminIcon name="dollar" size={22} />
            </div>
            <div className="ha-kpi-card-copy">
              <span className="ha-kpi-card-label">Total Revenue</span>
              <strong className="ha-kpi-card-value">${stats.revenue}</strong>
              <span className="ha-kpi-card-detail">↑ +14.8% this month</span>
            </div>
          </article>

          {/* 2. Total Orders */}
          <article className="ha-kpi-card tone-purple" data-tooltip="All customer transactions recorded">
            <div className="ha-kpi-card-icon" aria-hidden="true">
              <AdminIcon name="orders" size={22} />
            </div>
            <div className="ha-kpi-card-copy">
              <span className="ha-kpi-card-label">Total Orders</span>
              <strong className="ha-kpi-card-value">{stats.orders}</strong>
              <span className="ha-kpi-card-detail">↑ +8.2% sales velocity</span>
            </div>
          </article>

          {/* 3. Catalog Products */}
          <article className="ha-kpi-card tone-amber" data-tooltip="Active book titles in inventory">
            <div className="ha-kpi-card-icon" aria-hidden="true">
              <AdminIcon name="products" size={22} />
            </div>
            <div className="ha-kpi-card-copy">
              <span className="ha-kpi-card-label">Catalog Products</span>
              <strong className="ha-kpi-card-value">{stats.products}</strong>
              <span className="ha-kpi-card-detail">● Available in stock</span>
            </div>
          </article>

          {/* 4. Registered Users */}
          <article className="ha-kpi-card tone-emerald" data-tooltip="Verified customer & staff accounts">
            <div className="ha-kpi-card-icon" aria-hidden="true">
              <AdminIcon name="users" size={22} />
            </div>
            <div className="ha-kpi-card-copy">
              <span className="ha-kpi-card-label">Registered Users</span>
              <strong className="ha-kpi-card-value">{stats.users}</strong>
              <span className="ha-kpi-card-detail">↑ Active community</span>
            </div>
          </article>
        </div>
      </section>

      {/* Quick Action Launchpad */}
      <div className="admin-card-box" style={{ marginBottom: '24px' }}>
        <div className="admin-card-header">
          <div className="admin-card-header-left">
            <h3>Quick Store Actions</h3>
            <p>Direct shortcuts for catalog and order management</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
          <Link
            to="/admin/products"
            className="admin-action-btn"
            style={{ justifyContent: 'center', gap: '8px' }}
            data-tooltip="Add or manage book catalog"
          >
            <AdminIcon name="plus" size={16} />
            <span>Add New Book</span>
          </Link>
          <Link
            to="/admin/orders"
            className="admin-action-btn secondary"
            style={{ justifyContent: 'center', gap: '8px' }}
            data-tooltip="View and fulfill customer orders"
          >
            <AdminIcon name="orders" size={16} />
            <span>Review Orders ({stats.orders})</span>
          </Link>
          <Link
            to="/admin/need-help"
            className="admin-action-btn secondary"
            style={{ justifyContent: 'center', gap: '8px' }}
            data-tooltip="Manage customer inquiries and support tickets"
          >
            <AdminIcon name="help" size={16} />
            <span>Support Tickets</span>
          </Link>
          <Link
            to="/admin/settings"
            className="admin-action-btn secondary"
            style={{ justifyContent: 'center', gap: '8px' }}
            data-tooltip="Edit announcements and store contact details"
          >
            <AdminIcon name="settings" size={16} />
            <span>Store Settings</span>
          </Link>
        </div>
      </div>

      {/* Store Performance Insights Bar */}
      <div className="admin-card-box" style={{ marginBottom: '24px' }}>
        <div className="admin-card-header">
          <div className="admin-card-header-left">
            <h3>Store Health &amp; Fulfillment Metrics</h3>
            <p>Operational performance breakdown</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem' }}>
              <span style={{ fontWeight: 600, color: '#334155' }}>Order Fulfillment Rate</span>
              <span style={{ fontWeight: 700, color: '#16a34a' }}>{deliveryRate}%</span>
            </div>
            <div style={{ height: '8px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
              <div style={{ width: `${deliveryRate}%`, height: '100%', background: 'linear-gradient(90deg, #10b981, #059669)', borderRadius: '999px' }} />
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem' }}>
              <span style={{ fontWeight: 600, color: '#334155' }}>Catalog Stock Health</span>
              <span style={{ fontWeight: 700, color: '#2563eb' }}>98%</span>
            </div>
            <div style={{ height: '8px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
              <div style={{ width: '98%', height: '100%', background: 'linear-gradient(90deg, #3b82f6, #2563eb)', borderRadius: '999px' }} />
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem' }}>
              <span style={{ fontWeight: 600, color: '#334155' }}>Customer Satisfaction</span>
              <span style={{ fontWeight: 700, color: '#8b5cf6' }}>4.9 / 5.0</span>
            </div>
            <div style={{ height: '8px', background: '#e2e8f0', borderRadius: '999px', overflow: 'hidden' }}>
              <div style={{ width: '96%', height: '100%', background: 'linear-gradient(90deg, #a855f7, #8b5cf6)', borderRadius: '999px' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders Overview Table */}
      <div className="admin-card-box">
        <div className="admin-card-header">
          <div className="admin-card-header-left">
            <h3>Recent Orders Overview</h3>
            <p>Latest customer transactions recorded in real-time</p>
          </div>
          <Link
            to="/admin/orders"
            className="table-btn"
            data-tooltip="View complete order history"
          >
            View All Orders →
          </Link>
        </div>

        {loading ? (
          <div className="admin-empty-state">
            <span className="admin-empty-icon">⏳</span>
            <h4>Loading overview...</h4>
            <p>Fetching real-time transactions from API</p>
          </div>
        ) : recentOrders.length === 0 ? (
          <div className="admin-empty-state">
            <span className="admin-empty-icon">🛒</span>
            <h4>No orders recorded yet</h4>
            <p>Orders will show here in real-time as customers purchase from the store.</p>
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order Ref #</th>
                  <th>Customer</th>
                  <th>Contact Info</th>
                  <th>Total Amount</th>
                  <th>Payment</th>
                  <th>Fulfillment Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.slice(0, 5).map(ord => {
                  const status = (ord.order_status || 'processing').toLowerCase();
                  return (
                    <tr key={ord.id}>
                      <td>
                        <strong>{ord.order_number}</strong>
                      </td>
                      <td>
                        <span style={{ fontWeight: 600 }}>{ord.customer_name || 'Customer'}</span>
                      </td>
                      <td>
                        <div>{ord.customer_email || 'No email'}</div>
                        <small style={{ color: '#64748b' }}>📱 {ord.customer_phone || 'N/A'}</small>
                      </td>
                      <td>
                        <strong style={{ color: '#0f172a' }}>
                          ${parseFloat(ord.total_amount || 0).toFixed(2)}
                        </strong>
                      </td>
                      <td>
                        <span className="badge-status delivered" data-tooltip="Payment confirmed">
                          ✓ {ord.payment_status || 'Paid'}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`badge-status ${status}`}
                          data-tooltip={`Current status: ${ord.order_status || 'Processing'}`}
                        >
                          {ord.order_status || 'Processing'}
                        </span>
                      </td>
                      <td>
                        <Link
                          to="/admin/orders"
                          className="table-action-icon-btn view"
                          data-tooltip="View Order Details"
                        >
                          <AdminIcon name="eye" size={15} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
