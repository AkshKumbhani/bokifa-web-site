import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

export default function SignUp() {
  const navigate = useNavigate();
  const { user, register } = useAuth();

  useEffect(() => {
    if (user) {
      if (user.role === 'admin') {
        navigate('/admin/dashboard', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    }
  }, [user, navigate]);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'user'
  });

  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  // Live Field level validation states
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateField = (name, value) => {
    let error = '';
    if (!value || !value.trim()) {
      error = 'This field is required.';
    } else if (name === 'name' && value.trim().length < 2) {
      error = 'Full name must be at least 2 characters.';
    } else if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value.trim())) {
        error = 'Please enter a valid email address.';
      }
    } else if (name === 'phone') {
      const cleanPhone = value.replace(/[\s\-\(\)\+]/g, '');
      if (!/^\d{10,12}$/.test(cleanPhone)) {
        error = 'Mobile number must be a valid 10-digit number.';
      }
    } else if (name === 'password') {
      if (value.length < 6) {
        error = 'Password must be at least 6 characters.';
      }
    }
    return error;
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleFocus = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setServerError('');
    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nameErr = validateField('name', form.name);
    const emailErr = validateField('email', form.email);
    const phoneErr = validateField('phone', form.phone);
    const passErr = validateField('password', form.password);

    setTouched({ name: true, email: true, phone: true, password: true });
    setErrors({ name: nameErr, email: emailErr, phone: phoneErr, password: passErr });

    if (nameErr || emailErr || phoneErr || passErr) {
      return;
    }

    setLoading(true);
    setServerError('');

    try {
      const res = await register(form);
      if (res?.success) {
        if (form.role === 'admin') {
          navigate('/admin/dashboard');
        } else {
          navigate('/');
        }
      }
    } catch (err) {
      setServerError(err.message || 'Registration failed. Please check your details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page auth-page--center">
      <div className="auth-card auth-card--wide">

        {/* Logo */}
        <div className="auth-card-logo">
          <img
            src="https://ap-bokifa.myshopify.com/cdn/shop/files/logo.png?v=1729482566"
            alt="Bokifa"
            className="auth-card-logo-img"
          />
        </div>

        <div className="auth-form-header">
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-subtitle">Join Bokifa to explore handcrafted books & easy ordering</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>

          {/* Name Field */}
          <div className="auth-field">
            <label htmlFor="signup-name" className="auth-label">Full Name</label>
            <div className={`auth-input-wrapper ${touched.name && errors.name ? 'input-invalid' : ''}`}>
              <span className="auth-input-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
              </span>
              <input
                id="signup-name"
                type="text"
                name="name"
                placeholder="John Doe"
                value={form.name}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                className="auth-input"
              />
            </div>
            {touched.name && errors.name && (
              <span className="auth-field-error">{errors.name}</span>
            )}
          </div>

          {/* Email Field */}
          <div className="auth-field">
            <label htmlFor="signup-email" className="auth-label">Email Address</label>
            <div className={`auth-input-wrapper ${touched.email && errors.email ? 'input-invalid' : ''}`}>
              <span className="auth-input-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
              </span>
              <input
                id="signup-email"
                type="email"
                name="email"
                placeholder="user@example.com"
                value={form.email}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                className="auth-input"
              />
            </div>
            {touched.email && errors.email && (
              <span className="auth-field-error">{errors.email}</span>
            )}
          </div>

          {/* Mobile Number Field */}
          <div className="auth-field">
            <label htmlFor="signup-phone" className="auth-label">Mobile Number</label>
            <div className={`auth-input-wrapper ${touched.phone && errors.phone ? 'input-invalid' : ''}`}>
              <span className="auth-input-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
                </svg>
              </span>
              <input
                id="signup-phone"
                type="tel"
                name="phone"
                placeholder="9876543210"
                value={form.phone}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                className="auth-input"
              />
            </div>
            {touched.phone && errors.phone && (
              <span className="auth-field-error">{errors.phone}</span>
            )}
          </div>

          {/* Password Field */}
          <div className="auth-field">
            <label htmlFor="signup-password" className="auth-label">Password</label>
            <div className={`auth-input-wrapper ${touched.password && errors.password ? 'input-invalid' : ''}`}>
              <span className="auth-input-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </span>
              <input
                id="signup-password"
                type={showPass ? 'text' : 'password'}
                name="password"
                placeholder="Create a strong password (min 6 chars)"
                value={form.password}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                className="auth-input"
              />
              <button
                type="button"
                className="auth-eye-btn"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
            {touched.password && errors.password && (
              <span className="auth-field-error">{errors.password}</span>
            )}
          </div>

          {/* Account Role Selector (User / Admin) */}
          <div className="auth-field">
            <label className="auth-label">Account Type</label>
            <div className="auth-toggle">
              <button
                type="button"
                className={`auth-toggle-btn ${form.role === 'user' ? 'active' : ''}`}
                onClick={() => setForm({ ...form, role: 'user' })}
              >
                👤 Customer Account
              </button>
              <button
                type="button"
                className={`auth-toggle-btn ${form.role === 'admin' ? 'active' : ''}`}
                onClick={() => setForm({ ...form, role: 'admin' })}
              >
                ⚡ Admin Account
              </button>
            </div>
          </div>

          {serverError && (
            <div className="auth-error">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {serverError}
            </div>
          )}

          <button
            type="submit"
            className={`auth-submit-btn ${loading ? 'loading' : ''}`}
            disabled={loading}
          >
            {loading ? (
              <><span className="auth-spinner" /> Creating Account...</>
            ) : (
              'Create Account'
            )}
          </button>

          <p className="auth-switch">
            Already have an account?{' '}
            <Link to="/login" className="auth-switch-link">Sign In</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
