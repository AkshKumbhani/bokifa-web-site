import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './QuickViewDrawer.css';

export default function QuickViewDrawer({ product, open, onClose, onAddToCart }) {
  const [qty, setQty] = useState(1);
  const [format, setFormat] = useState('Hardcover');
  const [added, setAdded] = useState(false);

  // Reset state when a new product is opened
  useEffect(() => {
    if (open) {
      setQty(1);
      setFormat('Hardcover');
      setAdded(false);
    }
  }, [open, product]);

  // Lock body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!product) return null;

  const handleAddToCart = () => {
    onAddToCart(product, qty, format);
    setAdded(true);
    // Note: We don't close it automatically so the user can see the success message
  };

  return (
    <>
      <div
        className={`qv-backdrop ${open ? 'qv-backdrop--open' : ''}`}
        onClick={onClose}
      />

      <aside className={`qv-drawer ${open ? 'qv-drawer--open' : ''}`} role="dialog" aria-label="Quick View">
        <div className="qv-header">
          <span className="qv-header-title">Choose options</span>
          <button className="qv-close" onClick={onClose} aria-label="Close options">✕</button>
        </div>

        {added && (
          <div className="qv-success-banner">
            <div className="qv-success-text">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              Item added to your cart!
            </div>
            <Link to="/cart" className="qv-success-link" onClick={onClose}>View cart</Link>
          </div>
        )}

        <div className="qv-content">
          <div className="qv-product-info"> 
            <div className="qv-product-img-wrap">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="qv-product-details">
              <h2 className="qv-product-title">{product.name}</h2>
              <p className="qv-product-desc">
                {product.description || 'From the author of The Longest Ride and The Return comes a novel about...'}
              </p>
              <div className="qv-product-price">${product.price.toFixed(2)}</div>
            </div>
          </div>

          <div className="qv-options">
            <p className="qv-option-label">Format: <span>{format}</span></p>
            <div className="qv-format-btns">
              {['Hardcover', 'Paperback', 'Ebook', 'Audio cd'].map(f => (
                <button
                  key={f}
                  className={`qv-format-btn ${format === f ? 'active' : ''}`}
                  onClick={() => setFormat(f)}
                >
                  {f}
                </button>
              ))}
            </div>

            <p className="qv-option-label">Quantity</p>
            <div className="qv-qty-ctrl">
              <button className="qv-qty-btn" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease">−</button>
              <span className="qv-qty-val">{qty}</span>
              <button className="qv-qty-btn" onClick={() => setQty(qty + 1)} aria-label="Increase">+</button>
            </div>
          </div>
        </div>

        <div className="qv-footer">
          <button className="qv-add-btn" onClick={handleAddToCart}>Add To Cart</button>
        </div>
      </aside>
    </>
  );
}
