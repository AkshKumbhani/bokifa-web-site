import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');

  return (
    <footer className="ft">

      {/* ===== NEWSLETTER BAR ===== */}
      <div className="ft-newsletter">
        <div className="ft-wrap ft-newsletter-inner">
          <div className="ft-nl-left">
            <h2 className="ft-nl-heading">Stay in the know</h2>
          </div>

          <div className="ft-nl-mid">
            <p className="ft-nl-desc">
              Subscribe to our newsletter and stay updated on latest offers, discounts and events near you.
            </p>
            <form className="ft-nl-form" onSubmit={e => e.preventDefault()}>
              <div className="ft-nl-input-wrap">
                <input
                  type="email"
                  placeholder="Email id"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="ft-nl-input"
                />
                <button type="submit" className="ft-nl-btn">Subscribe <span className="ft-nl-arrow">›</span></button>
              </div>
            </form>
          </div>

          <div className="ft-nl-right">
            <div className="ft-socials">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="ft-social ft-fb" aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="ft-social ft-x" aria-label="Twitter/X">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="ft-social ft-ig" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ===== MAIN FOOTER ===== */}
      <div className="ft-main">
        <div className="ft-wrap ft-main-grid">

          {/* Brand */}
          <div className="ft-col ft-brand-col">
            <Link to="/" className="ft-logo-link">
              <img
                src="https://ap-bokifa.myshopify.com/cdn/shop/files/logo.png?v=1729482566"
                alt="Bokifa"
                className="ft-logo-img"
              />
            </Link>
            <p className="ft-brand-desc">
              Bokifa draws book lovers of all ages into a community, engage with booklovers and meet their favourite literary personalities.
            </p>
            <p className="ft-phone">+(84) - 1800 - 4635</p>
            <p className="ft-email">contact@example.com</p>
          </div>

          {/* Category */}
          <div className="ft-col">
            <h5 className="ft-col-title">Category</h5>
            <ul className="ft-links">
              <li><Link to="/shop">Action Books</Link></li>
              <li><Link to="/shop">Comedy</Link></li>
              <li><Link to="/shop">Drama</Link></li>
              <li><Link to="/shop">Horror</Link></li>
              <li><Link to="/shop">Kids Books</Link></li>
              <li><Link to="/shop">Top 50 Books</Link></li>
            </ul>
          </div>

          {/* Useful Links */}
          <div className="ft-col">
            <h5 className="ft-col-title">Useful links</h5>
            <ul className="ft-links">
              <li><Link to="/">Secure Shopping</Link></li>
              <li><Link to="/">Privacy Policy</Link></li>
              <li><Link to="/">Terms of Use</Link></li>
              <li><Link to="/">Shipping Policy</Link></li>
              <li><Link to="/">Returns Policy</Link></li>
              <li><Link to="/">Payment Option</Link></li>
            </ul>
          </div>

          {/* Explore */}
          <div className="ft-col">
            <h5 className="ft-col-title">Explore</h5>
            <ul className="ft-links">
              <li><Link to="/">About us</Link></li>
              <li><Link to="/">Store Locator</Link></li>
              <li><Link to="/">Kids Club</Link></li>
              <li><Link to="/">Blogs</Link></li>
            </ul>
          </div>

          {/* Get in touch */}
          <div className="ft-col">
            <h5 className="ft-col-title">Get in touch</h5>
            <ul className="ft-links">
              <li><Link to="/">Careers</Link></li>
              <li><Link to="/">Become a Franchisee</Link></li>
              <li><Link to="/">Contact Us</Link></li>
            </ul>
          </div>

        </div>
      </div>

      {/* ===== BOTTOM BAR ===== */}
      <div className="ft-bottom">
        <div className="ft-wrap ft-bottom-inner">
          <p className="ft-copy">Copyright © 2025 <Link to="/" className="ft-copy-link">Bokifa</Link>. All rights reserved</p>
          <img
            src="https://ap-bokifa.myshopify.com/cdn/shop/files/pay.png?v=1729758744&width=1000"
            alt="Payment methods"
            className="ft-pay-img"
          />
        </div>
      </div>

    </footer>
  );
}
