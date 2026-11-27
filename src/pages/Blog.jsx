import { Link } from 'react-router-dom';
import './Blog.css';

export const BLOG_POSTS = [
  {
    id: 1,
    title: 'Behind the Scenes with Author Victoria Aveyard',
    date: 'October 24, 2024',
    img: 'https://ap-bokifa.myshopify.com/cdn/shop/articles/blog_i_7.jpg?v=1729755134&width=533',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi...',
    comments: 0,
  },
  {
    id: 2,
    title: '5 Attractive Bookstore WordPress Themes',
    date: 'October 24, 2024',
    img: 'https://ap-bokifa.myshopify.com/cdn/shop/articles/blog_i_8.jpg?v=1729755150&width=533',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi...',
    comments: 0,
  },
  {
    id: 3,
    title: 'Top 10 Books to Make It a Great Yeargh',
    date: 'October 24, 2024',
    img: 'https://ap-bokifa.myshopify.com/cdn/shop/articles/blog_i_4_0d786b92-cfae-487f-b2c0-5d6e4ef47c7c.jpg?v=1729755082&width=533',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi...',
    comments: 0,
  },
  {
    id: 4,
    title: 'Author Special: A Q&A with Brené Brown',
    date: 'October 24, 2024',
    img: 'https://ap-bokifa.myshopify.com/cdn/shop/articles/blog_i_4.jpg?v=1729755065&width=533',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi...',
    comments: 1,
  },
  {
    id: 5,
    title: 'Should You Feel Embarrassed for Reading Kids Bo...',
    date: 'October 24, 2024',
    img: 'https://ap-bokifa.myshopify.com/cdn/shop/articles/blog_i_6.jpg?v=1729755116&width=533',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi...',
    comments: 1,
  },
  {
    id: 6,
    title: 'Activities of the Frankfurt Book Fair Internati...',
    date: 'October 24, 2024',
    img: 'https://ap-bokifa.myshopify.com/cdn/shop/articles/blog_i_5.jpg?v=1729755099&width=533',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi...',
    comments: 0,
  },
];

export default function Blog() {
  return (
    <main className="blog-page">
      {/* Hero Banner with Background Image */}
      <div
        className="blog-hero-banner"
        style={{
          backgroundImage: `url("https://ap-bokifa.myshopify.com/cdn/shop/files/Mask_group_13_1.jpg?v=1729915599&width=2000")`,
        }}
      >
        <div className="blog-hero-overlay" />
        <div className="container blog-hero-content">
          <h1 className="blog-hero-title">News</h1>
          <div className="blog-breadcrumb">
            <Link to="/">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '6px', verticalAlign: '-2px'}}>
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
              Home
            </Link>
            <span className="sep">/</span>
            <span>News</span>
          </div>
        </div>
      </div>

      {/* Main Blog Section */}
      <div className="container blog-main-container">
        <h2 className="blog-section-heading">News</h2>

        <div className="blog-grid">
          {BLOG_POSTS.map(post => (
            <article key={post.id} className="blog-card">
              <div className="blog-card-img-wrap">
                <img src={post.img} alt={post.title} loading="lazy" />
                <button className="blog-card-arrow-btn" aria-label="Read blog post">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                  </svg>
                </button>
              </div>

              <div className="blog-card-content">
                <h3 className="blog-card-title">
                  <Link to={`/blog/${post.id}`}>{post.title}</Link>
                </h3>
                <div className="blog-card-meta">
                  <span className="blog-card-date">{post.date}</span>
                </div>
                <p className="blog-card-excerpt">{post.excerpt}</p>
                {post.comments > 0 && (
                  <div className="blog-card-comments">
                    <span>{post.comments} comment</span>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
