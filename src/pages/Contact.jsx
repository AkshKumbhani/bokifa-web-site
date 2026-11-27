import { useState } from 'react';
import { api } from '../services/api';
import './Contact.css';

const OFFICES = [
  {
    name: 'Europe Office',
    address: '751 Echo Park Ave., Los Angeles, CA 90026',
    phone: '(213) 250-3578',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="office-icon-svg">
        <rect x="8" y="20" width="48" height="32" rx="2" stroke="#00b5a5" strokeWidth="2.5" fill="none"/>
        <rect x="18" y="28" width="10" height="10" rx="1" stroke="#00b5a5" strokeWidth="2" fill="none"/>
        <rect x="36" y="28" width="10" height="10" rx="1" stroke="#00b5a5" strokeWidth="2" fill="none"/>
        <rect x="24" y="36" width="16" height="16" rx="1" stroke="#00b5a5" strokeWidth="2" fill="none"/>
        <path d="M8 28L32 12L56 28" stroke="#00b5a5" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="52" cy="44" r="8" fill="#00b5a5"/>
        <path d="M49 44h6M52 41v6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: 'Asia Office',
    address: '1116 Wilshire Blvd, Santa Monica, Los Angeles, CA 90401',
    phone: '(310) 394-1406',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="office-icon-svg">
        <rect x="12" y="24" width="40" height="28" rx="2" stroke="#00b5a5" strokeWidth="2.5" fill="none"/>
        <path d="M20 24V18a12 12 0 0124 0v6" stroke="#00b5a5" strokeWidth="2.5" strokeLinecap="round"/>
        <rect x="26" y="36" width="12" height="16" rx="1" stroke="#00b5a5" strokeWidth="2" fill="none"/>
        <rect x="18" y="32" width="8" height="8" rx="1" stroke="#00b5a5" strokeWidth="2" fill="none"/>
        <rect x="38" y="32" width="8" height="8" rx="1" stroke="#00b5a5" strokeWidth="2" fill="none"/>
      </svg>
    ),
  },
  {
    name: 'West Hollywood',
    address: '6250 Hollywood Blvd, Hollywood, Los Angeles, CA 90028',
    phone: '(323) 728-1300',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="office-icon-svg">
        <path d="M12 36l8-16 6 8 6-20 6 14 6-6 8 20" stroke="#00b5a5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="48" cy="20" r="6" stroke="#00b5a5" strokeWidth="2.5" fill="none"/>
        <path d="M48 17v3l2 2" stroke="#00b5a5" strokeWidth="2" strokeLinecap="round"/>
        <rect x="8" y="44" width="48" height="2" rx="1" fill="#00b5a5"/>
        <path d="M14 44v6M26 44v6M38 44v6M50 44v6" stroke="#00b5a5" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: 'Silver Lake',
    address: '2246 Silver Lake Blvd Los Angeles, CA 90026',
    phone: '(354) 569-1536',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="office-icon-svg">
        <rect x="8" y="36" width="16" height="16" rx="1" stroke="#00b5a5" strokeWidth="2.5" fill="none"/>
        <rect x="28" y="28" width="28" height="24" rx="1" stroke="#00b5a5" strokeWidth="2.5" fill="none"/>
        <path d="M8 36l8-12 8 12" stroke="#00b5a5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="34" y="36" width="8" height="8" rx="1" stroke="#00b5a5" strokeWidth="2" fill="none"/>
        <path d="M28 28l14-16 14 16" stroke="#00b5a5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.sendHelpMessage(form);
      if (res.success) {
        setSent(true);
        setForm({ name: '', email: '', phone: '', message: '' });
        setTimeout(() => setSent(false), 5000);
      }
    } catch (err) {
      setError(err.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">

      {/* 1. Google Map */}
      <section className="contact-map-section">
        <iframe
          title="Bokifa Office Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24178.37893505565!2d-73.9925!3d40.7580!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2588f046ee661%3A0xa0b3281fcecc08c!2sBroadway%2C%20New%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1691234567890!5m2!1sen!2s"
          width="100%"
          height="480"
          style={{ border: 0, display: 'block' }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      {/* 2. Worldwide Offices */}
      <section className="contact-offices-section">
        <div className="container">
          <h2 className="offices-title">Our worldwide office</h2>
          <p className="offices-subtitle">
            Worldwide logistics group now has 38 offices in 20 countries. "We've always had
            a strong worldwide network, but it's our client-driven intention.
          </p>
          <div className="offices-grid">
            {OFFICES.map((office, i) => (
              <div key={i} className="office-card">
                <div className="office-icon-wrap">{office.icon}</div>
                <h3 className="office-name">{office.name}</h3>
                <p className="office-address">{office.address}</p>
                <p className="office-phone">{office.phone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Get In Touch */}
      <section className="contact-touch-section">
        <div className="contact-touch-grid">
          {/* Left */}
          <div className="contact-touch-left">
            <h2 className="touch-heading">Get in touch and we'll help your business</h2>
            <p className="touch-desc">
              Lorem ipsum dolor sit amet, cons ectetur adipiscing elitull am aliqu am,
              velit rutrum dictum lobortis, turpis justo auc tor quam, a auctor
              lorem odio in nunc.
            </p>
            <div className="contact-info-list">
              <div className="contact-info-item">
                <span className="contact-info-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="4" width="20" height="16" rx="2" stroke="white" strokeWidth="2"/>
                    <path d="M2 8l10 6 10-6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </span>
                <div>
                  <h4>Contact Us</h4>
                  <p>Call us: <a href="tel:+14065550120">+(406) 555-0120</a></p>
                  <p>Email: <a href="mailto:support@bokifa.com">support@bokifa.com</a></p>
                </div>
              </div>
              <div className="contact-info-item">
                <span className="contact-info-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="2"/>
                    <path d="M12 7v5l3 3" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </span>
                <div>
                  <h4>Opening Hours</h4>
                  <p>Mon - Sat: 7.00 am - 8.00 pm</p>
                  <p>Sunday: 8.00 am - 6.00 pm</p>
                </div>
              </div>
              <div className="contact-info-item">
                <span className="contact-info-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="white" strokeWidth="2"/>
                    <circle cx="12" cy="9" r="2.5" stroke="white" strokeWidth="2"/>
                  </svg>
                </span>
                <div>
                  <h4>Our Office</h4>
                  <p>2972 Westheimer Rd. Santa Ana,</p>
                  <p>Illinois, USA</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="contact-touch-right">
            <div className="contact-form-card">
              <h3 className="form-title">Need Help?</h3>
              <p className="form-desc">Lorem ipsum dolor sit amet, cons ectetur adipiscing elitull am aliqu am, velit rutrum dictum lobortis,</p>
              {sent && <div className="form-success">✓ Your help request has been submitted to support! We will contact you soon.</div>}
              {error && <div className="form-error" style={{ color: '#b91c1c', background: '#fef2f2', padding: '10px 14px', borderRadius: '8px', marginBottom: '14px', fontSize: '0.9rem' }}>⚠️ {error}</div>}
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="Phone number"
                  value={form.phone}
                  onChange={handleChange}
                />
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Let us know what you need."
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  required
                />
                <button id="contact-submit" type="submit" className="btn-send" disabled={loading}>
                  {loading ? 'Sending Request...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
