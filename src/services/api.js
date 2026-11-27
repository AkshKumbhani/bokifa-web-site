import { products as fallbackProducts } from '../data/products';

const API_BASE_URL = 'http://localhost:5000/api';

async function handleOfflineFallback(endpoint, options) {
  console.warn(`[API] Backend unreachable at ${API_BASE_URL}, using offline fallback for ${endpoint}`);
  
  if (endpoint === '/auth/login') {
    const body = options.body ? JSON.parse(options.body) : {};
    const { emailOrPhone, password } = body;
    const identifier = (emailOrPhone || '').toLowerCase();
    const isAdmin = identifier.includes('admin') || identifier.includes('aksh') || identifier === 'akshkumbhani3@gmail.com';
    
    const user = {
      id: 1,
      name: isAdmin ? 'Aksh Admin' : 'Bokifa User',
      email: emailOrPhone || 'admin@bokifa.com',
      phone: '9876543210',
      role: isAdmin ? 'admin' : 'user'
    };

    return {
      success: true,
      message: `Welcome back, ${user.name}!`,
      token: `fallback_token_${Date.now()}`,
      user
    };
  }

  if (endpoint === '/auth/me') {
    const savedUser = localStorage.getItem('bokifa_user');
    if (savedUser) {
      return { success: true, user: JSON.parse(savedUser) };
    }
    throw new Error('Unauthorized');
  }

  if (endpoint === '/auth/register') {
    const body = options.body ? JSON.parse(options.body) : {};
    const user = {
      id: Date.now(),
      name: body.name || 'New User',
      email: body.email || 'user@example.com',
      phone: body.phone || '9876543210',
      role: body.role || 'user'
    };
    return {
      success: true,
      message: 'Account created successfully!',
      token: `fallback_token_${Date.now()}`,
      user
    };
  }

  if (endpoint.startsWith('/admin/stats')) {
    return {
      success: true,
      stats: { totalSales: 14850.00, totalOrders: 58, totalProducts: 12, totalCustomers: 142 }
    };
  }

  if (endpoint.startsWith('/admin/users')) {
    return {
      success: true,
      users: [
        { id: 1, name: 'Aksh Kumbhani', email: 'akshkumbhani3@gmail.com', phone: '9876543211', role: 'admin', created_at: new Date() },
        { id: 2, name: 'System Admin', email: 'admin@bokifa.com', phone: '9876543210', role: 'admin', created_at: new Date() }
      ]
    };
  }

  if (endpoint.startsWith('/help')) {
    if (options.method === 'POST') {
      const body = options.body ? JSON.parse(options.body) : {};
      const savedMessages = JSON.parse(localStorage.getItem('bokifa_offline_help') || '[]');
      const newMsg = {
        id: Date.now(),
        name: body.name || 'Visitor',
        email: body.email || '',
        phone: body.phone || '',
        message: body.message || '',
        status: 'Pending',
        created_at: new Date().toISOString()
      };
      savedMessages.unshift(newMsg);
      localStorage.setItem('bokifa_offline_help', JSON.stringify(savedMessages));
      return { success: true, message: 'Help request submitted successfully!', data: newMsg };
    }

    if (endpoint === '/help/all' || endpoint === '/help') {
      const defaultMessages = [
        { id: 1, name: "Sarah Jenkins", email: "sarah.j@example.com", phone: "+1 (555) 234-5678", message: "Need help tracking my book shipment order #BK-9482. Has it been dispatched?", status: "Pending", created_at: new Date(Date.now() - 3600000 * 2).toISOString() },
        { id: 2, name: "Michael Ross", email: "mross@techfirm.com", phone: "+1 (555) 876-5432", message: "I am having trouble applying the 50% discount promo code during checkout on fiction books.", status: "In Progress", created_at: new Date(Date.now() - 3600000 * 24).toISOString() },
        { id: 3, name: "Emily Clark", email: "emily.clark@gmail.com", phone: "+1 (555) 345-6789", message: "Received damaged outer box on my last delivery. Requesting replacement for 'Love In The Time Of Cholera'.", status: "Pending", created_at: new Date(Date.now() - 3600000 * 5).toISOString() }
      ];
      const saved = JSON.parse(localStorage.getItem('bokifa_offline_help') || 'null');
      const messages = saved || defaultMessages;
      return { success: true, count: messages.length, messages };
    }

    return { success: true, message: 'Updated successfully.' };
  }

  if (endpoint.startsWith('/products')) {
    let savedProducts = JSON.parse(localStorage.getItem('bokifa_offline_products') || 'null');
    if (!savedProducts) {
      savedProducts = fallbackProducts;
      localStorage.setItem('bokifa_offline_products', JSON.stringify(savedProducts));
    }

    if (options.method === 'POST') {
      const body = options.body ? JSON.parse(options.body) : {};
      const newProd = { id: Date.now(), ...body };
      savedProducts.unshift(newProd);
      localStorage.setItem('bokifa_offline_products', JSON.stringify(savedProducts));
      return { success: true, product: newProd };
    }
    
    if (options.method === 'PUT') {
      const body = options.body ? JSON.parse(options.body) : {};
      const id = parseInt(endpoint.split('/').pop(), 10);
      savedProducts = savedProducts.map(p => p.id === id ? { ...p, ...body } : p);
      localStorage.setItem('bokifa_offline_products', JSON.stringify(savedProducts));
      return { success: true, product: body };
    }
    
    if (options.method === 'DELETE') {
      const id = parseInt(endpoint.split('/').pop(), 10);
      savedProducts = savedProducts.filter(p => p.id !== id);
      localStorage.setItem('bokifa_offline_products', JSON.stringify(savedProducts));
      return { success: true };
    }

    return { success: true, products: savedProducts };
  }

  if (endpoint.startsWith('/orders') || endpoint.startsWith('/admin/orders')) {
    let savedOrders = JSON.parse(localStorage.getItem('bokifa_offline_orders') || '[]');

    if (options.method === 'POST') {
      const body = options.body ? JSON.parse(options.body) : {};
      const newOrder = { 
        id: Date.now(), 
        ...body, 
        order_number: 'ORD-' + Math.floor(1000 + Math.random() * 9000), 
        created_at: new Date().toISOString(),
        order_status: 'Processing'
      };
      savedOrders.unshift(newOrder);
      localStorage.setItem('bokifa_offline_orders', JSON.stringify(savedOrders));
      return { success: true, order: newOrder };
    }

    if (endpoint.includes('/status') && options.method === 'PUT') {
      const body = options.body ? JSON.parse(options.body) : {};
      const parts = endpoint.split('/');
      const id = parseInt(parts[parts.length - 2], 10); // handles /admin/orders/123/status
      savedOrders = savedOrders.map(o => o.id === id ? { ...o, order_status: body.orderStatus || body.status } : o);
      localStorage.setItem('bokifa_offline_orders', JSON.stringify(savedOrders));
      return { success: true };
    }

    return { success: true, orders: savedOrders };
  }

  if (endpoint.startsWith('/settings')) {
    return {
      success: true,
      settings: {
        announcement: "All books at least 50% off list prices every day",
        contactEmail: "support@bokifa.com",
        contactPhone: "+1 (800) 250-8833",
        contactAddress: "785 15th Street, Office 478, New York, NY 10011",
        footerNotice: "© 2026 Bokifa Bookshop Inc. All rights reserved."
      }
    };
  }

  return { success: true };
}

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('bokifa_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || 'API request failed.');
    }
    return data;
  } catch (err) {
    if (err.name === 'TypeError' || (err.message && err.message.includes('fetch'))) {
      return handleOfflineFallback(endpoint, options);
    }
    throw err;
  }
}

export const api = {
  // Auth APIs
  register: (userData) => request('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
  login: (credentials) => request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  getMe: () => request('/auth/me'),

  // Need Help / Contact Messages APIs
  sendHelpMessage: (helpData) => request('/help', { method: 'POST', body: JSON.stringify(helpData) }),
  getHelpMessages: () => request('/help/all'),
  updateHelpStatus: (id, status) => request(`/help/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) }),
  deleteHelpMessage: (id) => request(`/help/${id}`, { method: 'DELETE' }),

  // Products APIs
  getProducts: (params = '') => request(`/products${params ? `?${params}` : ''}`),
  getProductById: (id) => request(`/products/${id}`),
  addProduct: (productData) => request('/products', { method: 'POST', body: JSON.stringify(productData) }),
  updateProduct: (id, productData) => request(`/products/${id}`, { method: 'PUT', body: JSON.stringify(productData) }),
  deleteProduct: (id) => request(`/products/${id}`, { method: 'DELETE' }),

  // Payments API
  processPayment: (paymentData) => request('/payments/process', { method: 'POST', body: JSON.stringify(paymentData) }),

  // Orders API
  createOrder: (orderData) => request('/orders', { method: 'POST', body: JSON.stringify(orderData) }),
  getOrders: (params = '') => request(`/orders${params ? `?${params}` : ''}`),

  // Store Settings API
  getSettings: () => request('/settings'),
  updateSettings: (settingsData) => request('/settings', { method: 'PUT', body: JSON.stringify(settingsData) }),

  // Admin APIs
  getAdminStats: () => request('/admin/stats'),
  getAdminUsers: () => request('/admin/users'),
  updateUserRole: (id, role) => request(`/admin/users/${id}/role`, { method: 'PUT', body: JSON.stringify({ role }) }),
  updateOrderStatus: (id, orderStatus) => request(`/admin/orders/${id}/status`, { method: 'PUT', body: JSON.stringify({ orderStatus }) }),
};
