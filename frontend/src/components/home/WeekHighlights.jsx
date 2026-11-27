import { Link } from 'react-router-dom';
import ProductCard from '../ProductCard';
import { products } from '../../data/products';
import './SectionShared.css';

const highlights = products.slice(0, 6);

export default function WeekHighlights({ onAddToCart }) {
  return (
    <section className="bk-section">
      <div className="bk-container">
        <div className="bk-section-head">
          <h2 className="bk-section-title">This week's highlights</h2>
          <Link to="/shop" className="bk-browse-all">Browse All ›</Link>
        </div>
        <div className="bk-grid-6">
          {highlights.map(p => (
            <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </section>
  );
}
