import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import QuickViewDrawer from './components/QuickViewDrawer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import BlogPage from './pages/Blog';
import CartPage from './pages/Cart';
import WishlistPage from './pages/Wishlist';
import Checkout from './pages/Checkout';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ForgotPassword from './pages/ForgotPassword';

// Admin Panel Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminOrders from './pages/admin/AdminOrders';
import AdminUsers from './pages/admin/AdminUsers';
import AdminWishlist from './pages/admin/AdminWishlist';
import AdminSettings from './pages/admin/AdminSettings';
import AdminNeedHelp from './pages/admin/AdminNeedHelp';

import './index.css';

// ─── Admin Protected Route ───────────────────────────────────────────────────
function ProtectedAdminRoute({ children }) {
  const { user } = useAuth();
  if (!user || user.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }
  return children;
}

// ─── Storefront Layout (Navbar + Footer wrap) ────────────────────────────────
function StorefrontLayout({ cart, cartCount, wishlist, drawerOpen, quickViewProduct,
  onCartClick, onClose, onUpdateQty, onRemove, onAddToCart, onQuickViewClose,
  onToggleWishlist, setQuickViewProduct }) {
  return (
    <>
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onCartClick={onCartClick}
      />
      <CartDrawer
        cart={cart}
        open={drawerOpen}
        onClose={onClose}
        onUpdateQty={onUpdateQty}
        onRemove={onRemove}
      />
      <QuickViewDrawer
        product={quickViewProduct}
        open={!!quickViewProduct}
        onClose={onQuickViewClose}
        onAddToCart={onAddToCart}
      />
      <Outlet context={{ cart, wishlist, onAddToCart, onQuickView: setQuickViewProduct, onToggleWishlist, onUpdateQty, onRemove }} />
      <Footer />
    </>
  );
}

function MainApp() {
  const [cart, setCart] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [wishlist, setWishlist] = useState([]);

  const handleToggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) return prev.filter(item => item.id !== product.id);
      return [...prev, product];
    });
  };

  const handleAddToCart = (product, qty = 1, format = 'Hardcover', openDrawer = true) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty, format }];
    });
    if (openDrawer) {
      setDrawerOpen(true);
      setQuickViewProduct(null);
    }
  };

  const handleUpdateQty = (id, qty) => {
    if (qty <= 0) {
      setCart(prev => prev.filter(item => item.id !== id));
    } else {
      setCart(prev => prev.map(item =>
        item.id === id ? { ...item, qty } : item
      ));
    }
  };

  const handleRemove = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const storefront = (
    <StorefrontLayout
      cart={cart}
      cartCount={cartCount}
      wishlist={wishlist}
      drawerOpen={drawerOpen}
      quickViewProduct={quickViewProduct}
      onCartClick={() => setDrawerOpen(true)}
      onClose={() => setDrawerOpen(false)}
      onUpdateQty={handleUpdateQty}
      onRemove={handleRemove}
      onAddToCart={handleAddToCart}
      onQuickViewClose={() => setQuickViewProduct(null)}
      onToggleWishlist={handleToggleWishlist}
      setQuickViewProduct={setQuickViewProduct}
    />
  );

  return (
    <BrowserRouter>
      <Routes>
        {/* Standalone Auth Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/account" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<ProtectedAdminRoute><Navigate to="/admin/dashboard" replace /></ProtectedAdminRoute>} />
        <Route path="/admin/dashboard" element={<ProtectedAdminRoute><AdminDashboard /></ProtectedAdminRoute>} />
        <Route path="/admin/products" element={<ProtectedAdminRoute><AdminProducts /></ProtectedAdminRoute>} />
        <Route path="/admin/orders" element={<ProtectedAdminRoute><AdminOrders /></ProtectedAdminRoute>} />
        <Route path="/admin/users" element={<ProtectedAdminRoute><AdminUsers /></ProtectedAdminRoute>} />
        <Route path="/admin/need-help" element={<ProtectedAdminRoute><AdminNeedHelp /></ProtectedAdminRoute>} />
        <Route path="/admin/wishlist" element={<ProtectedAdminRoute><AdminWishlist /></ProtectedAdminRoute>} />
        <Route path="/admin/settings" element={<ProtectedAdminRoute><AdminSettings /></ProtectedAdminRoute>} />

        {/* Storefront Routes (wrapped with Navbar/Footer) */}
        <Route element={storefront}>
          <Route path="/" element={<Home onAddToCart={handleAddToCart} onQuickView={setQuickViewProduct} wishlist={wishlist} onToggleWishlist={handleToggleWishlist} />} />
          <Route path="/shop" element={<Shop onAddToCart={handleAddToCart} onQuickView={setQuickViewProduct} wishlist={wishlist} onToggleWishlist={handleToggleWishlist} />} />
          <Route path="/shop/:id" element={<Shop onAddToCart={handleAddToCart} onQuickView={setQuickViewProduct} wishlist={wishlist} onToggleWishlist={handleToggleWishlist} />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/*" element={<BlogPage />} />
          <Route path="/blogs/news" element={<BlogPage />} />
          <Route path="/cart" element={<CartPage cart={cart} onUpdateQty={handleUpdateQty} onRemove={handleRemove} onAddToCart={handleAddToCart} onQuickView={setQuickViewProduct} wishlist={wishlist} onToggleWishlist={handleToggleWishlist} />} />
          <Route path="/wishlist" element={<WishlistPage wishlist={wishlist} onAddToCart={handleAddToCart} onQuickView={setQuickViewProduct} onToggleWishlist={handleToggleWishlist} />} />
          <Route path="/checkout" element={<Checkout cart={cart} />} />
          <Route path="/about" element={<About />} />
          <Route path="/pages/about-us" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/pages/contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
