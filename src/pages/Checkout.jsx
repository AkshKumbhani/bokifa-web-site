import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import './Checkout.css';

export default function Checkout({ cart }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [discount, setDiscount] = useState('');

  // Payment choice (card, upi, cod)
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [upiId, setUpiId] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState(null);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handlePayNow = async (e) => {
    e.preventDefault();

    if (!email || !phone) {
      setErrorMsg('Please enter both your email address and 10-digit mobile phone number.');
      return;
    }

    if (cart.length === 0) {
      setErrorMsg('Your shopping cart is empty.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      // 1. Process payment via backend API
      const payRes = await api.processPayment({
        orderId: 'TEMP-' + Date.now(),
        amount: subtotal,
        paymentMethod,
        cardDetails: { number: cardNumber, expiry: cardExpiry, cvv: cardCvv },
        upiId
      });

      if (!payRes.success) {
        throw new Error(payRes.message || 'Payment authorization failed.');
      }

      // 2. Create Order in backend MySQL database
      const orderRes = await api.createOrder({
        customerName: `${firstName} ${lastName}`.trim() || 'Guest Customer',
        customerEmail: email,
        customerPhone: phone,
        shippingAddress: `${address}, ${city} ${zipCode}`.trim(),
        items: cart,
        totalAmount: subtotal,
        paymentMethod,
        transactionId: payRes.transactionId
      });

      if (!orderRes.success) {
        throw new Error(orderRes.message || 'Failed to generate order record.');
      }

      // Show Receipt Popup
      setReceipt({
        orderNumber: orderRes.orderNumber,
        transactionId: payRes.transactionId,
        amount: subtotal,
        email,
        phone,
        items: cart
      });

    } catch (err) {
      setErrorMsg(err.message || 'Transaction could not be completed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-layout">
      {/* Left Column (Checkout Form) */}
      <div className="checkout-main">
        <header className="checkout-header">
          <Link to="/" className="checkout-logo">Ap Bokifa</Link>
          <Link to="/cart" className="checkout-cart-link">
            🛒 Cart ({cart.reduce((s, i) => s + i.qty, 0)})
          </Link>
        </header>

        <form className="checkout-form" onSubmit={handlePayNow}>
          
          {/* Contact Section */}
          <section className="checkout-section">
            <div className="checkout-section-header">
              <h2>Contact Information</h2>
              <Link to="/login" className="checkout-login-link">Sign in</Link>
            </div>
            <div className="input-row">
              <div className="input-field">
                <input 
                  type="email" 
                  required
                  placeholder="Email address (e.g. user@example.com)" 
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
              </div>
              <div className="input-field">
                <input 
                  type="tel" 
                  required
                  placeholder="10-Digit Mobile Number" 
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                />
              </div>
            </div>
          </section>

          {/* Delivery Section */}
          <section className="checkout-section">
            <h2>Shipping Address</h2>
            <div className="input-row">
              <div className="input-field">
                <input 
                  type="text" 
                  placeholder="First name" 
                  value={firstName}
                  onChange={e => setFirstName(e.target.value)}
                />
              </div>
              <div className="input-field">
                <input 
                  type="text" 
                  placeholder="Last name" 
                  value={lastName}
                  onChange={e => setLastName(e.target.value)}
                />
              </div>
            </div>
            <div className="input-group" style={{ marginTop: '10px' }}>
              <div className="input-field">
                <input 
                  type="text" 
                  placeholder="Street Address" 
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                />
              </div>
            </div>
            <div className="input-row" style={{ marginTop: '10px' }}>
              <div className="input-field">
                <input 
                  type="text" 
                  placeholder="City" 
                  value={city}
                  onChange={e => setCity(e.target.value)}
                />
              </div>
              <div className="input-field">
                <input 
                  type="text" 
                  placeholder="ZIP code" 
                  value={zipCode}
                  onChange={e => setZipCode(e.target.value)}
                />
              </div>
            </div>
          </section>

          {/* Payment Gateway Section */}
          <section className="checkout-section">
            <div className="checkout-section-header">
              <h2>Payment Process</h2>
            </div>

            <div className="auth-toggle" style={{ marginBottom: '16px' }}>
              <button
                type="button"
                className={`auth-toggle-btn ${paymentMethod === 'card' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('card')}
              >
                💳 Credit / Debit Card
              </button>
              <button
                type="button"
                className={`auth-toggle-btn ${paymentMethod === 'upi' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('upi')}
              >
                📱 UPI / Instant
              </button>
              <button
                type="button"
                className={`auth-toggle-btn ${paymentMethod === 'cod' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('cod')}
              >
                💵 Cash on Delivery
              </button>
            </div>

            {paymentMethod === 'card' && (
              <div className="payment-box">
                <div className="input-group">
                  <div className="input-field">
                    <input 
                      type="text" 
                      placeholder="Card Number (4532 XXXX XXXX 8921)" 
                      value={cardNumber}
                      onChange={e => setCardNumber(e.target.value)}
                    />
                  </div>
                </div>
                <div className="input-row" style={{ marginTop: '10px' }}>
                  <div className="input-field">
                    <input 
                      type="text" 
                      placeholder="MM / YY" 
                      value={cardExpiry}
                      onChange={e => setCardExpiry(e.target.value)}
                    />
                  </div>
                  <div className="input-field">
                    <input 
                      type="password" 
                      placeholder="CVV (3 digits)" 
                      value={cardCvv}
                      onChange={e => setCardCvv(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'upi' && (
              <div className="payment-box">
                <div className="input-group">
                  <div className="input-field">
                    <input 
                      type="text" 
                      placeholder="Enter VPA / UPI ID (e.g. name@upi)" 
                      value={upiId}
                      onChange={e => setUpiId(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'cod' && (
              <div className="payment-box" style={{ background: '#f8fafc', padding: '16px' }}>
                <p>Pay cash upon delivery at your doorstep.</p>
              </div>
            )}
          </section>

          {errorMsg && (
            <div className="auth-error" style={{ marginBottom: '16px' }}>
              ⚠️ {errorMsg}
            </div>
          )}

          <button type="submit" className="pay-now-btn" disabled={loading}>
            {loading ? 'Processing Backend Payment...' : `Complete Order ($${subtotal.toFixed(2)})`}
          </button>
        </form>
      </div>

      {/* Right Column (Order Summary) */}
      <aside className="checkout-sidebar">
        <div className="checkout-sidebar-inner">
          <h3>Order Items</h3>
          <div className="order-items">
            {cart.map(item => (
              <div className="order-item" key={item.id}>
                <div className="order-item-img-wrap">
                  <div className="order-item-badge">{item.qty}</div>
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="order-item-info">
                  <h4>{item.name}</h4>
                  <p>${item.price} each</p>
                </div>
                <div className="order-item-price">
                  ${(item.price * item.qty).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div className="totals-section" style={{ marginTop: '20px' }}>
            <div className="total-row final-total">
              <span>Total Payable</span>
              <span>USD ${subtotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Payment Receipt Modal */}
      {receipt && (
        <div className="modal-overlay">
          <div className="modal-card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', margin: '10px 0' }}>🎉</div>
            <h2 style={{ color: '#2d5a40', margin: '0 0 10px' }}>Payment & Order Successful!</h2>
            <p style={{ color: '#64748b' }}>Thank you for ordering with Bokifa.</p>

            <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', textAlign: 'left', margin: '20px 0' }}>
              <p><strong>Order Ref:</strong> {receipt.orderNumber}</p>
              <p><strong>Transaction ID:</strong> {receipt.transactionId}</p>
              <p><strong>Amount Paid:</strong> ${receipt.amount.toFixed(2)}</p>
              <p><strong>Confirmation Sent to:</strong> {receipt.email}</p>
            </div>

            <button
              onClick={() => {
                setReceipt(null);
                navigate('/');
                window.location.reload();
              }}
              className="pay-now-btn"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
