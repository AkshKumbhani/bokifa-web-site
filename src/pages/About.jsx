import { useState } from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const STORY_SLIDES = [
  {
    year: '1983',
    text: 'Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis ullamco cillom dolor. Voluptate.',
    isText: true,
  },
  {
    year: '1999',
    img: 'https://ap-bokifa.myshopify.com/cdn/shop/articles/blog_i_7.jpg?v=1729755134&width=533',
  },
  {
    year: '2007',
    img: 'https://ap-bokifa.myshopify.com/cdn/shop/articles/blog_i_8.jpg?v=1729755150&width=533',
  },
  {
    year: '2014',
    img: 'https://ap-bokifa.myshopify.com/cdn/shop/articles/blog_i_4_0d786b92-cfae-487f-b2c0-5d6e4ef47c7c.jpg?v=1729755082&width=533',
  },
  {
    year: '2018',
    img: 'https://ap-bokifa.myshopify.com/cdn/shop/articles/blog_i_4.jpg?v=1729755065&width=533',
  },
  {
    year: '2023',
    img: 'https://ap-bokifa.myshopify.com/cdn/shop/articles/blog_i_6.jpg?v=1729755116&width=533',
  },
];

const REVIEWS = [
  {
    name: 'Pam Pruitt',
    stars: 5,
    text: '"This is the best book store! A wide variety. The prices are great, and there is always a sale of some kind going on. You can find just what you are looking for here."',
    store: 'Turning Page Bookshop',
  },
  {
    name: 'Margaret C.',
    stars: 5,
    text: "This has been the only food I've found that she can handle. The bag is huge; it came in a big box and was in tact. It's helped my dog maintain...",
    store: 'Turning Page Bookshop',
  },
  {
    name: 'Chloe H.',
    stars: 5,
    text: "I order regularly and have never had an issue. My cats seem to enjoy it and prefer it over some of the other brands in this price range.",
    store: 'Turning Page Bookshop',
  },
];

const STATS = [
  { icon: 'https://ap-bokifa.myshopify.com/cdn/shop/files/1_2.png?v=1729851560&width=80', value: '15,254', label: 'total books' },
  { icon: 'https://ap-bokifa.myshopify.com/cdn/shop/files/16.png?v=1729851560&width=80', value: '1,258', label: 'authors' },
  { icon: 'https://ap-bokifa.myshopify.com/cdn/shop/files/17.png?v=1729851560&width=80', value: '20,898', label: 'books sold' },
  { icon: 'https://ap-bokifa.myshopify.com/cdn/shop/files/18.png?v=1729851561&width=80', value: '97%', label: 'happy customer' },
];

/* SVG fallback icons for stats (in case images fail to load) */
const STAT_SVGS = [
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="12" height="28" rx="2" stroke="#09331a" strokeWidth="2"/><rect x="22" y="6" width="12" height="28" rx="2" stroke="#09331a" strokeWidth="2"/></svg>,
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="14" r="7" stroke="#09331a" strokeWidth="2"/><circle cx="26" cy="14" r="7" stroke="#09331a" strokeWidth="2"/><path d="M4 36c0-6 5-10 10-10h12c5 0 10 4 10 10" stroke="#09331a" strokeWidth="2" strokeLinecap="round"/></svg>,
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 10h28l-4 16H10L6 10z" stroke="#09331a" strokeWidth="2"/><circle cx="16" cy="32" r="2" fill="#09331a"/><circle cx="26" cy="32" r="2" fill="#09331a"/><path d="M2 6h4l4 18" stroke="#09331a" strokeWidth="2" strokeLinecap="round"/></svg>,
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="14" stroke="#09331a" strokeWidth="2"/><path d="M14 22s2 4 6 4 6-4 6-4" stroke="#09331a" strokeWidth="2" strokeLinecap="round"/><circle cx="15" cy="17" r="2" fill="#09331a"/><circle cx="25" cy="17" r="2" fill="#09331a"/></svg>,
];

const TEAM = [
  { img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/Rectangle_6886.png?v=1729911271&width=350', name: 'Eleanor Vance', role: 'Founder & CEO' },
  { img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/1_3_1.png?v=1729911271&width=350', name: 'Marcus Sterling', role: 'Head of Publishing' },
  { img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/2_1_1.png?v=1729911271&width=350', name: 'Sophia Williams', role: 'Creative Director' },
  { img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/2_2.png?v=1729911271&width=350', name: 'Rachel Moore', role: 'Marketing Lead' },
  { img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/3_1_1.png?v=1729911271&width=350', name: 'Julian Hayes', role: 'Community Manager' },
  { img: 'https://ap-bokifa.myshopify.com/cdn/shop/files/7_1.png?v=1729911271&width=350', name: 'David Okafor', role: 'Customer Experience' },
];

export default function About() {
  const [storyOffset, setStoryOffset] = useState(0);
  const visibleSlides = 4;
  const maxOffset = STORY_SLIDES.length - visibleSlides;

  return (
    <main className="about-page">
      {/* 1. Hero Banner */}
      <div
        className="about-hero-banner"
        style={{ backgroundImage: `url("https://ap-bokifa.myshopify.com/cdn/shop/files/Mask_group_12_1.jpg?v=1729849355&width=2000")` }}
      >
        <div className="about-hero-overlay" />
        <div className="container about-hero-content">
          <h1 className="about-hero-title">About Us</h1>
          <div className="about-breadcrumb">
            <Link to="/">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight:'6px',verticalAlign:'-2px'}}>
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
              Home
            </Link>
            <span className="sep">/</span>
            <span>About Us</span>
          </div>
        </div>
      </div>

      {/* 2. Who We Are */}
      <section className="who-we-are-section">
        <div className="container">
          <div className="who-we-are-badge">
            <span className="star-icon">✳</span>
            <span className="tag-text">who we are</span>
          </div>
          <h2 className="who-we-are-title">
            We are world's largest and most recommended online bookstore offering{' '}
            <span className="green-accent">40+ million</span> selections.
          </h2>
        </div>
      </section>

      {/* 4. Retail & Wholesale */}
      <section className="retail-wholesale-section">
        <div className="rw-full-grid">
          {/* Left: two text columns */}
          <div className="rw-text-block">
            <h2 className="mission-title">Our Mission</h2>
            <p className="mission-text">To foster a love for reading by connecting readers with stories that inspire, educate, and empower. We are dedicated to supporting independent authors and maintaining the cultural heartbeat of our local communities.</p>
            <div className="rw-col">
              <h3 className="rw-title">Retail stores</h3>
              <p className="rw-text">Mauris tempus erat laoreet turpis lobortis, eu tincidunt erat fermentum. Aliquam non tincidunt urna. Integer tincidunt nec nisl vitae ullamcorper. Proin sed ultrices erat.</p>
            </div>
            <div className="rw-col">
              <h3 className="rw-title">Wholesale distribution</h3>
              <p className="rw-text">Praesent varius ultrices massa at faucibus. Aenean dignissim, orci sed faucibus pharetra, dui mi dignissim tortor, sit amet condimentum mi ligula sit amet augue.</p>
            </div>
          </div>
          {/* Right: full-height image */}
          <div className="rw-img-block">
            <img
              src="https://ap-bokifa.myshopify.com/cdn/shop/files/Mask_group_6_1.png?v=1729850527&width=720"
              alt="Bookstore shelves"
              className="rw-side-img"
            />
          </div>
        </div>
      </section>

      {/* 5. Our Story - Scrollable Timeline */}
      <section className="our-story-section">
        <div className="container">
          <h2 className="our-story-title">Our Story</h2>
          <p className="our-story-sub">
            Since 1983, we've raised more than <span className="green-accent">$33 million</span> for independent bookstores.
          </p>
        </div>

        <div className="story-slider-wrap">
          <button
            className="story-arrow story-arrow-left"
            onClick={() => setStoryOffset(o => Math.max(0, o - 1))}
            disabled={storyOffset === 0}
          >‹</button>

          <div className="story-slider-viewport">
            <div
              className="story-slider-track"
              style={{ transform: `translateX(calc(-${storyOffset} * (25% + 8px)))` }}
            >
              {STORY_SLIDES.map((slide, i) => (
                <div key={i} className={`story-slide ${slide.isText ? 'story-slide--green' : ''}`}>
                  {slide.isText ? (
                    <>
                      <div className="story-year">{slide.year}</div>
                      <p className="story-text">{slide.text}</p>
                    </>
                  ) : (
                    <>
                      <img src={slide.img} alt={slide.year} className="story-img" />
                      <div className="story-year story-year-overlay">{slide.year}</div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button
            className="story-arrow story-arrow-right"
            onClick={() => setStoryOffset(o => Math.min(maxOffset, o + 1))}
            disabled={storyOffset >= maxOffset}
          >›</button>
        </div>

        {/* Progress bar */}
        <div className="story-progress-wrap">
          <div className="story-progress-bar">
            <div
              className="story-progress-fill"
              style={{ width: `${((storyOffset + visibleSlides) / STORY_SLIDES.length) * 100}%` }}
            />
          </div>
        </div>
      </section>

      {/* 6. What Client Says */}
      <section className="about-reviews-section">
        <div className="container">
          <h2 className="about-reviews-title">What client says</h2>
          <div className="about-reviews-grid">
            {REVIEWS.map((r, i) => (
              <div key={i} className="about-review-card">
                <div className="about-review-name">{r.name}</div>
                <div className="about-review-stars">
                  {'★'.repeat(r.stars)}
                </div>
                <p className="about-review-text">{r.text}</p>
                <p className="about-review-store">{r.store}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Stats Counter */}
      <section className="about-stats-section">
        <div className="container">
          <div className="about-stats-grid">
            {STATS.map((s, i) => (
              <div key={i} className="about-stat-item">
                <div className="about-stat-icon">
                  {STAT_SVGS[i]}
                </div>
                <div className="about-stat-value">{s.value}</div>
                <div className="about-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
