import express from 'express';
import { getPool, getIsMySqlConnected, memoryDb } from '../config/db.js';

const router = express.Router();

// Create new order
router.post('/', async (req, res) => {
  try {
    const { userId, customerName, customerEmail, customerPhone, shippingAddress, items, totalAmount, paymentMethod, transactionId } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Cart items cannot be empty.' });
    }

    if (!customerEmail || !customerPhone) {
      return res.status(400).json({ success: false, message: 'Customer email and phone number are required.' });
    }

    const orderNumber = 'BOKIFA-ORD-' + Math.floor(100000 + Math.random() * 900000);
    const isConnected = getIsMySqlConnected();

    if (isConnected) {
      const pool = getPool();
      const [result] = await pool.query(
        'INSERT INTO orders (order_number, user_id, customer_name, customer_email, customer_phone, shipping_address, total_amount, payment_status, order_status, items) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [
          orderNumber,
          userId || null,
          customerName || 'Customer',
          customerEmail,
          customerPhone,
          typeof shippingAddress === 'object' ? JSON.stringify(shippingAddress) : (shippingAddress || ''),
          totalAmount,
          'Paid',
          'Processing',
          JSON.stringify(items)
        ]
      );

      return res.status(201).json({
        success: true,
        message: 'Order placed successfully!',
        orderNumber,
        orderId: result.insertId,
        transactionId
      });
    } else {
      const newOrder = {
        id: memoryDb.orders.length + 1,
        order_number: orderNumber,
        user_id: userId || null,
        customer_name: customerName || 'Customer',
        customer_email: customerEmail,
        customer_phone: customerPhone,
        shipping_address: shippingAddress,
        total_amount: totalAmount,
        payment_status: 'Paid',
        order_status: 'Processing',
        items,
        created_at: new Date()
      };

      memoryDb.orders.unshift(newOrder);

      return res.status(201).json({
        success: true,
        message: 'Order placed successfully!',
        orderNumber,
        orderId: newOrder.id,
        transactionId
      });
    }
  } catch (error) {
    console.error('Create Order Error:', error);
    return res.status(500).json({ success: false, message: 'Failed to record order.' });
  }
});

// GET all orders (Admin / User filtered)
router.get('/', async (req, res) => {
  try {
    const { userId } = req.query;
    const isConnected = getIsMySqlConnected();

    if (isConnected) {
      const pool = getPool();
      let query = 'SELECT * FROM orders';
      const params = [];

      if (userId) {
        query += ' WHERE user_id = ?';
        params.push(userId);
      }

      query += ' ORDER BY id DESC';
      const [rows] = await pool.query(query, params);
      return res.json({ success: true, count: rows.length, orders: rows });
    } else {
      let result = [...memoryDb.orders];
      if (userId) {
        result = result.filter(o => o.user_id === parseInt(userId));
      }
      return res.json({ success: true, count: result.length, orders: result });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to retrieve orders.' });
  }
});

export default router;
