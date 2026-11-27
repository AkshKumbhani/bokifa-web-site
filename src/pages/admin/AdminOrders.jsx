import { useState, useEffect, useMemo } from 'react';
import AdminLayout from './AdminLayout';
import AdminIcon from '../../components/admin/AdminIcon';
import { api } from '../../services/api';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [alertMsg, setAlertMsg] = useState({ type: '', text: '' });

  // Search & Filter
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(8);

  const loadOrders = async () => {
    try {
      const res = await api.getOrders();
      if (res.success) setOrders(res.orders || []);
    } catch (err) {
      console.error(err);
      showAlert('error', 'Failed to fetch customer orders.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const showAlert = (type, text) => {
    setAlertMsg({ type, text });
    setTimeout(() => setAlertMsg({ type: '', text: '' }), 3500);
  };

  const handleStatusChange = async (id, orderNumber, newStatus) => {
    try {
      await api.updateOrderStatus(id, newStatus);
      showAlert('success', `Order #${orderNumber} fulfillment status updated to "${newStatus}".`);
      if (selectedOrder && selectedOrder.id === id) {
        setSelectedOrder(prev => ({ ...prev, order_status: newStatus }));
      }
      loadOrders();
    } catch (err) {
      showAlert('error', err.message || 'Failed to update order status.');
    }
  };

  // Status counts
  const counts = useMemo(() => {
    const res = { All: orders.length, Processing: 0, Shipped: 0, Delivered: 0, Cancelled: 0 };
    orders.forEach(o => {
      const st = (o.order_status || 'Processing');
      const key = st.charAt(0).toUpperCase() + st.slice(1).toLowerCase();
      if (res[key] !== undefined) res[key]++;
    });
    return res;
  }, [orders]);

  // Filtered orders
  const filteredOrders = useMemo(() => {
    return orders.filter(ord => {
      const matchesSearch =
        (ord.order_number || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (ord.customer_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (ord.customer_email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (ord.customer_phone || '').toLowerCase().includes(searchTerm.toLowerCase());

      const status = (ord.order_status || 'Processing').toLowerCase();
      const matchesStatus =
        statusFilter === 'All' || status === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [orders, searchTerm, statusFilter]);

  // Reset page when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, itemsPerPage]);

  // Pagination calculations
  const totalItems = filteredOrders.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedOrders = filteredOrders.slice(startIndex, startIndex + itemsPerPage);

  return (
    <AdminLayout>
      {/* Alert Banner */}
      {alertMsg.text && (
        <div className={`admin-alert ${alertMsg.type}`}>
          <span>{alertMsg.type === 'success' ? '✓' : '⚠'} {alertMsg.text}</span>
          <button
            onClick={() => setAlertMsg({ type: '', text: '' })}
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
          >
            ✕
          </button>
        </div>
      )}

      <div className="admin-card-box">
        <div className="admin-card-header">
          <div className="admin-card-header-left">
            <h3>Customer Orders &amp; Fulfillment ({totalItems})</h3>
            <p>Track payments, shipping fulfillment, and customer invoices</p>
          </div>
        </div>

        {/* Status Filter Tabs */}
        <div className="admin-status-tabs">
          {['All', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(st => (
            <button
              key={st}
              className={`admin-tab-btn ${statusFilter === st ? 'active' : ''}`}
              onClick={() => setStatusFilter(st)}
              data-tooltip={`Filter by ${st} orders`}
            >
              <span>{st}</span>
              <span className="admin-tab-badge">{counts[st] || 0}</span>
            </button>
          ))}
        </div>

        {/* Toolbar: Search & Per Page */}
        <div className="admin-toolbar">
          <div className="admin-search-box">
            <span className="admin-search-icon">
              <AdminIcon name="search" size={15} />
            </span>
            <input
              type="text"
              placeholder="Search by Order #, customer, or email..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="admin-search-input"
              data-tooltip="Type order ref or customer details"
            />
          </div>

          <div className="admin-filter-group">
            <select
              value={itemsPerPage}
              onChange={e => setItemsPerPage(Number(e.target.value))}
              className="admin-filter-select"
              data-tooltip="Orders displayed per page"
            >
              <option value="6">6 per page</option>
              <option value="8">8 per page</option>
              <option value="12">12 per page</option>
              <option value="20">20 per page</option>
            </select>

            {(searchTerm || statusFilter !== 'All') && (
              <button
                className="admin-filter-reset-btn"
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('All');
                }}
                data-tooltip="Clear search and filter tabs"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Table Content */}
        {loading ? (
          <div className="admin-empty-state">
            <span className="admin-empty-icon">⏳</span>
            <h4>Loading customer orders...</h4>
            <p>Syncing orders from database</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="admin-empty-state">
            <span className="admin-empty-icon">🛒</span>
            <h4>No orders match your filter</h4>
            <p>Try switching filter tabs or clearing search criteria.</p>
          </div>
        ) : (
          <>
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order Ref #</th>
                    <th>Customer Name</th>
                    <th>Contact Info</th>
                    <th>Order Total</th>
                    <th>Payment</th>
                    <th>Fulfillment Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedOrders.map(ord => {
                    const statusClass = (ord.order_status || 'processing').toLowerCase();
                    return (
                      <tr key={ord.id}>
                        <td>
                          <strong style={{ fontSize: '0.92rem', color: '#0f172a' }}>
                            {ord.order_number}
                          </strong>
                        </td>
                        <td>
                          <span style={{ fontWeight: 600 }}>{ord.customer_name || 'Guest User'}</span>
                        </td>
                        <td>
                          <div>{ord.customer_email || 'No email'}</div>
                          <small style={{ color: '#64748b' }}>📱 {ord.customer_phone || 'N/A'}</small>
                        </td>
                        <td>
                          <strong style={{ color: '#0f172a', fontSize: '0.95rem' }}>
                            ${parseFloat(ord.total_amount || 0).toFixed(2)}
                          </strong>
                        </td>
                        <td>
                          <span className="badge-status delivered" data-tooltip="Verified online transaction">
                            ✓ {ord.payment_status || 'Paid'}
                          </span>
                        </td>
                        <td>
                          <select
                            value={ord.order_status || 'Processing'}
                            onChange={e => handleStatusChange(ord.id, ord.order_number, e.target.value)}
                            className={`table-select status-pill ${(ord.order_status || 'processing').toLowerCase()}`}
                            data-tooltip="Update fulfillment status"
                          >
                            <option value="Processing">🟡 Processing</option>
                            <option value="Shipped">🔵 Shipped</option>
                            <option value="Delivered">🟢 Delivered</option>
                            <option value="Cancelled">🔴 Cancelled</option>
                          </select>
                        </td>
                        <td>
                          <div className="table-action-btns">
                            <button
                              type="button"
                              className="table-action-icon-btn view"
                              onClick={() => setSelectedOrder(ord)}
                              data-tooltip="View Full Order Invoice"
                              aria-label="View Order"
                            >
                              <AdminIcon name="eye" size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <div className="admin-pagination">
              <div className="admin-pagination-info">
                Showing <strong>{startIndex + 1}</strong> to <strong>{Math.min(startIndex + itemsPerPage, totalItems)}</strong> of <strong>{totalItems}</strong> customer orders
              </div>

              <div className="admin-pagination-controls">
                <button
                  className="page-btn"
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  data-tooltip="Previous page"
                >
                  ‹ Prev
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => {
                  if (
                    page === 1 ||
                    page === totalPages ||
                    (page >= currentPage - 1 && page <= currentPage + 1)
                  ) {
                    return (
                      <button
                        key={page}
                        className={`page-btn ${currentPage === page ? 'active' : ''}`}
                        onClick={() => setCurrentPage(page)}
                        data-tooltip={`Go to page ${page}`}
                      >
                        {page}
                      </button>
                    );
                  } else if (page === currentPage - 2 || page === currentPage + 2) {
                    return <span key={page} className="page-dots">...</span>;
                  }
                  return null;
                })}

                <button
                  className="page-btn"
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  data-tooltip="Next page"
                >
                  Next ›
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* View Order Modal */}
      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="modal-card" onClick={e => e.stopPropagation()} style={{ maxWidth: '560px' }}>
            <div className="modal-header">
              <div>
                <h3 style={{ margin: 0 }}>Order #{selectedOrder.order_number}</h3>
                <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                  Transaction Date: {selectedOrder.created_at ? new Date(selectedOrder.created_at).toLocaleString() : 'Recent'}
                </span>
              </div>
              <button
                className="modal-close-btn"
                onClick={() => setSelectedOrder(null)}
                data-tooltip="Close"
              >
                ✕
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', margin: '14px 0' }}>
              <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                <strong style={{ fontSize: '0.92rem', color: '#0f172a' }}>Customer Information</strong>
                <p style={{ margin: '4px 0 2px', fontSize: '0.88rem' }}>👤 <strong>{selectedOrder.customer_name || 'Customer'}</strong></p>
                <p style={{ margin: '2px 0', fontSize: '0.84rem', color: '#2563eb' }}>✉️ {selectedOrder.customer_email || 'N/A'}</p>
                <p style={{ margin: '2px 0', fontSize: '0.84rem', color: '#64748b' }}>📱 {selectedOrder.customer_phone || 'N/A'}</p>
                {selectedOrder.shipping_address && (
                  <p style={{ margin: '6px 0 0', fontSize: '0.84rem', color: '#475569' }}>
                    📍 <strong>Shipping Address:</strong> {selectedOrder.shipping_address}
                  </p>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px', background: '#eff6ff', borderRadius: '10px', border: '1px solid #dbeafe' }}>
                <div>
                  <span style={{ fontSize: '0.78rem', color: '#1e40af', fontWeight: 700, textTransform: 'uppercase' }}>Total Charged:</span>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1e3a8a' }}>
                    ${parseFloat(selectedOrder.total_amount || 0).toFixed(2)}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.78rem', color: '#1e40af', fontWeight: 700, textTransform: 'uppercase' }}>Fulfillment:</span>
                  <div>
                    <span className={`badge-status ${(selectedOrder.order_status || 'processing').toLowerCase()}`}>
                      {selectedOrder.order_status || 'Processing'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
              <button
                type="button"
                className="admin-action-btn secondary"
                onClick={() => setSelectedOrder(null)}
              >
                Close Invoice
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
