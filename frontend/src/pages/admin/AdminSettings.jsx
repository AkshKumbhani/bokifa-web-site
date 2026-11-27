import { useState, useEffect } from 'react';
import AdminLayout from './AdminLayout';
import AdminIcon from '../../components/admin/AdminIcon';
import { api } from '../../services/api';

export default function AdminSettings() {
  const [formData, setFormData] = useState({
    announcement: '',
    contactEmail: '',
    contactPhone: '',
    contactAddress: '',
    footerNotice: ''
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [alertMsg, setAlertMsg] = useState({ type: '', text: '' });

  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await api.getSettings();
        if (res.success && res.settings) {
          setFormData(res.settings);
        }
      } catch (err) {
        console.error('Failed to load settings:', err);
      } finally {
        setLoading(false);
      }
    }
    loadSettings();
  }, []);

  const showAlert = (type, text) => {
    setAlertMsg({ type, text });
    setTimeout(() => setAlertMsg({ type: '', text: '' }), 3500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await api.updateSettings(formData);
      if (res.success) {
        showAlert('success', 'Storefront announcement and contact details updated successfully!');
      }
    } catch (err) {
      console.error(err);
      showAlert('error', err.message || 'Failed to update store settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout>
      {/* Alert Banner */}
      {alertMsg.text && (
        <div className={`admin-alert ${alertMsg.type}`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AdminIcon name={alertMsg.type === 'success' ? 'check' : 'alert'} size={16} />
            <span>{alertMsg.text}</span>
          </div>
          <button
            onClick={() => setAlertMsg({ type: '', text: '' })}
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: 'inherit' }}
            aria-label="Close notification"
          >
            <AdminIcon name="close" size={14} />
          </button>
        </div>
      )}

      <div className="admin-card-box">
        <div className="admin-card-header">
          <div className="admin-card-header-left">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: '#eff6ff',
                color: '#2563eb',
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0
              }}>
                <AdminIcon name="settings" size={20} />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.22rem', fontWeight: 700, color: '#0f172a' }}>
                  Storefront &amp; Global Settings
                </h3>
                <p style={{ margin: '3px 0 0', fontSize: '0.8rem', color: '#64748b' }}>
                  Customize the top announcement bar, contact info, and copyright notice
                </p>
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="admin-empty-state">
            <span className="admin-empty-icon">
              <AdminIcon name="refresh" size={28} color="#2563eb" />
            </span>
            <h4>Loading store settings...</h4>
            <p>Retrieving configuration from database</p>
          </div>
        ) : (
          <div className="admin-settings-layout">
            {/* Form Column */}
            <form onSubmit={handleSubmit} className="admin-form-grid" style={{ alignSelf: 'start' }}>
              <div className="admin-form-group full">
                <label>Top Announcement Bar Text</label>
                <input
                  type="text"
                  placeholder="e.g. Free shipping on all book orders over $50!"
                  value={formData.announcement}
                  onChange={e => setFormData({ ...formData, announcement: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label>Support Contact Email</label>
                <input
                  type="email"
                  placeholder="support@bokifa.com"
                  value={formData.contactEmail}
                  onChange={e => setFormData({ ...formData, contactEmail: e.target.value })}
                />
              </div>

              <div className="admin-form-group">
                <label>Support Phone Number</label>
                <input
                  type="text"
                  placeholder="+1 (800) 250-8833"
                  value={formData.contactPhone}
                  onChange={e => setFormData({ ...formData, contactPhone: e.target.value })}
                />
              </div>

              <div className="admin-form-group full">
                <label>Office / Storefront Address</label>
                <input
                  type="text"
                  placeholder="785 15th Street, New York, NY 10011"
                  value={formData.contactAddress}
                  onChange={e => setFormData({ ...formData, contactAddress: e.target.value })}
                />
              </div>

              <div className="admin-form-group full">
                <label>Footer Copyright &amp; Legal Notice</label>
                <input
                  type="text"
                  placeholder="© 2026 Bokifa Bookshop Inc. All rights reserved."
                  value={formData.footerNotice}
                  onChange={e => setFormData({ ...formData, footerNotice: e.target.value })}
                />
              </div>

              <div className="admin-form-group full" style={{ marginTop: '12px' }}>
                <button
                  type="submit"
                  disabled={saving}
                  className="admin-action-btn"
                  style={{ width: '100%', justifyContent: 'center', gap: '8px' }}
                >
                  <AdminIcon name="save" size={16} />
                  <span>{saving ? 'Saving Changes...' : 'Save & Publish Store Settings'}</span>
                </button>
              </div>
            </form>

            {/* Live Preview Column */}
            <div className="admin-preview-card">
              <div className="admin-preview-header">
                <div className="admin-preview-header-left">
                  <AdminIcon name="eye" size={16} color="#2563eb" />
                  <span>Live Storefront Preview</span>
                </div>
                <span className="admin-preview-badge">
                  ● ACTIVE LIVE
                </span>
              </div>

              {/* Announcement Banner Preview */}
              <div>
                <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Top Announcement Bar:
                </span>
                <div className="admin-preview-banner-box" style={{ marginTop: '6px' }}>
                  {formData.announcement || 'Free shipping on all book orders over $50! Use code BOKIFA at checkout'}
                </div>
              </div>

              {/* Contact Card Preview */}
              <div className="admin-preview-contact-card">
                <span style={{ fontWeight: 700, fontSize: '0.84rem', color: '#1e293b' }}>
                  Customer Care Details:
                </span>

                <div className="admin-preview-row">
                  <AdminIcon name="mail" size={15} color="#2563eb" />
                  <div>
                    <strong style={{ color: '#475569', fontSize: '0.78rem' }}>Email: </strong>
                    <span>{formData.contactEmail || 'support@bokifa.com'}</span>
                  </div>
                </div>

                <div className="admin-preview-row">
                  <AdminIcon name="phone" size={15} color="#059669" />
                  <div>
                    <strong style={{ color: '#475569', fontSize: '0.78rem' }}>Phone: </strong>
                    <span>{formData.contactPhone || '+1 (800) 250-8833'}</span>
                  </div>
                </div>

                <div className="admin-preview-row">
                  <AdminIcon name="mapPin" size={15} color="#d97706" />
                  <div>
                    <strong style={{ color: '#475569', fontSize: '0.78rem' }}>Address: </strong>
                    <span>{formData.contactAddress || '785 15th Street, New York, NY'}</span>
                  </div>
                </div>
              </div>

              {/* Footer Notice Preview */}
              <div className="admin-preview-footer-notice">
                {formData.footerNotice || '© 2026 Bokifa Bookshop Inc. All rights reserved.'}
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
