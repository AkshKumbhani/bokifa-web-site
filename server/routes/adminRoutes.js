import express from 'express';
import { getPool, getIsMySqlConnected, memoryDb } from '../config/db.js';

const router = express.Router();

// GET Admin Dashboard Statistics
router.get('/stats', async (req, res) => {
  try {
    const isConnected = getIsMySqlConnected();

    if (isConnected) {
      const pool = getPool();
      const [[{ userCount }]] = await pool.query('SELECT COUNT(*) as userCount FROM users');
      const [[{ productCount }]] = await pool.query('SELECT COUNT(*) as productCount FROM products');
      const [[{ orderCount, totalRevenue }]] = await pool.query('SELECT COUNT(*) as orderCount, SUM(total_amount) as totalRevenue FROM orders');

      return res.json({
        success: true,
        stats: {
          users: userCount || 0,
          products: productCount || 0,
          orders: orderCount || 0,
          revenue: parseFloat(totalRevenue || 0).toFixed(2)
        }
      });
    } else {
      const totalRevenue = memoryDb.orders.reduce((sum, o) => sum + (parseFloat(o.total_amount) || 0), 0);
      return res.json({
        success: true,
        stats: {
          users: memoryDb.users.length,
          products: memoryDb.products.length,
          orders: memoryDb.orders.length,
          revenue: totalRevenue.toFixed(2)
        }
      });
    }
  } catch (error) {
    console.error('Admin Stats Error:', error);
    return res.status(500).json({ success: false, message: 'Failed to compute admin statistics.' });
  }
});

// GET all registered users
router.get('/users', async (req, res) => {
  try {
    const isConnected = getIsMySqlConnected();

    if (isConnected) {
      const pool = getPool();
      const [users] = await pool.query('SELECT id, name, email, phone, role, created_at FROM users ORDER BY id DESC');
      return res.json({ success: true, count: users.length, users });
    } else {
      const users = memoryDb.users.map(({ password, ...u }) => u);
      return res.json({ success: true, count: users.length, users });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch user list.' });
  }
});

// Update user role
router.put('/users/:id/role', async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ success: false, message: 'Invalid role.' });
    }

    const isConnected = getIsMySqlConnected();

    if (isConnected) {
      const pool = getPool();
      await pool.query('UPDATE users SET role = ? WHERE id = ?', [role, id]);
      return res.json({ success: true, message: `User role updated to ${role}.` });
    } else {
      const user = memoryDb.users.find(u => u.id === parseInt(id));
      if (user) {
        user.role = role;
        return res.json({ success: true, message: `User role updated to ${role}.` });
      }
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to update user role.' });
  }
});

// Update order fulfillment status
router.put('/orders/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { orderStatus } = req.body;
    const isConnected = getIsMySqlConnected();

    if (isConnected) {
      const pool = getPool();
      await pool.query('UPDATE orders SET order_status = ? WHERE id = ?', [orderStatus, id]);
      return res.json({ success: true, message: `Order status updated to ${orderStatus}.` });
    } else {
      const order = memoryDb.orders.find(o => o.id === parseInt(id));
      if (order) {
        order.order_status = orderStatus;
        return res.json({ success: true, message: `Order status updated to ${orderStatus}.` });
      }
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to update order status.' });
  }
});

export default router;
