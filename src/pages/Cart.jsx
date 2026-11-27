import { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Cart.css';

// Payment icons SVG map
const PAY_ICONS = [
  { name: 'Mastercard', color: '#eb001b/#f79e1b', viewBox: '0 0 38 24', content: (
    <g>
      <rect width="38" height="24" rx="4" fill="#fff" stroke="#e8e8e8" strokeWidth="1"/>
      <circle cx="15" cy="12" r="7" fill="#EB001B" opacity="0.9"/>
      <circle cx="23" cy="12" r="7" fill="#F79E1B" opacity="0.9"/>
      <path d="M19 6.8a7 7 0 0 1 0 10.4A7 7 0 0 1 19 6.8z" fill="#FF5F00"/>
    </g>
  )},
  { name: 'PayPal', viewBox: '0 0 60 24', content: (
    <g>
      <rect width="60" height="24" rx="4" fill="#fff" stroke="#e8e8e8" strokeWidth="1"/>
      <text x="10" y="16" fontFamily="Arial" fontWeight="bold" fontSize="11" fill="#003087">Pay</text>
      <text x="28" y="16" fontFamily="Arial" fontWeight="bold" fontSize="11" fill="#009cde">Pal</text>
    </g>
  )},
  { name: 'Visa', viewBox: '0 0 50 24', content: (
    <g>
      <rect width="50" height="24" rx="4" fill="#fff" stroke="#e8e8e8" strokeWidth="1"/>
      <text x="8" y="17" fontFamily="Arial" fontWeight="bold" fontSize="14" fill="#1a1f71" letterSpacing="-0.5">VISA</text>
    </g>
  )},
  { name: 'Western Union', viewBox: '0 0 70 24', content: (
    <g>
      <rect width="70" height="24" rx="4" fill="#fff" stroke="#e8e8e8" strokeWidth="1"/>
      <text x="6" y="15" fontFamily="Arial" fontWeight="bold" fontSize="8" fill="#ffcd00">WESTERN</text>
      <text x="6" y="20" fontFamily="Arial" fontWeight="bold" fontSize="8" fill="#231f20">UNION</text>
    </g>
  )},
  { name: 'Skrill', viewBox: '0 0 55 24', content: (
    <g>
      <rect width="55" height="24" rx="4" fill="#fff" stroke="#e8e8e8" strokeWidth="1"/>
      <text x="8" y="16" fontFamily="Arial" fontWeight="bold" fontSize="12" fill="#862165">Skrill</text>
    </g>
  )},
  { name: 'Google Pay', viewBox: '0 0 60 24', content: (
    <g>
      <rect width="60" height="24" rx="4" fill="#fff" stroke="#e8e8e8" strokeWidth="1"/>
      <text x="6" y="16" fontFamily="Arial" fontWeight="bold" fontSize="11" fill="#4285F4">G</text>
      <text x="16" y="16" fontFamily="Arial" fontSize="10" fill="#555">Pay</text>
    </g>
  )},
  { name: 'Discover', viewBox: '0 0 60 24', content: (
    <g>
      <rect width="60" height="24" rx="4" fill="#fff" stroke="#e8e8e8" strokeWidth="1"/>
      <text x="6" y="16" fontFamily="Arial" fontWeight="bold" fontSize="9" fill="#231f20">DISCOVER</text>
      <circle cx="52" cy="12" r="8" fill="#f76f20"/>
    </g>
  )},
];

export default function CartPage({ cart = [], onUpdateQty = () => {}, onRemove = () => {}, onAddToCart = () => {}, onQuickView = () => {}, wishlist = [], onToggleWishlist = () => {} }) {
  const [note, setNote] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [country, setCountry] = useState('');
  const [zip, setZip] = useState('');
  const [shippingResult, setShippingResult] = useState(null);

  const safeCart = Array.isArray(cart) ? cart : [];
  const FREE_SHIPPING_THRESHOLD = 780;
  const subtotal = safeCart.reduce((sum, item) => sum + (parseFloat(item.price) || 0) * (item.qty || 1), 0);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const safeWishlist = Array.isArray(wishlist) ? wishlist : [];
  const safeProducts = Array.isArray(products) ? products : [];
  const youMayAlsoLike = safeProducts.filter(p => !safeCart.find(c => c.id === p.id)).slice(0, 3);

  const handleEstimate = (e) => {
    e.preventDefault();
    if (!country) return;
    setShippingResult('Free shipping available to your location!');
  };

  return (
    <main className="cart-page">

      {/* ===== YOUR CART HEADING ===== */}
      <section className="cart-hero">
        <h1 className="cart-title">Your cart</h1>
        {/* Shipping progress */}
        <div className="cart-shipping-bar">
          {remaining > 0
            ? <p className="cart-shipping-msg">Spend <strong>${remaining.toFixed(2)}</strong> more and get free shipping!</p>
            : <p className="cart-shipping-msg cart-shipping-done">You are eligible for free shipping!</p>
          }
          <div className="cart-progress-track">
            <div className="cart-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </section>

      {safeCart.length === 0 ? (
        <section className="cart-empty">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/shop" className="cart-empty-btn">Continue Shopping</Link>
        </section>
      ) : (
        <section className="cart-content">

          {/* ===== ITEMS TABLE ===== */}
          <div className="cart-table-wrap">
            {/* Table header */}
            <div className="cart-table-head">
              <span>PRODUCT</span>
              <span>QUANTITY</span>
              <span>TOTAL</span>
            </div>

            {/* Items */}
            {safeCart.map(item => {
              const itemPrice = parseFloat(item.price) || 0;
              const itemQty = item.qty || 1;
              const itemTotal = itemPrice * itemQty;

              return (
                <div className="cart-row" key={item.id}>
                  {/* Image + info */}
                  <div className="cart-row-product">
                    <Link to={`/shop/${item.id}`} className="cart-row-img-link">
                      <img src={item.image} alt={item.name} />
                    </Link>
                    <div className="cart-row-info">
                      <Link to={`/shop/${item.id}`} className="cart-row-name">{item.name}</Link>
                      <p className="cart-row-format">Format: Hardcover</p>
                      <p className="cart-row-unitprice">${itemPrice.toFixed(2)}</p>
                      <button className="cart-row-remove" onClick={() => onRemove(item.id)}>Remove</button>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="cart-row-qty">
                    <div className="cart-qty-ctrl">
                      <button className="cart-qty-btn" onClick={() => onUpdateQty(item.id, itemQty - 1)} aria-label="Decrease">−</button>
                      <span className="cart-qty-val">{itemQty}</span>
                      <button className="cart-qty-btn" onClick={() => onUpdateQty(item.id, itemQty + 1)} aria-label="Increase">+</button>
                    </div>
                    <button className="cart-row-remove-mobile" onClick={() => onRemove(item.id)}>Remove</button>
                  </div>

                  {/* Total */}
                  <div className="cart-row-total">
                    ${itemTotal.toFixed(2)}
                  </div>
                </div>
              );
            })}
          </div>

          {/* ===== ADD NOTE ===== */}
          <div className="cart-note-section">
            <h3 className="cart-note-title">ADD NOTE</h3>
            <textarea
              className="cart-note-textarea"
              placeholder="Add Note"
              value={note}
              onChange={e => setNote(e.target.value)}
              rows={4}
            />
          </div>

          {/* ===== SHIPPING ESTIMATE ===== */}
          <div className="cart-shipping-section">
            <h3 className="cart-shipping-title">Get shipping estimates</h3>
            <form className="cart-shipping-form" onSubmit={handleEstimate}>
              <div className="cart-shipping-row">
                <div className="cart-shipping-field">
                  <label>Country</label>
                  <select value={country} onChange={e => setCountry(e.target.value)}>
                    <option value="">--</option>
                    <option value="US">United States</option>
                    <option value="GB">United Kingdom</option>
                    <option value="AU">Australia</option>
                    <option value="CA">Canada</option>
                    <option value="IN">India</option>
                    <option value="VN">Vietnam</option>
                    <option value="SG">Singapore</option>
                    <option value="DE">Germany</option>
                    <option value="FR">France</option>
                    <option value="JP">Japan</option>
                  </select>
                </div>
                <div className="cart-shipping-field">
                  <label>Zip code</label>
                  <input
                    type="text"
                    placeholder="Enter zip code"
                    value={zip}
                    onChange={e => setZip(e.target.value)}
                  />
                </div>
              </div>
              <button type="submit" className="cart-estimate-btn">Estimate</button>
              {shippingResult && (
                <p className="cart-shipping-result">✓ {shippingResult}</p>
              )}
            </form>
          </div>

          {/* ===== SUBTOTAL ===== */}
          <div className="cart-summary-box">
            <div className="cart-summary-row">
              <span className="cart-summary-label">Subtotal</span>
              <span className="cart-summary-value">${subtotal.toFixed(2)} USD</span>
            </div>
            <p className="cart-summary-note">Taxes and shipping calculated at checkout</p>

            {/* Terms checkbox */}
            <label className="cart-terms-label">
              <input
                type="checkbox"
                id="cart-agree"
                checked={agreed}
                onChange={e => setAgreed(e.target.checked)}
              />
              I agree with the <Link to="/terms" className="cart-terms-link">terms and conditions</Link>
            </label>

            {/* Checkout */}
            <Link
              to="/checkout"
              className={`cart-checkout-btn ${!agreed ? 'cart-checkout-btn--disabled' : ''}`}
              onClick={e => { if (!agreed) e.preventDefault(); }}
            >
              Checkout
            </Link>

            {/* Payment icons */}
            <div className="cart-pay-section">
              <p className="cart-pay-label">We accept</p>
              <div className="cart-pay-icons">
                {PAY_ICONS.map(icon => (
                  <svg key={icon.name} viewBox={icon.viewBox} className="cart-pay-icon" aria-label={icon.name}>
                    {icon.content}
                  </svg>
                ))}
              </div>
            </div>
          </div>

        </section>
      )}

      {/* ===== YOU MAY ALSO LIKE ===== */}
      {youMayAlsoLike.length > 0 && (
        <section className="cart-also-like">
          <h2 className="cart-also-title">You may also like</h2>
          <div className="cart-also-grid">
            {youMayAlsoLike.map(product => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} onQuickView={onQuickView} wishlist={wishlist} onToggleWishlist={onToggleWishlist} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
