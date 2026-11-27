import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { api } from '../services/api';
import { products as fallbackProducts } from '../data/products';
import './Home.css';

// ===== HERO SLIDES with REAL Bokifa CDN images =====
const HERO_SLIDES = [
  {
    tag: 'A brand new series.',
    title: 'THE WORLD OF YOUNG ADULT BOOKS',
    subtitle: 'Save up to 15% on new releases.',
    image: 'https://ap-bokifa.myshopify.com/cdn/shop/files/bo_h1_slide.jpg?v=1728533089&width=3000',
    link: '/shop',
    btnText: 'Discover Now',
  },
  {
    tag: 'Fiction addiction.',
    title: 'YOUR ULTIMATE PAGE-TO-SCREEN READING LIST',
    subtitle: 'Save over $24 with the Booker prize shortlist collection.',
    image: 'https://ap-bokifa.myshopify.com/cdn/shop/files/ap_bo_slide_2.jpg?v=1729482289&width=3000',
    link: '/shop?cat=fiction',
    btnText: 'Discover Now',
  },
];

// ===== STATS MARQUEE =====
const STATS = [
  { label: 'total books', value: '15,254' },
  { label: 'authors', value: '1,258' },
  { label: 'books sold', value: '20,898' },
  { label: 'happy customer', value: '97%' },
];

const TOP_CATEGORIES = [
  { name: 'Fantasy', img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/ap_bo_typecollection_8.png?v=1729585074&width=80' },
  { name: 'Horror', img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/ap_bo_typecollection_7.png?v=1729585074&width=80' },
  { name: 'Family', img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/ap_bo_typecollection_6.png?v=1729585073&width=80' },
  { name: 'Fiction', img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/ap_bo_typecollection_5.png?v=1729585073&width=80' },
  { name: 'Romance', img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/ap_bo_typecollection_4.png?v=1729585074&width=80' },
  { name: 'Kids', img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/ap_bo_typecollection_3.png?v=1729585074&width=80' },
  { name: 'History', img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/ap_bo_typecollection_2.png?v=1729585074&width=80' },
  { name: 'Biography', img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/ap_bo_typecollection_1.png?v=1729585073&width=80' },
];

const FEATURED_AUTHORS = [
  { name: 'Johan Sanford',    img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/Rectangle_290.png?v=1729737036&width=120' },
  { name: 'Joe Knight',      img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/Rectangle_291.png?v=1729737036&width=120' },
  { name: 'Summer Chandler', img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/Rectangle_292.png?v=1729737036&width=120' },
  { name: 'Dennis Daniels',  img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/Rectangle_293.png?v=1729737036&width=120' },
  { name: 'Aubrie Butler',   img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/Rectangle_282.png?v=1729737036&width=120' },
  { name: 'Matias Casey',    img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/Rectangle_302.png?v=1729737036&width=120' },
  { name: 'Melany Rodriguez',img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/Rectangle_302.png?v=1729737036&width=120' },
  { name: 'Camelia Doe',     img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/Rectangle_288.png?v=1729737036&width=120' },
];

const REVIEWS = [
  { name: 'Joanne H.',  date: 'Dec 1, 2024', rating: 5, title: 'This is my favorite bookshop',  body: 'Love that you give books to those in need. Great service and can find great value here especially as I prefer hardcover books to add to my collection.' },
  { name: 'Viorel M.', date: 'Dec 1, 2024', rating: 5, title: 'Quick and easy',                  body: "Costs are low, there's always promotions or discounts, the website is easy to navigate, and knowing that the impact of purchasing makes me feel like I'm doing something good." },
  { name: 'Ciaren R.', date: 'Dec 1, 2024', rating: 5, title: 'Excellent service',               body: 'The books were wrapped securely and arrived in pristine condition. I sent an email after to books arrived to ask about the author, and I received a prompt reply.' },
];

const FEATURES = [
  { icon: 'https://ap-bokifa.myshopify.com/cdn/shop/files/box_1.png?v=1729743412&width=36',      title: 'FAST DELIVERY',       desc: 'Free standard delivery' },
  { icon: 'https://ap-bokifa.myshopify.com/cdn/shop/files/gift-box_1.png?v=1729743427&width=36', title: 'BEST PRICES & OFFERS', desc: 'Multiple gift options available' },
  { icon: 'https://ap-bokifa.myshopify.com/cdn/shop/files/fire_1.png?v=1729743427&width=36',     title: 'GREAT DAILY DEAL',    desc: 'Orders $50 or more' },
  { icon: 'https://ap-bokifa.myshopify.com/cdn/shop/files/book6_1.png?v=1729743426&width=36',    title: 'CLICK & COLLECT',     desc: 'Check your local stores now' },
];

const NEWS_BLOGS = [
  { img: 'https://ap-bokifa.myshopify.com/cdn/shop/articles/blog_i_7.jpg?v=1729755134&width=533', date: 'OCT 24, 2024', title: 'Behind the Scenes with Author Victoria Aveyard' },
  { img: 'https://ap-bokifa.myshopify.com/cdn/shop/articles/blog_i_8.jpg?v=1729755150&width=533', date: 'OCT 24, 2024', title: '5 Attractive Bookstore WordPress Themes' },
  { img: 'https://ap-bokifa.myshopify.com/cdn/shop/articles/blog_i_4_0d786b92-cfae-487f-b2c0-5d6e4ef47c7c.jpg?v=1729755082&width=533', date: 'OCT 24, 2024', title: 'Top 10 Books to Make It a Great Yeargh' },
];

export default function Home({ onAddToCart, onQuickView, wishlist, onToggleWishlist }) {
  const [slide, setSlide] = useState(0);
  const [authorSlide, setAuthorSlide] = useState(0);
  const [productList, setProductList] = useState([]);
  const authorsPerPage = 7;
  const maxAuthorSlide = Math.max(0, FEATURED_AUTHORS.length - authorsPerPage);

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

  const weekHighlights = productList.slice(0, 6);
  const bestsellers = productList.filter(p => p.isBestseller || parseFloat(p.rating) >= 4.8);
  const halfPriceBooks = productList.slice(0, 6);
  const picksFeatured = productList[0] || fallbackProducts[0];
  const picksMini = productList.slice(1, 5);

  // Auto-slide every 2 minutes (120,000 ms)
  useEffect(() => {
    const t = setInterval(() => {
      setSlide(s => (s + 1) % HERO_SLIDES.length);
    }, 120000);
    return () => clearInterval(t);
  }, []);

  const goTo = (i) => setSlide(i);
  const prev = () => setSlide(s => (s - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const next = () => setSlide(s => (s + 1) % HERO_SLIDES.length);

  return (
    <main className="bk-home">

      {/* ===== HERO SLIDER ===== */}
      <section className="bk-hero">
        <div className="bk-hero-slides-wrapper">
          {HERO_SLIDES.map((s, i) => (
            <div
              key={i}
              className={`bk-hero-slide ${i === slide ? 'active' : i === (slide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length ? 'prev' : ''}`}
            >
              <div
                className="bk-hero-bg"
                style={{ backgroundImage: `url(${s.image})` }}
              />
              <div className="bk-hero-content-wrap">
                <p className="bk-hero-tag">{s.tag}</p>
                <h1 className="bk-hero-title">{s.title}</h1>
                <p className="bk-hero-sub">{s.subtitle}</p>
                <Link to={s.link} className="bk-discover-btn">
                  {s.btnText} <span className="bk-btn-arrow">›</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Arrow buttons */}
        <button className="bk-hero-arrow bk-hero-arrow-left" onClick={prev} aria-label="Previous slide">‹</button>
        <button className="bk-hero-arrow bk-hero-arrow-right" onClick={next} aria-label="Next slide">›</button>

        {/* Dots */}
        <div className="bk-hero-dots">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              className={`bk-dot ${i === slide ? 'active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ===== STATS MARQUEE ===== */}
      <div className="bk-marquee">
        <div className="bk-marquee-track">
          {[...STATS, ...STATS, ...STATS, ...STATS].map((s, i) => (
            <span key={i} className="bk-marquee-item">
              <strong className="bk-stat-val">{s.value}</strong>
              <span className="bk-stat-label"> {s.label}</span>
              <span className="bk-star"> ❋ </span>
            </span>
          ))}
        </div>
      </div>

      {/* ===== THIS WEEK'S HIGHLIGHTS ===== */}
      <section className="bk-section">
        <div className="bk-container">
          <div className="bk-section-head">
            <h2 className="bk-section-title">This week's highlights</h2>
            <Link to="/shop" className="bk-browse-all">Browse All ›</Link>
          </div>
          <div className="bk-grid-6">
            {weekHighlights.map(p => (
              <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onQuickView={onQuickView} wishlist={wishlist} onToggleWishlist={onToggleWishlist} />
            ))}
          </div>
        </div>
      </section>


      {/* ===== TOP CATEGORIES ===== */}
      <section className="bk-section bk-cat-section">
        <div className="bk-container">
          <div className="bk-section-head">
            <h2 className="bk-section-title">Top categories</h2>
            <Link to="/shop" className="bk-browse-all-btn">Browse All <span className="bk-btn-arrow">›</span></Link>
          </div>
          <div className="bk-cat-grid-8">
            {TOP_CATEGORIES.map((cat, i) => (
              <Link
                key={i}
                to={`/shop?cat=${encodeURIComponent(cat.name.toLowerCase())}`}
                className="bk-cat-card-icon"
              >
                <div className="bk-cat-icon-wrap">
                  <img src={cat.img} alt={cat.name} loading="lazy" />
                </div>
                <span className="bk-cat-icon-name">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CURRENT BESTSELLING BOOKS ===== */}
      <section className="bk-section">
        <div className="bk-container">
          <div className="bk-section-head">
            <h2 className="bk-section-title">Current bestselling books</h2>
            <Link to="/shop?cat=bestseller" className="bk-browse-all-btn">Browse All <span className="bk-btn-arrow">›</span></Link>
          </div>
          <div className="bk-grid-6">
            {bestsellers.map(p => (
              <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onQuickView={onQuickView} wishlist={wishlist} onToggleWishlist={onToggleWishlist} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURE THRILLER BANNER ===== */}
      <section className="bk-section bk-banner-section">
        <div className="bk-container">
          <div
            className="bk-feature-banner"
            style={{ backgroundImage: `url(https://ap-bokifa.myshopify.com/cdn/shop/files/bo_banner.jpg?v=1729586314&width=1530)` }}
          >
            <div className="bk-banner-content">
              <p className="bk-banner-tag">Best Collection.</p>
              <h2 className="bk-banner-title">TOP FAVOURITE THRILLER STORIES</h2>
              <p className="bk-banner-sub">Find our take on the best books of all time.</p>
              <Link to="/shop?cat=fiction" className="bk-discover-btn">
                Discover Now <span className="bk-btn-arrow">›</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== HALF PRICE BOOKS ===== */}
      <section className="bk-section bk-bg-light">
        <div className="bk-container">
          <div className="bk-section-head">
            <h2 className="bk-section-title">Half price books</h2>
            <Link to="/shop?cat=sale" className="bk-browse-all-btn">Browse All <span className="bk-btn-arrow">›</span></Link>
          </div>
          <div className="bk-grid-6">
            {halfPriceBooks.map(p => (
              <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onQuickView={onQuickView} wishlist={wishlist} onToggleWishlist={onToggleWishlist} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== 3-COLUMN PROMO CARDS ===== */}
      <section className="bk-section bk-tri-promo-section">
        <div className="bk-container">
          <div className="bk-tri-promo-grid">
            <div className="bk-tri-card" style={{ backgroundImage: `url(https://ap-bokifa.myshopify.com/cdn/shop/files/1.jpg?v=1729587818&width=490)` }}>
              <div className="bk-tri-card-content">
                <p className="bk-tri-tag bk-tag-cyan">Game. Anime. Life</p>
                <h3 className="bk-tri-title">COLLECT<br />SHOP</h3>
                <Link to="/shop?cat=fiction" className="bk-tri-btn">
                  Shop Now <span className="bk-btn-arrow">›</span>
                </Link>
              </div>
            </div>

            <div className="bk-tri-card" style={{ backgroundImage: `url(https://ap-bokifa.myshopify.com/cdn/shop/files/2.jpg?v=1729587818&width=490)` }}>
              <div className="bk-tri-card-content">
                <p className="bk-tri-tag bk-tag-gold">New this week.</p>
                <h3 className="bk-tri-title">THE TRUTH<br />LIES HERE</h3>
                <Link to="/shop?cat=new" className="bk-tri-btn">
                  Shop Now <span className="bk-btn-arrow">›</span>
                </Link>
              </div>
            </div>

            <div className="bk-tri-card" style={{ backgroundImage: `url(https://ap-bokifa.myshopify.com/cdn/shop/files/3.jpg?v=1729587817&width=490)` }}>
              <div className="bk-tri-card-content">
                <p className="bk-tri-tag bk-tag-green">Fiction bestsellers.</p>
                <h3 className="bk-tri-title">WOMAN IN<br />THE WATER</h3>
                <Link to="/shop?cat=fiction" className="bk-tri-btn">
                  Shop Now <span className="bk-btn-arrow">›</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PICKS FOR YOU ===== */}
      <section className="bk-section bk-picks-section">
        <div className="bk-container">
          <div className="bk-section-head">
            <h2 className="bk-section-title">Picks for you</h2>
            <Link to="/shop" className="bk-browse-all-btn">Browse All <span className="bk-btn-arrow">›</span></Link>
          </div>

          <div className="bk-picks-layout">
            {/* Featured Left Card */}
            <div className="bk-picks-featured-card">
              <div className="bk-picks-img-wrap">
                <img src={picksFeatured?.image} alt={picksFeatured?.name} />
                <span className="badge-circle">-15%</span>
                <div className="bk-picks-action-stack">
                  <button className="wishlist-icon-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                  </button>
                  <button className="wishlist-icon-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                    </svg>
                  </button>
                  <button className="wishlist-icon-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2">
                      <polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
                    </svg>
                  </button>
                </div>
              </div>

              <div className="bk-picks-featured-info">
                <div className="product-stars-row">
                  <div className="stars">
                    {[1, 2, 3, 4, 5].map(s => <span key={s} className="star">★</span>)}
                  </div>
                  <span className="rating-count">(0)</span>
                </div>

                <h3 className="bk-picks-title">{picksFeatured?.name}</h3>
                <p className="product-vendor">{picksFeatured?.vendor}</p>

                <p className="bk-picks-desc">{picksFeatured?.description}</p>

                <div className="bk-picks-price-row">
                  <span className="product-price">${parseFloat(picksFeatured?.price || 0).toFixed(2)}</span>
                </div>

                <button className="bk-picks-add-btn" onClick={() => picksFeatured && onAddToCart(picksFeatured)}>
                  + Add To Cart
                </button>
              </div>
            </div>

            {/* Right 2x2 Grid of Mini Cards */}
            <div className="bk-picks-mini-grid">
              {picksMini.map(item => (
                <div key={item.id} className="bk-picks-mini-card">
                  <div className="bk-picks-mini-img">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="bk-picks-mini-info">
                    <div className="product-stars-row">
                      <div className="stars">
                        {[1, 2, 3, 4, 5].map(s => <span key={s} className="star">★</span>)}
                      </div>
                      <span className="rating-count">(0)</span>
                    </div>

                    <h4 className="bk-picks-mini-title">{item.name}</h4>
                    <p className="product-vendor">{item.vendor}</p>
                    <span className="product-price">${parseFloat(item.price || 0).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED AUTHORS ===== */}
      <section className="bk-section bk-authors-section">
        <div className="bk-container">
          <h2 className="bk-section-title bk-centered-title">Featured authors</h2>
          <div className="bk-authors-slider-wrap">
            <button
              className="bk-authors-arrow bk-authors-prev"
              onClick={() => setAuthorSlide(s => Math.max(0, s - 1))}
              disabled={authorSlide === 0}
            >‹</button>

            <div className="bk-authors-track-outer">
              <div
                className="bk-authors-track"
                style={{ transform: `translateX(-${authorSlide * (130 + 20)}px)` }}
              >
                {FEATURED_AUTHORS.map((a, i) => (
                  <div key={i} className="bk-author-item">
                    <div className="bk-author-avatar">
                      <img src={a.img} alt={a.name} />
                    </div>
                    <p className="bk-author-name">{a.name}</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              className="bk-authors-arrow bk-authors-next"
              onClick={() => setAuthorSlide(s => Math.min(maxAuthorSlide, s + 1))}
              disabled={authorSlide >= maxAuthorSlide}
            >›</button>
          </div>
        </div>
      </section>

      {/* ===== WHAT CLIENT SAYS ===== */}
      <section className="bk-section bk-reviews-section">
        <div className="bk-container">
          <div className="bk-reviews-header">
            <h2 className="bk-section-title">What client says</h2>
            <div className="bk-reviews-badge">
              <span className="bk-badge-score">4.8<span className="bk-badge-den">/5</span></span>
              <div className="bk-badge-stars">★★★★★</div>
              <p className="bk-badge-count">12,598 Verified Reviews</p>
            </div>
          </div>

          <div className="bk-reviews-grid">
            {REVIEWS.map((r, i) => (
              <div key={i} className="bk-review-card">
                <div className="bk-review-top">
                  <div className="bk-review-meta">
                    <span className="bk-review-name">{r.name}</span>
                    <div className="bk-review-stars">
                      {[1,2,3,4,5].map(s => <span key={s} className="bk-rev-star">★</span>)}
                      <span className="bk-review-date">{r.date}</span>
                    </div>
                  </div>
                </div>
                <hr className="bk-review-divider" />
                <h4 className="bk-review-title">{r.title}</h4>
                <p className="bk-review-body">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NEWS & EVENTS ===== */}
      <section className="bk-section bk-news-section">
        <div className="bk-container">
          <div className="bk-section-head">
            <h2 className="bk-section-title bk-news-title">News &amp; events</h2>
            <Link to="/blogs/news" className="bk-browse-all-btn">Browse All <span className="bk-btn-arrow">›</span></Link>
          </div>

          <div className="bk-news-grid">
            {NEWS_BLOGS.map((b, i) => (
              <div key={i} className="bk-news-card">
                <div className="bk-news-img-wrap">
                  <img src={b.img} alt={b.title} />
                  <div className="bk-news-tag-bar">
                    <span className="bk-news-cat">IN TIPS &amp; TRICKS</span>
                    <span className="bk-news-sep"> / </span>
                    <span className="bk-news-date">{b.date}</span>
                    <span className="bk-news-sep"> / </span>
                    <span className="bk-news-author">BY HA EI</span>
                  </div>
                </div>
                <h3 className="bk-news-card-title">{b.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

    
    </main>
  );
}
