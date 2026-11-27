import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import './Navbar.css';

const ANNOUNCEMENTS = [
  'All books at least 50% off list prices every day',
  'Free shipping on orders over $100 · Use code BOKIFA10',
  'New arrivals every week — Shop the latest releases!',
];

export default function Navbar({ cartCount = 0, wishlistCount = 0, onCartClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [annIdx, setAnnIdx] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  useEffect(() => {
    const t = setInterval(() => setAnnIdx(i => (i + 1) % ANNOUNCEMENTS.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      {/* ===== ANNOUNCEMENT BAR ===== */}
      <div className="ann-bar">
        <button className="ann-arrow" onClick={() => setAnnIdx(i => (i - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)}>‹</button>
        <div className="ann-track">
          {ANNOUNCEMENTS.map((msg, i) => (
            <span key={i} className={`ann-msg ${i === annIdx ? 'active' : ''}`}>{msg}</span>
          ))}
        </div>
        <button className="ann-arrow" onClick={() => setAnnIdx(i => (i + 1) % ANNOUNCEMENTS.length)}>›</button>
      </div>

      {/* ===== MAIN HEADER ===== */}
      <header className={`bk-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="bk-header-inner">

          {/* LEFT: NAVIGATION LINKS */}
          <nav className="bk-hdr-nav">
            <div className="bk-nav-links">
              {/* HOME — MEGA CARDS */}
              <div className="bk-nav-drop">
                <NavLink to="/" className={({ isActive }) => `bk-nav-link ${isActive ? 'active' : ''}`} end>
                  Home <svg className="nav-arr" width="10" height="7" viewBox="0 0 10 7"><path d="M1 1l4 4 4-4" stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round"/></svg>
                </NavLink>
                <div className="bk-drop-home-mega">
                  {[
                    { label: 'Home One',   img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/ap_bo_megahome_1.png?v=1729483836&width=3000' },
                    { label: 'Home Two',   img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/ap_bo_megahome_2.png?v=1729483836&width=3000' },
                    { label: 'Home Three', img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/ap_bo_megahome_3.png?v=1729483835&width=3000' },
                    { label: 'Home Four',  img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/ap_bo_megahome_4.png?v=1729483836&width=3000' },
                    { label: 'Home Five',  img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/ap_bo_megahome_5.png?v=1729483836&width=3000' },
                  ].map((h, i) => (
                    <Link key={i} to="/" className="bk-home-card">
                      <div className="bk-home-card-img">
                        <img src={h.img} alt={h.label} />
                      </div>
                      <span className="bk-home-card-label">{h.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* SHOP — MEGA MENU */}
              <div className="bk-nav-drop">
                <NavLink to="/shop" className={({ isActive }) => `bk-nav-link ${isActive ? 'active' : ''}`}>
                  Shop <svg className="nav-arr" width="10" height="7" viewBox="0 0 10 7"><path d="M1 1l4 4 4-4" stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round"/></svg>
                </NavLink>
                <div className="bk-drop-mega">
                  <div className="bk-mega-col">
                    <p className="bk-mega-heading">SHOP LAYOUTS</p>
                    <Link to="/shop/left-sidebar" className="bk-drop-item">Left Sidebar</Link>
                    <Link to="/shop/collection-top" className="bk-drop-item">Collection Top</Link>
                    <Link to="/shop/list-collection" className="bk-drop-item">List Collection</Link>
                    <Link to="/shop/coupon" className="bk-drop-item">Coupon</Link>
                  </div>
                  <div className="bk-mega-col">
                    <p className="bk-mega-heading">PRODUCT LAYOUTS</p>
                    <Link to="/shop/classic" className="bk-drop-item">Classic</Link>
                    <Link to="/shop/scroll-fixed" className="bk-drop-item">Scroll Fixed</Link>
                    <Link to="/shop/left-thumbnail" className="bk-drop-item">Left Thumbnail</Link>
                    <Link to="/shop/right-thumbnail" className="bk-drop-item">Right Thumbnail</Link>
                    <Link to="/shop/without-thumbnail" className="bk-drop-item">Without Thumbnail</Link>
                  </div>
                  <div className="bk-mega-col">
                    <p className="bk-mega-heading">PRODUCT TYPES</p>
                    <Link to="/shop/with-video" className="bk-drop-item">With Video</Link>
                    <Link to="/shop/upsell" className="bk-drop-item bk-drop-item--green">Upsell</Link>
                    <Link to="/shop/crosssell" className="bk-drop-item bk-drop-item--green">Crosssell</Link>
                    <Link to="/shop/soldout" className="bk-drop-item bk-drop-item--green">Soldout - In Coming</Link>
                    <Link to="/shop/countdown" className="bk-drop-item bk-drop-item--green">Product Countdown</Link>
                  </div>
                  <div className="bk-mega-promo">
                    <div className="bk-mega-promo-book">
                      <img
                        src="https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_25.jpg?v=1728615733&width=520"
                        alt="The Rambling"
                      />
                    </div>
                    <div className="bk-mega-promo-text">
                      <p className="bk-promo-tag">Five day sale!</p>
                      <h3 className="bk-promo-heading">Save 50%</h3>
                      <p className="bk-promo-sub">Use code <strong>BIGSALE50</strong> at checkout</p>
                      <Link to="/shop?cat=sale" className="bk-mega-shop-btn">Shop Now</Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* BLOGS */}
              <div className="bk-nav-drop">
                <NavLink to="/blogs/news" className={({ isActive }) => `bk-nav-link ${isActive ? 'active' : ''}`}>
                  Blogs <svg className="nav-arr" width="10" height="7" viewBox="0 0 10 7"><path d="M1 1l4 4 4-4" stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round"/></svg>
                </NavLink>
                <div className="bk-drop-menu">
                  <Link to="/blogs/news" className="bk-drop-item">News / Blog</Link>
                  <Link to="/blogs/news" className="bk-drop-item">Blog - Grid</Link>
                  <Link to="/blogs/news" className="bk-drop-item">Single Post</Link>
                </div>
              </div>

              {/* PAGES */}
              <div className="bk-nav-drop">
                <NavLink to="/about" className={({ isActive }) => `bk-nav-link ${isActive ? 'active' : ''}`}>
                  Pages <svg className="nav-arr" width="10" height="7" viewBox="0 0 10 7"><path d="M1 1l4 4 4-4" stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round"/></svg>
                </NavLink>
                <div className="bk-drop-menu">
                  <Link to="/about" className="bk-drop-item">About Us</Link>
                  <Link to="/contact" className="bk-drop-item">Contact Us</Link>
                  <Link to="/team" className="bk-drop-item">Our Team</Link>
                  <Link to="/faq" className="bk-drop-item">Faqs</Link>
                  <Link to="/lookbook" className="bk-drop-item">Lookbook</Link>
                  <Link to="/404" className="bk-drop-item">404 Error</Link>
                </div>
              </div>

              {/* CONTACT */}
              <NavLink to="/contact" className={({ isActive }) => `bk-nav-link ${isActive ? 'active' : ''}`}>
                Contact
              </NavLink>
            </div>
          </nav>

          {/* CENTER: LOGO */}
          <Link to="/" className="bk-logo">
            <img
              src="https://ap-bokifa.myshopify.com/cdn/shop/files/logo.png?v=1729482566"
              alt="Bokifa"
              className="bk-logo-img"
            />
          </Link>

          {/* RIGHT ACTIONS */}
          <div className="bk-actions">

            {/* Currency Selector */}
            <div className="bk-hdr-dropdown">
              <button className="bk-selector">
                USD $ <svg width="10" height="7" viewBox="0 0 10 7"><path d="M1 1l4 4 4-4" stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </button>
              <div className="bk-hdr-dropdown-menu bk-hdr-dropdown-menu--left">
                {['AUD $','EUR €','CAD $','CZK Kč','DKK kr.','GBP £','JPY ¥','USD $'].map(c => (
                  <span key={c} className="bk-hdr-dropdown-item">{c}</span>
                ))}
              </div>
            </div>

            <span className="bk-sep">|</span>

            {/* Language Selector */}
            <div className="bk-hdr-dropdown">
              <button className="bk-selector">
                ENGLISH <svg width="10" height="7" viewBox="0 0 10 7"><path d="M1 1l4 4 4-4" stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </button>
              <div className="bk-hdr-dropdown-menu bk-hdr-dropdown-menu--left">
                {['English','Français','Deutsch','Italiano','日本語'].map(l => (
                  <span key={l} className="bk-hdr-dropdown-item">{l}</span>
                ))}
              </div>
            </div>

            {/* Account */}
            <div className="bk-hdr-dropdown">
              <Link to="/account" className="bk-icon-btn" aria-label="Account">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
              </Link>
              <div className="bk-hdr-dropdown-menu bk-hdr-dropdown-menu--right">
                <Link to="/login" className="bk-hdr-dropdown-item">Login</Link>
                <Link to="/signup" className="bk-hdr-dropdown-item">Sign Up</Link>
                <Link to="/admin/dashboard" className="bk-hdr-dropdown-item" style={{ color: '#2563eb', fontWeight: 'bold' }}>⚡ Admin Panel</Link>
                <Link to="/checkout" className="bk-hdr-dropdown-item">Check out</Link>
                <Link to="/wishlist" className="bk-hdr-dropdown-item">Wishlist ({wishlistCount})</Link>
                <Link to="/compare" className="bk-hdr-dropdown-item">Compare (0)</Link>
              </div>
            </div>

            {/* Search Icon Button */}
            <button
              className="bk-icon-btn"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </button>

            {/* Wishlist */}
            <Link to="/wishlist" className="bk-icon-btn" style={{position:'relative'}} aria-label="Wishlist">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              <span className="bk-badge">{wishlistCount}</span>
            </Link>

            {/* Cart */}
            <button
              className="bk-icon-btn"
              style={{position:'relative', background: 'none', border: 'none', cursor: 'pointer', padding: 0}}
              onClick={(e) => {
                e.preventDefault();
                if (onCartClick) onCartClick();
              }}
              aria-label="Open cart"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              <span className="bk-badge">{cartCount || 6}</span>
            </button>

            {/* Burger (mobile) */}
            <button className={`bk-burger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
              <span/><span/><span/>
            </button>
          </div>
        </div>

        {/* SEARCH OVERLAY BAR */}
        {searchOpen && (
          <div className="bk-header-search-bar">
            <div className="bk-search-inner">
              <input
                type="text"
                placeholder="Search our store..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                autoFocus
              />
              <button className="bk-search-close" onClick={() => setSearchOpen(false)}>✕</button>
            </div>
          </div>
        )}
      </header>

      {/* ===== MOBILE DRAWER ===== */}
      <div className={`bk-overlay ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)} />
      <aside className={`bk-drawer ${menuOpen ? 'open' : ''}`}>
        <div className="bk-drawer-header">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            <img src="https://ap-bokifa.myshopify.com/cdn/shop/files/logo.png?v=1729482566" alt="Bokifa" className="bk-logo-img bk-logo-img--sm" />
          </Link>
          <button onClick={() => setMenuOpen(false)} className="bk-drawer-close">✕</button>
        </div>
        <div className="bk-drawer-search">
          <input
            type="text"
            placeholder="Search our store..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
        <nav className="bk-drawer-nav">
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/shop" onClick={() => setMenuOpen(false)}>Shop</NavLink>
          <NavLink to="/blog" onClick={() => setMenuOpen(false)}>Blogs</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>Pages</NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
        </nav>
        <div className="bk-drawer-footer">
          <button 
            className="bk-cart-btn" 
            onClick={() => {
              setMenuOpen(false);
              if (onCartClick) onCartClick();
            }}
            style={{ width: '100%', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
          >
            View Cart {cartCount > 0 && `(${cartCount})`}
          </button>
          <p className="bk-help">📞 +84 2500 888 33</p>
        </div>
      </aside>
    </>
  );
}

