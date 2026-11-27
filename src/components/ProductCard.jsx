import { useState } from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

export default function ProductCard({ product, onAddToCart, onQuickView, wishlist = [], onToggleWishlist, layout }) {
  const isWishlisted = wishlist.some(item => item.id === product.id);
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    onAddToCart && onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const price = parseFloat(product.price || 0);
  const comparePrice = parseFloat(product.comparePrice || product.compare_price || 0);
  const discount = comparePrice > 0
    ? Math.round((1 - price / comparePrice) * 100)
    : 15;

  const rating = product.rating || 0;
  const reviews = product.reviews || 0;

  return (
    <div className="product-card">
      <Link to={`/shop/${product.id}`} className="product-card-link">
        {/* Image wrap */}
        <div className="product-img-wrap">
          <img src={product.image} alt={product.name} loading="lazy" />

          {/* Badge -15% circular top-left or Sold Out */}
          <div className="product-badges">
            {product.stock === 0 || product.isSoldOut ? (
              <span className="badge-sold-out">Sold Out</span>
            ) : (
              <span className="badge-circle">-{discount}%</span>
            )}
          </div>

          {/* Wishlist top-right */}
          <button
            className={`wishlist-icon-btn ${isWishlisted ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); onToggleWishlist && onToggleWishlist(product); }}
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill={isWishlisted ? '#e02b2b' : 'none'} stroke={isWishlisted ? '#e02b2b' : '#333'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>

          {/* Quick View top-right (below wishlist) */}
          <button
            className="quickview-icon-btn"
            onClick={(e) => { e.preventDefault(); onQuickView && onQuickView(product); }}
            aria-label="Quick view"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
            </svg>
          </button>

          {/* Quick add / hover overlay - Only show if not wishlist layout */}
          {layout !== 'wishlist' && (
            <button
              className={`add-to-cart-overlay ${added ? 'added' : ''}`}
              onClick={handleAddToCart}
            >
              {added ? 'Added!' : 'Add to Cart'}
            </button>
          )}
        </div>

        {/* Info - matching Shopify layout */}
        <div className="product-info">
          {/* Star rating */}
          <div className="product-stars-row">
            <div className="stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`star ${star <= rating ? 'filled' : ''}`}
                >
                  ★
                </span>
              ))}
            </div>
            <span className="rating-count">({reviews})</span>
          </div>

          {/* Name */}
          <h3 className="product-name">{product.name}</h3>

          {/* Vendor */}
          <p className="product-vendor">{product.vendor || 'Ap Bokifa'}</p>

          {/* Price */}
          <div className="product-price-row">
            <span className="product-price">${price.toFixed(2)}</span>
          </div>

          {/* Add to cart for wishlist layout */}
          {layout === 'wishlist' && (
            <button
              className={`wishlist-add-btn ${added ? 'added' : ''}`}
              onClick={handleAddToCart}
            >
              {added ? 'Added!' : '+ Add To Cart'}
            </button>
          )}
        </div>
      </Link>
    </div>
  );
}
