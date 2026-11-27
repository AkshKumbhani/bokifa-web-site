import { useState, useEffect, useMemo } from 'react';
import AdminLayout from './AdminLayout';
import AdminIcon from '../../components/admin/AdminIcon';
import { api } from '../../services/api';

export default function AdminNeedHelp() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedMsg, setSelectedMsg] = useState(null);
  const [alertMsg, setAlertMsg] = useState({ type: '', text: '' });

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(8);

  const fetchMessages = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getHelpMessages();
      if (res.success) {
        setMessages(res.messages || []);
      }
    } catch (err) {
      console.error(err);
      setError('Failed to load help messages. Please check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const showAlert = (type, text) => {
    setAlertMsg({ type, text });
    setTimeout(() => setAlertMsg({ type: '', text: '' }), 3500);
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await api.updateHelpStatus(id, newStatus);
      if (res.success) {
        setMessages(prev => prev.map(m => m.id === id ? { ...m, status: newStatus } : m));
        if (selectedMsg && selectedMsg.id === id) {
          setSelectedMsg(prev => ({ ...prev, status: newStatus }));
        }
        showAlert('success', `Inquiry #${id} marked as "${newStatus}".`);
      }
    } catch (err) {
      showAlert('error', err.message || 'Failed to update status.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Are you sure you want to delete inquiry #${id}?`)) {
      return;
    }
    try {
      const res = await api.deleteHelpMessage(id);
      if (res.success) {
        setMessages(prev => prev.filter(m => m.id !== id));
        if (selectedMsg && selectedMsg.id === id) {
          setSelectedMsg(null);
        }
        showAlert('success', 'Help message inquiry removed.');
      }
    } catch (err) {
      showAlert('error', err.message || 'Failed to delete message.');
    }
  };

  // Filter messages
  const filteredMessages = useMemo(() => {
    return messages.filter(m => {
      const matchesSearch =
        (m.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (m.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (m.phone || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (m.message || '').toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'All' || m.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [messages, searchTerm, statusFilter]);

  // Reset page when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, itemsPerPage]);

  // Pagination calculations
  const totalItems = filteredMessages.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedMessages = filteredMessages.slice(startIndex, startIndex + itemsPerPage);

  // Statistics
  const totalCount = messages.length;
  const pendingCount = messages.filter(m => m.status === 'Pending').length;
  const inProgressCount = messages.filter(m => m.status === 'In Progress').length;
  const resolvedCount = messages.filter(m => m.status === 'Resolved').length;

  return (
    <AdminLayout>
      <div className="admin-need-help-page">
        {/* Action Alert Banner */}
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

        {/* ── 4 KPI Stat Cards (Hospital Project Layout) ── */}
        <section className="ha-kpi-section" aria-label="Support Inquiries Metrics">
          <div className="ha-kpi-grid">
            <article className="ha-kpi-card tone-blue" data-tooltip="Total support requests logged">
              <div className="ha-kpi-card-icon" aria-hidden="true">
                <AdminIcon name="help" size={22} />
              </div>
              <div className="ha-kpi-card-copy">
                <span className="ha-kpi-card-label">Total Inquiries</span>
                <strong className="ha-kpi-card-value">{totalCount}</strong>
                <span className="ha-kpi-card-detail">All contact messages</span>
              </div>
            </article>

            <article className="ha-kpi-card tone-amber" data-tooltip="Tickets requiring attention">
              <div className="ha-kpi-card-icon" aria-hidden="true">
                <AdminIcon name="orders" size={22} />
              </div>
              <div className="ha-kpi-card-copy">
                <span className="ha-kpi-card-label">Pending</span>
                <strong className="ha-kpi-card-value">{pendingCount}</strong>
                <span className="ha-kpi-card-detail">Awaiting response</span>
              </div>
            </article>

            <article className="ha-kpi-card tone-purple" data-tooltip="Tickets under review">
              <div className="ha-kpi-card-icon" aria-hidden="true">
                <AdminIcon name="dashboard" size={22} />
              </div>
              <div className="ha-kpi-card-copy">
                <span className="ha-kpi-card-label">In Progress</span>
                <strong className="ha-kpi-card-value">{inProgressCount}</strong>
                <span className="ha-kpi-card-detail">Being investigated</span>
              </div>
            </article>

            <article className="ha-kpi-card tone-emerald" data-tooltip="Successfully resolved complaints">
              <div className="ha-kpi-card-icon" aria-hidden="true">
                <AdminIcon name="wishlist" size={22} />
              </div>
              <div className="ha-kpi-card-copy">
                <span className="ha-kpi-card-label">Resolved</span>
                <strong className="ha-kpi-card-value">{resolvedCount}</strong>
                <span className="ha-kpi-card-detail">Closed inquiries</span>
              </div>
            </article>
          </div>
        </section>

        {/* Content Box */}
        <div className="admin-card-box">
          <div className="admin-card-header">
            <div className="admin-card-header-left">
              <h3>Customer Support &amp; Contact Inquiries ({totalItems})</h3>
              <p>Form submissions received from the storefront Contact Us page</p>
            </div>

            <button
              onClick={fetchMessages}
              className="admin-action-btn secondary"
              data-tooltip="Refresh inbox from database"
            >
              🔄 Refresh List
            </button>
          </div>

          {/* Search and Filters Toolbar */}
          <div className="admin-toolbar">
            <div className="admin-search-box">
              <span className="admin-search-icon">
                <AdminIcon name="search" size={15} />
              </span>
              <input
                type="text"
                placeholder="Search by customer, email, or issue..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="admin-search-input"
                data-tooltip="Live text search"
              />
            </div>

            <div className="admin-filter-group">
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="admin-filter-select"
                data-tooltip="Filter by ticket status"
              >
                <option value="All">All Inquiries ({totalCount})</option>
                <option value="Pending">Pending ({pendingCount})</option>
                <option value="In Progress">In Progress ({inProgressCount})</option>
                <option value="Resolved">Resolved ({resolvedCount})</option>
              </select>

              <select
                value={itemsPerPage}
                onChange={e => setItemsPerPage(Number(e.target.value))}
                className="admin-filter-select"
                data-tooltip="Inquiries displayed per page"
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
                  data-tooltip="Clear filters"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          {/* Table */}
          {loading ? (
            <div className="admin-empty-state">
              <span className="admin-empty-icon">⏳</span>
              <h4>Loading inquiries...</h4>
              <p>Fetching messages from database</p>
            </div>
          ) : error ? (
            <div className="admin-alert error">
              <span>⚠️ {error}</span>
            </div>
          ) : filteredMessages.length === 0 ? (
            <div className="admin-empty-state">
              <span className="admin-empty-icon">📭</span>
              <h4>No help requests found</h4>
              <p>When customers submit the Contact page form, their messages will appear here.</p>
            </div>
          ) : (
            <>
              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Date Received</th>
                      <th>Customer Name</th>
                      <th>Contact Details</th>
                      <th>Message &amp; Inquiry</th>
                      <th>Ticket Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedMessages.map(msg => (
                      <tr key={msg.id}>
                        <td style={{ fontSize: '0.8rem', color: '#64748b' }}>
                          {msg.created_at ? new Date(msg.created_at).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          }) : 'Recent'}
                        </td>
                        <td>
                          <strong style={{ color: '#0f172a' }}>{msg.name}</strong>
                        </td>
                        <td>
                          <div>
                            <a
                              href={`mailto:${msg.email}`}
                              style={{ color: '#2563eb', textDecoration: 'none', fontWeight: 500 }}
                              data-tooltip={`Click to compose email to ${msg.email}`}
                            >
                              ✉️ {msg.email}
                            </a>
                          </div>
                          {msg.phone && (
                            <small style={{ color: '#64748b' }}>
                              📱 {msg.phone}
                            </small>
                          )}
                        </td>
                        <td style={{ maxWidth: '340px', whiteSpace: 'normal' }}>
                          {/* Clean preview - Extra details stay inside View Modal */}
                          <p style={{
                            margin: 0,
                            fontSize: '0.85rem',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            color: '#334155',
                            lineHeight: '1.4'
                          }}>
                            {msg.message}
                          </p>
                        </td>
                        <td>
                          <select
                            value={msg.status || 'Pending'}
                            onChange={e => handleStatusChange(msg.id, e.target.value)}
                            className={`table-select status-pill ${(msg.status || 'pending').toLowerCase().replace(/\s+/g, '-')}`}
                            data-tooltip="Update ticket resolution status"
                          >
                            <option value="Pending">🟡 Pending</option>
                            <option value="In Progress">🔵 In Progress</option>
                            <option value="Resolved">🟢 Resolved</option>
                          </select>
                        </td>
                        <td>
                          {/* Hospital Style Action Icon Buttons: Eye (View Modal) & Trash (Delete) */}
                          <div className="table-action-btns">
                            <button
                              type="button"
                              className="table-action-icon-btn view"
                              onClick={() => setSelectedMsg(msg)}
                              data-tooltip="View Full Inquiry Details"
                              aria-label="View Details"
                            >
                              <AdminIcon name="eye" size={15} />
                            </button>
                            <button
                              type="button"
                              className="table-action-icon-btn delete"
                              onClick={() => handleDelete(msg.id)}
                              data-tooltip="Delete Inquiry Ticket"
                              aria-label="Delete"
                            >
                              <AdminIcon name="trash" size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination Controls */}
              <div className="admin-pagination">
                <div className="admin-pagination-info">
                  Showing <strong>{startIndex + 1}</strong> to <strong>{Math.min(startIndex + itemsPerPage, totalItems)}</strong> of <strong>{totalItems}</strong> support inquiries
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

        {/* Modal: View Full Complaint Details Inside Modal */}
        {selectedMsg && (
          <div className="modal-overlay" onClick={() => setSelectedMsg(null)}>
            <div className="modal-card" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px' }}>
              <div className="modal-header">
                <div>
                  <h3 style={{ margin: 0 }}>Customer Help Inquiry #{selectedMsg.id}</h3>
                  <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                    Received on {selectedMsg.created_at ? new Date(selectedMsg.created_at).toLocaleString() : 'Recent'}
                  </span>
                </div>
                <button
                  className="modal-close-btn"
                  onClick={() => setSelectedMsg(null)}
                  data-tooltip="Close popup"
                >
                  ✕
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', margin: '16px 0' }}>
                <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '10px' }}>
                  <p style={{ margin: 0, fontWeight: '700', fontSize: '1rem', color: '#0f172a' }}>
                    👤 {selectedMsg.name}
                  </p>
                  <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: '#2563eb' }}>
                    ✉️ <a href={`mailto:${selectedMsg.email}`}>{selectedMsg.email}</a>
                  </p>
                  {selectedMsg.phone && (
                    <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: '#475569' }}>
                      📞 <a href={`tel:${selectedMsg.phone}`}>{selectedMsg.phone}</a>
                    </p>
                  )}
                </div>

                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: '700', color: '#475569', textTransform: 'uppercase' }}>
                    Complaint / Request Details:
                  </label>
                  <div style={{
                    background: '#fff',
                    border: '1.5px solid #e2e8f0',
                    padding: '14px',
                    borderRadius: '10px',
                    marginTop: '6px',
                    fontSize: '0.95rem',
                    lineHeight: '1.5',
                    whiteSpace: 'pre-wrap',
                    color: '#1e293b'
                  }}>
                    {selectedMsg.message}
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: '700', color: '#475569', textTransform: 'uppercase' }}>
                    Update Status:
                  </label>
                  <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
                    {['Pending', 'In Progress', 'Resolved'].map(st => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => handleStatusChange(selectedMsg.id, st)}
                        style={{
                          flex: 1,
                          padding: '8px 12px',
                          borderRadius: '8px',
                          border: selectedMsg.status === st ? '2px solid #2563eb' : '1px solid #cbd5e1',
                          background: selectedMsg.status === st ? '#eff6ff' : '#fff',
                          fontWeight: '700',
                          fontSize: '0.85rem',
                          cursor: 'pointer',
                          color: selectedMsg.status === st ? '#1d4ed8' : '#475569'
                        }}
                        data-tooltip={`Set status to ${st}`}
                      >
                        {st === 'Pending' ? '🟡 Pending' : st === 'In Progress' ? '🔵 In Progress' : '🟢 Resolved'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
                <a
                  href={`mailto:${selectedMsg.email}?subject=Regarding your Bokifa Help Inquiry&body=Hi ${encodeURIComponent(selectedMsg.name)},\n\nThank you for reaching out to Bokifa Support regarding:\n"${encodeURIComponent(selectedMsg.message)}"\n\n`}
                  className="admin-action-btn"
                  style={{ textDecoration: 'none' }}
                  data-tooltip="Open default mail client"
                >
                  ✉️ Reply via Email
                </a>

                <button
                  type="button"
                  onClick={() => setSelectedMsg(null)}
                  className="admin-action-btn secondary"
                  data-tooltip="Close message modal"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
