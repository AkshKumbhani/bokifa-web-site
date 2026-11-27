import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import './Wishlist.css';

export default function WishlistPage({ wishlist, onAddToCart, onQuickView, onToggleWishlist }) {
  return (
    <main className="wishlist-page">
      {/* Page Hero */}
      <div className="wishlist-hero">
        <div className="container">
          <h1>Wishlist</h1>
          <div className="breadcrumb">
            <Link to="/">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
              Home
            </Link>
            <span>/</span>
            <span>Wishlist</span>
          </div>
        </div>
      </div>

      <div className="container">
        {wishlist.length === 0 ? (
          <div className="wishlist-empty">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <h2>Your wishlist is empty</h2>
            <p>Save items you want to buy later by clicking the heart icon.</p>
            <Link to="/shop" className="wishlist-shop-btn">Continue Shopping</Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlist.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
                wishlist={wishlist}
                onToggleWishlist={onToggleWishlist}
                layout="wishlist"
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
