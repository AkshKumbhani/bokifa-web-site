import { useState, useEffect, useMemo } from 'react';
import AdminLayout from './AdminLayout';
import AdminIcon from '../../components/admin/AdminIcon';
import { api } from '../../services/api';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProd, setEditingProd] = useState(null);
  const [viewingProd, setViewingProd] = useState(null);
  const [alertMsg, setAlertMsg] = useState({ type: '', text: '' });

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [stockFilter, setStockFilter] = useState('All');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(8);

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    oldPrice: '',
    author: '',
    category: 'Fiction',
    stock: 50,
    image: '',
    description: ''
  });

  const loadProducts = async () => {
    try {
      const res = await api.getProducts();
      if (res.success) setProducts(res.products || []);
    } catch (err) {
      console.error(err);
      showAlert('error', 'Failed to fetch catalog. Please check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const showAlert = (type, text) => {
    setAlertMsg({ type, text });
    setTimeout(() => setAlertMsg({ type: '', text: '' }), 3500);
  };

  // Filtered products list
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch =
        (p.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.author || '').toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        categoryFilter === 'All' || (p.category || '').toLowerCase() === categoryFilter.toLowerCase();

      let matchesStock = true;
      const stock = parseInt(p.stock, 10) || 0;
      if (stockFilter === 'in_stock') matchesStock = stock >= 20;
      else if (stockFilter === 'low_stock') matchesStock = stock > 0 && stock < 20;
      else if (stockFilter === 'out_of_stock') matchesStock = stock === 0;

      return matchesSearch && matchesCategory && matchesStock;
    });
  }, [products, searchTerm, categoryFilter, stockFilter]);

  // Reset page when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, categoryFilter, stockFilter, itemsPerPage]);

  // Pagination calculations
  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const handleOpenAdd = () => {
    setEditingProd(null);
    setFormData({
      name: '',
      price: '',
      oldPrice: '',
      author: '',
      category: 'Fiction',
      stock: 50,
      image: 'https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_15.jpg?v=1728615410&width=520',
      description: ''
    });
    setShowModal(true);
  };

  const handleOpenEdit = (prod) => {
    setEditingProd(prod);
    setFormData({
      name: prod.name || '',
      price: prod.price || '',
      oldPrice: prod.oldPrice || '',
      author: prod.author || '',
      category: prod.category || 'Fiction',
      stock: prod.stock || 50,
      image: prod.image || '',
      description: prod.description || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}" from store catalog?`)) {
      try {
        await api.deleteProduct(id);
        showAlert('success', `"${name}" removed successfully.`);
        loadProducts();
      } catch (err) {
        showAlert('error', err.message || 'Failed to delete product.');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProd) {
        await api.updateProduct(editingProd.id, formData);
        showAlert('success', `Product "${formData.name}" updated successfully.`);
      } else {
        await api.addProduct(formData);
        showAlert('success', `New product "${formData.name}" added to catalog.`);
      }
      setShowModal(false);
      loadProducts();
    } catch (err) {
      showAlert('error', err.message || 'Operation failed.');
    }
  };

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

      {/* Main Card Box */}
      <div className="admin-card-box">
        <div className="admin-card-header">
          <div className="admin-card-header-left">
            <h3>Book Products Catalog ({totalItems})</h3>
            <p>Manage books, pricing, inventory stock, and descriptions</p>
          </div>

          <button
            className="admin-action-btn"
            onClick={handleOpenAdd}
            data-tooltip="Add a new book title to store catalog"
          >
            <AdminIcon name="plus" size={16} />
            <span>Add New Book Product</span>
          </button>
        </div>

        {/* Toolbar: Search, Filters, Page Size */}
        <div className="admin-toolbar">
          <div className="admin-search-box">
            <span className="admin-search-icon">
              <AdminIcon name="search" size={15} />
            </span>
            <input
              type="text"
              placeholder="Search by title or author..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="admin-search-input"
              data-tooltip="Real-time title & author filter"
            />
          </div>

          <div className="admin-filter-group">
            <select
              value={categoryFilter}
              onChange={e => setCategoryFilter(e.target.value)}
              className="admin-filter-select"
              data-tooltip="Filter books by genre/category"
            >
              <option value="All">All Categories</option>
              <option value="Fiction">Fiction</option>
              <option value="Non-Fiction">Non-Fiction</option>
              <option value="Mystery">Mystery</option>
              <option value="Fantasy">Fantasy</option>
              <option value="Biography">Biography</option>
              <option value="Technology">Technology</option>
              <option value="Children">Children</option>
            </select>

            <select
              value={stockFilter}
              onChange={e => setStockFilter(e.target.value)}
              className="admin-filter-select"
              data-tooltip="Filter by warehouse inventory level"
            >
              <option value="All">All Stock Levels</option>
              <option value="in_stock">In Stock (20+)</option>
              <option value="low_stock">Low Stock (1-19)</option>
              <option value="out_of_stock">Out of Stock (0)</option>
            </select>

            <select
              value={itemsPerPage}
              onChange={e => setItemsPerPage(Number(e.target.value))}
              className="admin-filter-select"
              data-tooltip="Items displayed per page"
            >
              <option value="6">6 per page</option>
              <option value="8">8 per page</option>
              <option value="12">12 per page</option>
              <option value="20">20 per page</option>
            </select>

            {(searchTerm || categoryFilter !== 'All' || stockFilter !== 'All') && (
              <button
                className="admin-filter-reset-btn"
                onClick={() => {
                  setSearchTerm('');
                  setCategoryFilter('All');
                  setStockFilter('All');
                }}
                data-tooltip="Clear search and reset filters"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Content Table or Empty State */}
        {loading ? (
          <div className="admin-empty-state">
            <span className="admin-empty-icon">⏳</span>
            <h4>Loading catalog products...</h4>
            <p>Retrieving product records from API database</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="admin-empty-state">
            <span className="admin-empty-icon">📚</span>
            <h4>No products match your criteria</h4>
            <p>Try clearing filters or search terms to see products.</p>
          </div>
        ) : (
          <>
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Cover</th>
                    <th>Book Title</th>
                    <th>Author</th>
                    <th>Category</th>
                    <th>Selling Price</th>
                    <th>Inventory Stock</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedProducts.map(p => {
                    const stock = parseInt(p.stock, 10) || 0;
                    let stockClass = 'in-stock';
                    let stockLabel = `${stock} in stock`;
                    if (stock === 0) {
                      stockClass = 'out-of-stock';
                      stockLabel = 'Out of Stock';
                    } else if (stock < 20) {
                      stockClass = 'low-stock';
                      stockLabel = `Low (${stock})`;
                    }

                    return (
                      <tr key={p.id}>
                        <td>
                          <img
                            src={p.image || 'https://via.placeholder.com/60x80?text=Book'}
                            alt={p.name}
                            className="admin-table-img"
                            onError={e => {
                              e.target.onerror = null;
                              e.target.src = 'https://via.placeholder.com/60x80?text=No+Cover';
                            }}
                          />
                        </td>
                        <td>
                          {/* Single Clean Title - No repeated subtitle */}
                          <strong style={{ fontSize: '0.92rem', color: '#0f172a' }}>
                            {p.name}
                          </strong>
                        </td>
                        <td>
                          <span style={{ color: '#334155', fontWeight: 500 }}>
                            {p.author || 'Unknown'}
                          </span>
                        </td>
                        <td>
                          <span className="badge-status user">
                            {p.category || 'General'}
                          </span>
                        </td>
                        <td>
                          <div>
                            <strong style={{ color: '#0f172a', fontSize: '0.95rem' }}>
                              ${parseFloat(p.price || 0).toFixed(2)}
                            </strong>
                            {p.oldPrice && (
                              <span style={{ marginLeft: '6px', fontSize: '0.78rem', color: '#94a3b8', textDecoration: 'line-through' }}>
                                ${parseFloat(p.oldPrice).toFixed(2)}
                              </span>
                            )}
                          </div>
                        </td>
                        <td>
                          <span
                            className={`badge-stock ${stockClass}`}
                            data-tooltip={`${stock} units currently registered in inventory`}
                          >
                            ● {stockLabel}
                          </span>
                        </td>
                        <td>
                          {/* Hospital Style Action Icon Buttons: Eye, Edit, Delete */}
                          <div className="table-action-btns">
                            <button
                              type="button"
                              className="table-action-icon-btn view"
                              onClick={() => setViewingProd(p)}
                              data-tooltip="View Full Book Details"
                              aria-label="View Details"
                            >
                              <AdminIcon name="eye" size={15} />
                            </button>

                            <button
                              type="button"
                              className="table-action-icon-btn edit"
                              onClick={() => handleOpenEdit(p)}
                              data-tooltip="Edit Book Product"
                              aria-label="Edit Book"
                            >
                              <AdminIcon name="edit" size={15} />
                            </button>

                            <button
                              type="button"
                              className="table-action-icon-btn delete"
                              onClick={() => handleDelete(p.id, p.name)}
                              data-tooltip="Delete Book"
                              aria-label="Delete Book"
                            >
                              <AdminIcon name="trash" size={15} />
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
                Showing <strong>{startIndex + 1}</strong> to <strong>{Math.min(startIndex + itemsPerPage, totalItems)}</strong> of <strong>{totalItems}</strong> book products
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

      {/* View Book Details Modal (Keeping extra details inside modal, not outside) */}
      {viewingProd && (
        <div className="modal-overlay" onClick={() => setViewingProd(null)}>
          <div className="modal-card" onClick={e => e.stopPropagation()} style={{ maxWidth: '520px' }}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AdminIcon name="products" size={20} color="#2563eb" />
                <h3 style={{ margin: 0, fontSize: '1.2rem' }}>Book Product Overview</h3>
              </div>
              <button
                className="modal-close-btn"
                onClick={() => setViewingProd(null)}
                data-tooltip="Close"
              >
                ✕
              </button>
            </div>

            <div style={{ display: 'flex', gap: '20px', margin: '14px 0', alignItems: 'flex-start' }}>
              <img
                src={viewingProd.image || 'https://via.placeholder.com/120x160?text=Cover'}
                alt={viewingProd.name}
                style={{
                  width: '110px',
                  height: '150px',
                  objectFit: 'cover',
                  borderRadius: '10px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
                  flexShrink: 0
                }}
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: 0 }}>
                <h4 style={{ margin: 0, fontSize: '1.1rem', color: '#0f172a' }}>{viewingProd.name}</h4>
                <div style={{ fontSize: '0.86rem', color: '#64748b' }}>
                  Author: <strong style={{ color: '#334155' }}>{viewingProd.author || 'Unknown'}</strong>
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <span className="badge-status user">{viewingProd.category}</span>
                  <span className="badge-stock in-stock">Stock: {viewingProd.stock || 0} units</span>
                </div>
                <div style={{ marginTop: '4px' }}>
                  <span style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>
                    ${parseFloat(viewingProd.price || 0).toFixed(2)}
                  </span>
                  {viewingProd.oldPrice && (
                    <span style={{ marginLeft: '8px', fontSize: '0.85rem', color: '#94a3b8', textDecoration: 'line-through' }}>
                      ${parseFloat(viewingProd.oldPrice).toFixed(2)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '14px', marginTop: '14px' }}>
              <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Full Book Synopsis &amp; Details
              </label>
              <p style={{ margin: '6px 0 0', fontSize: '0.9rem', color: '#334155', lineHeight: '1.6', background: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                {viewingProd.description || 'No detailed description provided for this catalog title.'}
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
              <button
                type="button"
                className="admin-action-btn secondary"
                onClick={() => setViewingProd(null)}
              >
                Close
              </button>
              <button
                type="button"
                className="admin-action-btn"
                onClick={() => {
                  const p = viewingProd;
                  setViewingProd(null);
                  handleOpenEdit(p);
                }}
              >
                <AdminIcon name="edit" size={15} />
                <span>Edit Product</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingProd ? 'Edit Book Product' : 'Add New Book Product'}</h3>
              <button
                className="modal-close-btn"
                onClick={() => setShowModal(false)}
                data-tooltip="Close dialog"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="admin-form-grid">
              <div className="admin-form-group full">
                <label>Book Title / Name *</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. The Great Gatsby"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label>Selling Price ($) *</label>
                <input
                  required
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="29.95"
                  value={formData.price}
                  onChange={e => setFormData({ ...formData, price: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label>Original / Old Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="35.00"
                  value={formData.oldPrice}
                  onChange={e => setFormData({ ...formData, oldPrice: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label>Author</label>
                <input
                  type="text"
                  placeholder="e.g. F. Scott Fitzgerald"
                  value={formData.author}
                  onChange={e => setFormData({ ...formData, author: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label>Category / Genre</label>
                <select
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value })}
                >
                  <option value="Fiction">Fiction</option>
                  <option value="Non-Fiction">Non-Fiction</option>
                  <option value="Mystery">Mystery</option>
                  <option value="Fantasy">Fantasy</option>
                  <option value="Biography">Biography</option>
                  <option value="Technology">Technology</option>
                  <option value="Children">Children</option>
                </select>
              </div>

              <div className="admin-form-group full">
                <label>Inventory Stock Quantity</label>
                <input
                  type="number"
                  min="0"
                  placeholder="50"
                  value={formData.stock}
                  onChange={e => setFormData({ ...formData, stock: e.target.value })}
                />
              </div>

              <div className="admin-form-group full">
                <label>Cover Image URL</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={formData.image}
                  onChange={e => setFormData({ ...formData, image: e.target.value })}
                />
                {formData.image && (
                  <div className="modal-image-preview">
                    <img
                      src={formData.image}
                      alt="Cover Preview"
                      onError={e => { e.target.src = 'https://via.placeholder.com/50x64?text=Invalid'; }}
                    />
                    <div className="modal-image-preview-text">
                      <strong>Cover Preview</strong>
                      <p style={{ margin: '2px 0 0' }}>Live image display from provided URL</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="admin-form-group full">
                <label>Book Description &amp; Synopsis</label>
                <textarea
                  rows="3"
                  placeholder="Enter book overview..."
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="admin-form-group full" style={{ marginTop: '10px' }}>
                <button
                  type="submit"
                  className="admin-action-btn"
                  style={{ width: '100%', justifyContent: 'center' }}
                  data-tooltip="Save product changes to database"
                >
                  {editingProd ? 'Save Product Changes' : 'Publish New Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
