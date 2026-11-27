import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

export default function Login() {
  const navigate = useNavigate();
  const { user, login } = useAuth();

  useEffect(() => {
    if (user) {
      if (user.role === 'admin') {
        navigate('/admin/dashboard', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    }
  }, [user, navigate]);
  
  const [form, setForm] = useState({ emailOrPhone: '', password: '' });
  const [loginType, setLoginType] = useState('email');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  
  // Field validation errors state
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateField = (name, value, type = loginType) => {
    let error = '';
    if (!value || !value.trim()) {
      error = 'This field is required.';
    } else if (name === 'emailOrPhone') {
      if (type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          error = 'Please enter a valid email address (e.g. user@example.com)';
        }
      } else {
        const cleanPhone = value.replace(/[\s\-\(\)\+]/g, '');
        if (!/^\d{10,12}$/.test(cleanPhone)) {
          error = 'Please enter a valid 10-digit mobile number';
        }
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
    const errorMsg = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: errorMsg }));
  };

  const handleFocus = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const errorMsg = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: errorMsg }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setServerError('');
    if (touched[name]) {
      const errorMsg = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: errorMsg }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate all fields
    const emailPhoneError = validateField('emailOrPhone', form.emailOrPhone);
    const passError = validateField('password', form.password);

    setTouched({ emailOrPhone: true, password: true });
    setErrors({ emailOrPhone: emailPhoneError, password: passError });

    if (emailPhoneError || passError) {
      return;
    }

    setLoading(true);
    setServerError('');

    try {
      const res = await login({ emailOrPhone: form.emailOrPhone, password: form.password });
      if (res?.success) {
        if (res.user.role === 'admin') {
          navigate('/admin/dashboard');
        } else {
          navigate('/');
        }
      }
    } catch (err) {
      setServerError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page auth-page--center">
      <div className="auth-card">

        {/* Logo */}
        <div className="auth-card-logo">
          <img
            src="https://ap-bokifa.myshopify.com/cdn/shop/files/logo.png?v=1729482566"
            alt="Bokifa"
            className="auth-card-logo-img"
          />
        </div>

        <div className="auth-form-header">
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Sign in to your Bokifa account or Admin Panel</p>
        </div>

        {/* Toggle: Email / Phone */}
        <div className="auth-toggle">
          <button
            type="button"
            className={`auth-toggle-btn ${loginType === 'email' ? 'active' : ''}`}
            onClick={() => {
              setLoginType('email');
              setForm({ ...form, emailOrPhone: '' });
              setErrors({});
              setTouched({});
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
            </svg>
            Email
          </button>
          <button
            type="button"
            className={`auth-toggle-btn ${loginType === 'phone' ? 'active' : ''}`}
            onClick={() => {
              setLoginType('phone');
              setForm({ ...form, emailOrPhone: '' });
              setErrors({});
              setTouched({});
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
            </svg>
            Mobile
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>

          {/* Email or Phone Input with focus/blur validation */}
          <div className="auth-field">
            <label htmlFor="login-emailOrPhone" className="auth-label">
              {loginType === 'email' ? 'Email Address' : 'Mobile Number'}
            </label>
            <div className={`auth-input-wrapper ${touched.emailOrPhone && errors.emailOrPhone ? 'input-invalid' : ''}`}>
              <span className="auth-input-icon">
                {loginType === 'email' ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
                  </svg>
                )}
              </span>
              <input
                id="login-emailOrPhone"
                type={loginType === 'email' ? 'email' : 'tel'}
                name="emailOrPhone"
                placeholder={loginType === 'email' ? 'user@example.com or admin@bokifa.com' : '9876543210'}
                value={form.emailOrPhone}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                className="auth-input"
                autoComplete={loginType === 'email' ? 'email' : 'tel'}
              />
            </div>
            {touched.emailOrPhone && errors.emailOrPhone && (
              <span className="auth-field-error">{errors.emailOrPhone}</span>
            )}
          </div>

          {/* Password Input */}
          <div className="auth-field">
            <div className="auth-label-row">
              <label htmlFor="login-password" className="auth-label">Password</label>
              <Link to="/forgot-password" className="auth-forgot">Forgot password?</Link>
            </div>
            <div className={`auth-input-wrapper ${touched.password && errors.password ? 'input-invalid' : ''}`}>
              <span className="auth-input-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </span>
              <input
                id="login-password"
                type={showPass ? 'text' : 'password'}
                name="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                className="auth-input"
                autoComplete="current-password"
              />
              <button
                type="button"
                className="auth-eye-btn"
                onClick={() => setShowPass(!showPass)}
                aria-label={showPass ? 'Hide password' : 'Show password'}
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

          {serverError && (
            <div className="auth-error">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {serverError}
            </div>
          )}

          {/* Quick Demo Logins Helper */}
          <div className="auth-quick-hint">
            <p><strong>Quick Logins:</strong></p>
            <button
              type="button"
              className="auth-demo-btn"
              onClick={() => {
                setLoginType('email');
                setForm({ emailOrPhone: 'akshkumbhani3@gmail.com', password: 'admin123' });
                setErrors({});
                setTouched({});
              }}
            >
              🔑 Login as Admin (akshkumbhani3@gmail.com)
            </button>
            <button
              type="button"
              className="auth-demo-btn"
              onClick={() => {
                setLoginType('email');
                setForm({ emailOrPhone: 'user@bokifa.com', password: 'admin123' });
                setErrors({});
                setTouched({});
              }}
            >
              👤 Login as Customer
            </button>
          </div>

          <button
            id="login-submit-btn"
            type="submit"
            className={`auth-submit-btn ${loading ? 'loading' : ''}`}
            disabled={loading}
          >
            {loading ? (
              <><span className="auth-spinner" /> Authenticating...</>
            ) : (
              'Sign In'
            )}
          </button>

          <p className="auth-switch">
            Don't have an account?{' '}
            <Link to="/signup" className="auth-switch-link">Create one free</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
