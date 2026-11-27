import { Link } from 'react-router-dom';
import './PromoBanner.css';

export default function PromoBanner() {
  return (
    <section className="bk-promo">
      <div className="bk-promo-img">
        <img
          src="https://ap-bokifa.myshopify.com/cdn/shop/files/bo_h1_slide.jpg?v=1728533089&width=800"
          alt="Bokifa Sale"
          loading="lazy"
        />
      </div>
      <div className="bk-promo-text">
        <p className="bk-promo-label">Five day sale!</p>
        <h2 className="bk-promo-big">Save 50%</h2>
        <p className="bk-promo-code">Use code <strong>BIGSALE50</strong> at checkout</p>
        <Link to="/shop?cat=sale" className="bk-promo-cta">Shop Now</Link>
      </div>
    </section>
  );
}
