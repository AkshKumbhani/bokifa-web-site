import { useState, useEffect, useMemo } from 'react';
import AdminLayout from './AdminLayout';
import AdminIcon from '../../components/admin/AdminIcon';
import { api } from '../../services/api';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alertMsg, setAlertMsg] = useState({ type: '', text: '' });

  // Search & Filter
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(8);

  const loadUsers = async () => {
    try {
      const res = await api.getAdminUsers();
      if (res.success) setUsers(res.users || []);
    } catch (err) {
      console.error(err);
      showAlert('error', 'Failed to load user records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const showAlert = (type, text) => {
    setAlertMsg({ type, text });
    setTimeout(() => setAlertMsg({ type: '', text: '' }), 3500);
  };

  const handleRoleToggle = async (id, name, currentRole) => {
    const newRole = currentRole === 'admin' ? 'user' : 'admin';
    const actionLabel = newRole === 'admin' ? 'promote to Administrator' : 'demote to standard Customer';

    if (window.confirm(`Are you sure you want to ${actionLabel} for "${name}"?`)) {
      try {
        await api.updateUserRole(id, newRole);
        showAlert('success', `Role for "${name}" successfully changed to "${newRole.toUpperCase()}".`);
        loadUsers();
      } catch (err) {
        showAlert('error', err.message || 'Failed to update user role.');
      }
    }
  };

  // Filtered users
  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      const matchesSearch =
        (u.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (u.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (u.phone || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        String(u.id).includes(searchTerm);

      const matchesRole =
        roleFilter === 'All' || (u.role || 'user').toLowerCase() === roleFilter.toLowerCase();

      return matchesSearch && matchesRole;
    });
  }, [users, searchTerm, roleFilter]);

  // Reset page when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, roleFilter, itemsPerPage]);

  // Pagination calculations
  const totalItems = filteredUsers.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + itemsPerPage);

  return (
    <AdminLayout>
      {/* Alert Banner */}
      {alertMsg.text && (
        <div className={`admin-alert ${alertMsg.type}`}>
          <span>{alertMsg.type === 'success' ? '✅' : '⚠️'} {alertMsg.text}</span>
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
            <h3>Registered Users &amp; Access Permissions ({totalItems})</h3>
            <p>Manage customer accounts and administrative role assignments</p>
          </div>
        </div>

        {/* Toolbar: Search, Role Filter & Pagination Limit */}
        <div className="admin-toolbar">
          <div className="admin-search-box">
            <span className="admin-search-icon">
              <AdminIcon name="search" size={15} />
            </span>
            <input
              type="text"
              placeholder="Search by name, email, or role..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="admin-search-input"
              data-tooltip="Search user accounts"
            />
          </div>

          <div className="admin-filter-group">
            <select
              value={roleFilter}
              onChange={e => setRoleFilter(e.target.value)}
              className="admin-filter-select"
              data-tooltip="Filter by account role"
            >
              <option value="All">All User Roles</option>
              <option value="admin">Administrators</option>
              <option value="user">Customers</option>
            </select>

            <select
              value={itemsPerPage}
              onChange={e => setItemsPerPage(Number(e.target.value))}
              className="admin-filter-select"
              data-tooltip="Users displayed per page"
            >
              <option value="6">6 per page</option>
              <option value="8">8 per page</option>
              <option value="12">12 per page</option>
              <option value="20">20 per page</option>
            </select>

            {(searchTerm || roleFilter !== 'All') && (
              <button
                className="admin-filter-reset-btn"
                onClick={() => {
                  setSearchTerm('');
                  setRoleFilter('All');
                }}
                data-tooltip="Clear search and role filter"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Users Table */}
        {loading ? (
          <div className="admin-empty-state">
            <span className="admin-empty-icon">⏳</span>
            <h4>Loading users list...</h4>
            <p>Syncing registered accounts from database</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="admin-empty-state">
            <span className="admin-empty-icon">👥</span>
            <h4>No accounts match your criteria</h4>
            <p>Try searching for a different name, email, or clearing the role filter.</p>
          </div>
        ) : (
          <>
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>User ID</th>
                    <th>Account Holder</th>
                    <th>Email Address</th>
                    <th>Mobile Phone</th>
                    <th>Role Status</th>
                    <th>Access Permissions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedUsers.map(u => {
                    const isAdmin = u.role === 'admin';
                    return (
                      <tr key={u.id}>
                        <td>
                          <span style={{ fontWeight: 600, color: '#64748b' }}>#{u.id}</span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div className="admin-avatar" style={{ width: '32px', height: '32px', fontSize: '0.85rem' }}>
                              {u.name ? u.name[0].toUpperCase() : 'U'}
                            </div>
                            <strong style={{ color: '#0f172a' }}>{u.name}</strong>
                          </div>
                        </td>
                        <td>
                          <span style={{ color: '#334155' }}>{u.email}</span>
                        </td>
                        <td>
                          <span style={{ color: '#64748b' }}>📱 {u.phone || 'N/A'}</span>
                        </td>
                        <td>
                          <span
                            className={`badge-status ${isAdmin ? 'admin' : 'user'}`}
                            data-tooltip={isAdmin ? 'Full administrative access' : 'Customer store account'}
                          >
                            ● {isAdmin ? 'ADMINISTRATOR' : 'CUSTOMER'}
                          </span>
                        </td>
                        <td>
                          <button
                            onClick={() => handleRoleToggle(u.id, u.name, u.role)}
                            className="table-btn"
                            style={{
                              background: isAdmin ? '#fee2e2' : '#eff6ff',
                              color: isAdmin ? '#991b1b' : '#1d4ed8',
                              borderColor: isAdmin ? '#fca5a5' : '#bfdbfe',
                              fontWeight: 600,
                              fontSize: '0.8rem'
                            }}
                            data-tooltip={isAdmin ? 'Revoke admin privileges' : 'Grant admin permissions'}
                          >
                            {isAdmin ? 'Demote to Customer' : 'Promote to Admin'}
                          </button>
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
                Showing <strong>{startIndex + 1}</strong> to <strong>{Math.min(startIndex + itemsPerPage, totalItems)}</strong> of <strong>{totalItems}</strong> user accounts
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
    </AdminLayout>
  );
}
