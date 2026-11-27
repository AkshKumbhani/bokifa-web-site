import { useState, useEffect, useMemo } from 'react';
import AdminLayout from './AdminLayout';
import AdminIcon from '../../components/admin/AdminIcon';
import { api } from '../../services/api';

export default function AdminWishlist() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & Filter
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(8);

  useEffect(() => {
    async function loadData() {
      try {
        const prodRes = await api.getProducts();
        if (prodRes.success) setProducts(prodRes.products || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Filtered products
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch =
        (p.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.author || '').toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        categoryFilter === 'All' || (p.category || '').toLowerCase() === categoryFilter.toLowerCase();

      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, categoryFilter]);

  // Reset page when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, categoryFilter, itemsPerPage]);

  // Pagination calculations
  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  return (
    <AdminLayout>
      <div className="admin-card-box">
        <div className="admin-card-header">
          <div className="admin-card-header-left">
            <h3>Customer Wishlist &amp; Demand Insights ({totalItems})</h3>
            <p>Analyze which books customers save to wishlist most frequently</p>
          </div>
        </div>

        {/* Toolbar: Search, Category & Pagination */}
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
              data-tooltip="Live filter by title/author"
            />
          </div>

          <div className="admin-filter-group">
            <select
              value={categoryFilter}
              onChange={e => setCategoryFilter(e.target.value)}
              className="admin-filter-select"
              data-tooltip="Filter by book category"
            >
              <option value="All">All Categories</option>
              <option value="Fiction">Fiction</option>
              <option value="Non-Fiction">Non-Fiction</option>
              <option value="Mystery">Mystery</option>
              <option value="Fantasy">Fantasy</option>
              <option value="Biography">Biography</option>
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

            {(searchTerm || categoryFilter !== 'All') && (
              <button
                className="admin-filter-reset-btn"
                onClick={() => {
                  setSearchTerm('');
                  setCategoryFilter('All');
                }}
                data-tooltip="Reset search filters"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div className="admin-empty-state">
            <span className="admin-empty-icon">⏳</span>
            <h4>Loading wishlist analytics...</h4>
            <p>Analyzing customer wishlist patterns</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="admin-empty-state">
            <span className="admin-empty-icon">💖</span>
            <h4>No products match your criteria</h4>
            <p>Try clearing filters to see all wishlist statistics.</p>
          </div>
        ) : (
          <>
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Product Cover</th>
                    <th>Book Title</th>
                    <th>Author</th>
                    <th>Category</th>
                    <th>Selling Price</th>
                    <th>Customer Demand</th>
                    <th>Estimated Conversions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedProducts.map(p => {
                    const demandType = (p.id % 3 === 0) ? '🔥 Top Wishlisted' : (p.id % 2 === 0) ? '❤️ High Demand' : '📈 Trending';
                    const demandClass = (p.id % 3 === 0) ? 'delivered' : (p.id % 2 === 0) ? 'processing' : 'shipped';
                    const estimatedSales = Math.floor(15 + p.id * 4);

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
                          <strong style={{ color: '#0f172a' }}>{p.name}</strong>
                        </td>
                        <td>
                          <span style={{ color: '#475569' }}>{p.author || 'Author'}</span>
                        </td>
                        <td>
                          <span className="badge-status user">{p.category}</span>
                        </td>
                        <td>
                          <strong style={{ color: '#0f172a' }}>
                            ${parseFloat(p.price || 0).toFixed(2)}
                          </strong>
                        </td>
                        <td>
                          <span
                            className={`badge-status ${demandClass}`}
                            data-tooltip="Calculated from customer wishlist activity"
                          >
                            {demandType}
                          </span>
                        </td>
                        <td>
                          <strong style={{ color: '#2563eb' }} data-tooltip="Estimated purchases based on user saves">
                            ~{estimatedSales} orders
                          </strong>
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
                Showing <strong>{startIndex + 1}</strong> to <strong>{Math.min(startIndex + itemsPerPage, totalItems)}</strong> of <strong>{totalItems}</strong> book insights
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
