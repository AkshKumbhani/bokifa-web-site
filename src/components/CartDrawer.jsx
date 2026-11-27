import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './CartDrawer.css';

export default function CartDrawer({ cart, open, onClose, onUpdateQty, onRemove }) {
  const FREE_SHIPPING_THRESHOLD = 780;
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  // Lock body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`cd-backdrop ${open ? 'cd-backdrop--open' : ''}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <aside className={`cd-drawer ${open ? 'cd-drawer--open' : ''}`} role="dialog" aria-label="Shopping cart">

        {/* Header */}
        <div className="cd-header">
          <div className="cd-header-left">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            <span className="cd-header-title">{cart.reduce((s, i) => s + i.qty, 0)} item{cart.reduce((s, i) => s + i.qty, 0) !== 1 ? 's' : ''}</span>
          </div>
          <button className="cd-close" onClick={onClose} aria-label="Close cart">✕</button>
        </div>

        {/* Free shipping progress */}
        <div className="cd-shipping-bar">
          {remaining > 0
            ? <p className="cd-shipping-msg">Spend <strong>${remaining.toFixed(2)}</strong> more and get free shipping!</p>
            : <p className="cd-shipping-msg cd-shipping-msg--done">🎉 You have free shipping!</p>
          }
          <div className="cd-progress-track">
            <div className="cd-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Cart Items */}
        <div className="cd-items">
          {cart.length === 0 ? (
            <div className="cd-empty">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              <p>Your cart is empty</p>
              <Link to="/shop" className="cd-shop-link" onClick={onClose}>Continue Shopping</Link>
            </div>
          ) : (
            cart.map(item => (
              <div className="cd-item" key={item.id}>
                <Link to={`/shop/${item.id}`} onClick={onClose} className="cd-item-img-wrap">
                  <img src={item.image} alt={item.name} />
                </Link>
                <div className="cd-item-info">
                  <Link to={`/shop/${item.id}`} onClick={onClose} className="cd-item-name">{item.name}</Link>
                  <p className="cd-item-format">Format: Hardcover</p>
                  <div className="cd-item-bottom">
                    <div className="cd-qty">
                      <button className="cd-qty-btn" onClick={() => onUpdateQty(item.id, item.qty - 1)} aria-label="Decrease">−</button>
                      <span className="cd-qty-val">{item.qty}</span>
                      <button className="cd-qty-btn" onClick={() => onUpdateQty(item.id, item.qty + 1)} aria-label="Increase">+</button>
                    </div>
                    <span className="cd-item-price">${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                </div>
                <button className="cd-item-remove" onClick={() => onRemove(item.id)} aria-label="Remove">✕</button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="cd-footer">
            <div className="cd-footer-actions">
              <button className="cd-note-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                </svg>
                Add note
              </button>
              <button className="cd-note-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
                </svg>
                Shipping
              </button>
            </div>
            <div className="cd-subtotal-row">
              <span className="cd-subtotal-label">Subtotal:</span>
              <span className="cd-subtotal-amount">${subtotal.toFixed(2)} USD</span>
            </div>
            <p className="cd-tax-note">Taxes and shipping calculated at checkout</p>
            <p className="cd-currency-note">All charges are billed in USD. While the content of your cart is currently displayed in USD.</p>
            <Link to="/checkout" className="cd-checkout-btn" onClick={onClose}>Checkout</Link>
            <Link to="/cart" className="cd-cart-btn" onClick={onClose}>Cart</Link>
          </div>
        )}
      </aside>
    </>
  );
}
