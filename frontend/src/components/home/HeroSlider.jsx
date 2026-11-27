import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './HeroSlider.css';

const HERO_SLIDES = [
  {
    tag: 'A brand new series.',
    title: 'THE WORLD OF YOUNG ADULT BOOKS',
    subtitle: 'Save up to 15% on new releases.',
    image: 'https://ap-bokifa.myshopify.com/cdn/shop/files/bo_h1_slide.jpg?v=1728533089&width=3000',
    link: '/shop',
  },
  {
    tag: 'Fiction addiction.',
    title: 'YOUR ULTIMATE PAGE-TO-SCREEN READING LIST',
    subtitle: 'Save over $24 with the Booker prize shortlist collection.',
    image: 'https://ap-bokifa.myshopify.com/cdn/shop/files/ap_bo_slide_2.jpg?v=1729482289&width=3000',
    link: '/shop?cat=fiction',
  },
];

export default function HeroSlider() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % HERO_SLIDES.length), 120000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="bk-hero">
      <div className="bk-hero-slides-wrap">
        {HERO_SLIDES.map((s, i) => (
          <div key={i} className={`bk-hero-slide ${i === slide ? 'active' : ''}`}>
            <div className="bk-hero-bg" style={{ backgroundImage: `url(${s.image})` }} />
            <div className="bk-hero-content-wrap">
              <p className="bk-hero-tag">{s.tag}</p>
              <h1 className="bk-hero-title">{s.title}</h1>
              <p className="bk-hero-sub">{s.subtitle}</p>
              <Link to={s.link} className="bk-discover-btn">
                Discover Now <span className="bk-btn-arrow">›</span>
              </Link>
            </div>
          </div>
        ))}
      </div>

      <button className="bk-hero-arrow bk-hero-arrow--left" onClick={() => setSlide(s => (s - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}>‹</button>
      <button className="bk-hero-arrow bk-hero-arrow--right" onClick={() => setSlide(s => (s + 1) % HERO_SLIDES.length)}>›</button>

      <div className="bk-hero-dots">
        {HERO_SLIDES.map((_, i) => (
          <button key={i} className={`bk-dot ${i === slide ? 'active' : ''}`} onClick={() => setSlide(i)} />
        ))}
      </div>
    </section>
  );
}
