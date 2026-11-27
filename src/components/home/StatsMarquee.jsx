import './StatsMarquee.css';

const STATS = [
  { label: 'total books', value: '15,254' },
  { label: 'authors', value: '1,258' },
  { label: 'books sold', value: '20,898' },
  { label: 'happy customer', value: '97%' },
];

export default function StatsMarquee() {
  const repeated = [...STATS, ...STATS, ...STATS, ...STATS];
  return (
    <div className="bk-marquee">
      <div className="bk-marquee-track">
        {repeated.map((s, i) => (
          <span key={i} className="bk-marquee-item">
            <strong className="bk-stat-val">{s.value}</strong>
            <span className="bk-stat-label"> {s.label}</span>
            <span className="bk-star"> ❋ </span>
          </span>
        ))}
      </div>
    </div>
  );
}
