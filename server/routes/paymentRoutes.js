import express from 'express';
import { getPool, getIsMySqlConnected, memoryDb } from '../config/db.js';

const router = express.Router();

/**
 * @route POST /api/payments/process
 * @desc  Process electronic payment (Card, UPI, Netbanking, COD)
 */
router.post('/process', async (req, res) => {
  try {
    const { orderId, amount, paymentMethod, cardDetails, upiId } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid transaction amount.' });
    }

    // Payment method validation logic
    if (paymentMethod === 'card') {
      const cleanCard = (cardDetails?.number || '').replace(/\s/g, '');
      if (cleanCard.length < 13 || cleanCard.length > 19) {
        return res.status(400).json({ success: false, message: 'Invalid card number format.' });
      }
      if (!cardDetails?.cvv || cardDetails.cvv.length < 3) {
        return res.status(400).json({ success: false, message: 'Invalid card security CVV code.' });
      }
    } else if (paymentMethod === 'upi') {
      if (!upiId || !upiId.includes('@')) {
        return res.status(400).json({ success: false, message: 'Invalid UPI ID format (e.g., user@upi).' });
      }
    }

    // Generate unique transaction identifier
    const transactionId = 'TXN_' + Date.now() + '_' + Math.floor(1000 + Math.random() * 9000);
    const isConnected = getIsMySqlConnected();

    if (isConnected) {
      const pool = getPool();
      await pool.query(
        'INSERT INTO payments (transaction_id, order_id, amount, payment_method, status) VALUES (?, ?, ?, ?, ?)',
        [transactionId, orderId || 'TEMP', amount, paymentMethod || 'card', 'SUCCESS']
      );
    } else {
      memoryDb.payments.push({
        id: memoryDb.payments.length + 1,
        transaction_id: transactionId,
        order_id: orderId || 'TEMP',
        amount,
        payment_method: paymentMethod || 'card',
        status: 'SUCCESS',
        created_at: new Date()
      });
    }

    return res.json({
      success: true,
      message: 'Payment processed successfully!',
      transactionId,
      status: 'SUCCESS',
      amount: parseFloat(amount),
      paymentMethod: paymentMethod || 'card',
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Payment Processing Error:', error);
    return res.status(500).json({ success: false, message: 'Payment authorization failed.' });
  }
});

export default router;
