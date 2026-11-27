import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { api } from '../services/api';
import { products as fallbackProducts, categories } from '../data/products';
import './Shop.css';

const SORT_OPTIONS = [
  { value: 'alpha-asc', label: 'Alphabetically, A-Z' },
  { value: 'alpha-desc', label: 'Alphabetically, Z-A' },
  { value: 'price-asc', label: 'Price, low to high' },
  { value: 'price-desc', label: 'Price, high to low' },
  { value: 'newest', label: 'Date, new to old' },
  { value: 'oldest', label: 'Date, old to new' },
  { value: 'featured', label: 'Featured' },
];

export default function Shop({ onAddToCart, onQuickView, wishlist, onToggleWishlist }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sort, setSort] = useState('alpha-asc');
  const [priceRange, setPriceRange] = useState([0, 300]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [view, setView] = useState('grid');
  const [productList, setProductList] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await api.getProducts();
        if (res.success && res.products.length > 0) {
          setProductList(res.products);
        } else {
          setProductList(fallbackProducts);
        }
      } catch (err) {
        setProductList(fallbackProducts);
      }
    }
    loadProducts();
  }, []);

  const activeCategory = searchParams.get('cat') || '';

  const filtered = productList
    .filter(p => !activeCategory || (p.category && p.category.toLowerCase() === activeCategory.toLowerCase()) || (activeCategory === 'new' && p.isNew) || (activeCategory === 'sale' && p.oldPrice))
    .filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])
    .sort((a, b) => {
      if (sort === 'alpha-asc') return a.name.localeCompare(b.name);
      if (sort === 'alpha-desc') return b.name.localeCompare(a.name);
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'newest') return b.id - a.id;
      if (sort === 'oldest') return a.id - b.id;
      return 0;
    });

  return (
    <main className="shop-page">
      {/* Page Hero */}
      <div className="shop-hero-white">
        <div className="container">
          <div className="shop-breadcrumb">
            <Link to="/">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '5px', verticalAlign: '-2px'}}>
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
              Home
            </Link>
            <span className="sep">/</span>
            <span>Products</span>
          </div>
          <h1 className="shop-title-large">Products Catalog ({filtered.length})</h1>
        </div>
      </div>

      <div className="container">
        <div className="shop-layout">
          {/* Sidebar Filters */}
          <aside className={`shop-sidebar ${filtersOpen ? 'open' : ''}`}>
            <div className="sidebar-block">
              <ul className="cat-list">
                <li>
                  <button className={`cat-btn ${!activeCategory ? 'active' : ''}`} onClick={() => setSearchParams({})}>
                    Books <span className="cat-count">({productList.length})</span>
                  </button>
                </li>
                <li>
                  <button className={`cat-btn ${activeCategory === 'new' ? 'active' : ''}`} onClick={() => setSearchParams({ cat: 'new' })}>
                    Books New <span className="cat-count">({productList.length})</span>
                  </button>
                </li>
                {[
                  { name: 'Family', count: 7 },
                  { name: 'Fantasy', count: 7 },
                  { name: 'Fiction', count: 28 },
                  { name: 'Horror', count: 7 },
                  { name: 'Non-Fiction', count: 12 },
                  { name: 'Technology', count: 8 }
                ].map(c => (
                  <li key={c.name}>
                    <button
                      className={`cat-btn ${activeCategory.toLowerCase() === c.name.toLowerCase() ? 'active' : ''}`}
                      onClick={() => setSearchParams({ cat: c.name.toLowerCase() })}
                    >
                      {c.name} <span className="cat-count">({c.count})</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sidebar-block">
              <h3 className="sidebar-block-title">Filters</h3>
              <div style={{ marginTop: '12px' }}>
                <h4 style={{ fontSize: '15px', fontWeight: '600', color: '#111', marginBottom: '10px' }}>Availability</h4>
                <div className="filter-checkbox-list">
                  <label className="filter-checkbox-item">
                    <input type="checkbox" defaultChecked />
                    <span>In stock (27)</span>
                  </label>
                  <label className="filter-checkbox-item">
                    <input type="checkbox" />
                    <span>Out of stock (2)</span>
                  </label>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid Area */}
          <div className="shop-content">
            <div className="shop-toolbar">
              <div className="toolbar-left">
                <span className="showing-text">Showing 1–{filtered.length} of {filtered.length} results</span>
              </div>
              <div className="toolbar-right">
                <select value={sort} onChange={e => setSort(e.target.value)} className="sort-select">
                  {SORT_OPTIONS.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className={`products-grid ${view === 'list' ? 'list-view' : ''}`}>
              {filtered.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onQuickView={onQuickView}
                  wishlist={wishlist}
                  onToggleWishlist={onToggleWishlist}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
