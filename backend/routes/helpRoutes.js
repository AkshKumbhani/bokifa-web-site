import express from 'express';
import { getPool, getIsMySqlConnected, memoryDb } from '../config/db.js';

const router = express.Router();

/**
 * @route POST /api/help
 * @desc  Submit a new Need Help / Complaint message from Contact page
 */
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message fields are required.'
      });
    }

    const isConnected = getIsMySqlConnected();

    if (isConnected) {
      const pool = getPool();
      const [result] = await pool.query(
        'INSERT INTO help_messages (name, email, phone, message, status) VALUES (?, ?, ?, ?, ?)',
        [name.trim(), email.trim(), phone ? phone.trim() : '', message.trim(), 'Pending']
      );

      return res.status(201).json({
        success: true,
        message: 'Help request submitted successfully! Support will contact you shortly.',
        data: {
          id: result.insertId,
          name: name.trim(),
          email: email.trim(),
          phone: phone ? phone.trim() : '',
          message: message.trim(),
          status: 'Pending',
          created_at: new Date()
        }
      });
    } else {
      const newMessage = {
        id: (memoryDb.help_messages ? memoryDb.help_messages.length : 0) + 1,
        name: name.trim(),
        email: email.trim(),
        phone: phone ? phone.trim() : '',
        message: message.trim(),
        status: 'Pending',
        created_at: new Date()
      };

      if (!memoryDb.help_messages) {
        memoryDb.help_messages = [];
      }
      memoryDb.help_messages.unshift(newMessage);

      return res.status(201).json({
        success: true,
        message: 'Help request submitted successfully! Support will contact you shortly.',
        data: newMessage
      });
    }
  } catch (error) {
    console.error('Error saving help message:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to submit help request. Please try again.'
    });
  }
});

/**
 * @route GET /api/help/all
 * @desc  Get all Need Help / Complaints messages for Admin Panel
 */
router.get('/all', async (req, res) => {
  try {
    const isConnected = getIsMySqlConnected();

    if (isConnected) {
      const pool = getPool();
      const [rows] = await pool.query('SELECT * FROM help_messages ORDER BY id DESC');
      return res.json({ success: true, count: rows.length, messages: rows });
    } else {
      const messages = memoryDb.help_messages || [];
      return res.json({ success: true, count: messages.length, messages });
    }
  } catch (error) {
    console.error('Error fetching help messages:', error);
    return res.status(500).json({ success: false, message: 'Failed to retrieve help messages.' });
  }
});

/**
 * @route PUT /api/help/:id/status
 * @desc  Update status of a help message (Pending, In Progress, Resolved)
 */
router.put('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['Pending', 'In Progress', 'Resolved'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value.' });
    }

    const isConnected = getIsMySqlConnected();

    if (isConnected) {
      const pool = getPool();
      await pool.query('UPDATE help_messages SET status = ? WHERE id = ?', [status, id]);
      return res.json({ success: true, message: `Status updated to ${status}.` });
    } else {
      const msg = (memoryDb.help_messages || []).find(m => m.id === parseInt(id));
      if (msg) {
        msg.status = status;
        return res.json({ success: true, message: `Status updated to ${status}.` });
      }
      return res.status(404).json({ success: false, message: 'Help message not found.' });
    }
  } catch (error) {
    console.error('Error updating status:', error);
    return res.status(500).json({ success: false, message: 'Failed to update status.' });
  }
});

/**
 * @route DELETE /api/help/:id
 * @desc  Delete a help message
 */
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const isConnected = getIsMySqlConnected();

    if (isConnected) {
      const pool = getPool();
      await pool.query('DELETE FROM help_messages WHERE id = ?', [id]);
      return res.json({ success: true, message: 'Help message deleted successfully.' });
    } else {
      if (memoryDb.help_messages) {
        memoryDb.help_messages = memoryDb.help_messages.filter(m => m.id !== parseInt(id));
      }
      return res.json({ success: true, message: 'Help message deleted successfully.' });
    }
  } catch (error) {
    console.error('Error deleting help message:', error);
    return res.status(500).json({ success: false, message: 'Failed to delete message.' });
  }
});

export default router;
