import express from 'express';
import { getPool, getIsMySqlConnected, memoryDb } from '../config/db.js';

const router = express.Router();

// GET store settings
router.get('/', async (req, res) => {
  try {
    const isConnected = getIsMySqlConnected();
    if (isConnected) {
      const pool = getPool();
      const [rows] = await pool.query('SELECT * FROM settings WHERE id = 1');
      if (rows.length > 0) {
        return res.json({
          success: true,
          settings: {
            announcement: rows[0].announcement,
            contactEmail: rows[0].contact_email,
            contactPhone: rows[0].contact_phone,
            contactAddress: rows[0].contact_address,
            footerNotice: rows[0].footer_notice
          }
        });
      }
    }
    return res.json({ success: true, settings: memoryDb.settings });
  } catch (error) {
    return res.json({ success: true, settings: memoryDb.settings });
  }
});

// UPDATE store settings (Admin)
router.put('/', async (req, res) => {
  try {
    const { announcement, contactEmail, contactPhone, contactAddress, footerNotice } = req.body;
    const isConnected = getIsMySqlConnected();

    if (isConnected) {
      const pool = getPool();
      await pool.query(
        'INSERT INTO settings (id, announcement, contact_email, contact_phone, contact_address, footer_notice) VALUES (1, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE announcement=?, contact_email=?, contact_phone=?, contact_address=?, footer_notice=?',
        [announcement, contactEmail, contactPhone, contactAddress, footerNotice, announcement, contactEmail, contactPhone, contactAddress, footerNotice]
      );
    }

    memoryDb.settings = {
      announcement: announcement || memoryDb.settings.announcement,
      contactEmail: contactEmail || memoryDb.settings.contactEmail,
      contactPhone: contactPhone || memoryDb.settings.contactPhone,
      contactAddress: contactAddress || memoryDb.settings.contactAddress,
      footerNotice: footerNotice || memoryDb.settings.footerNotice
    };

    return res.json({ success: true, message: 'Store settings updated successfully!', settings: memoryDb.settings });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to update store settings.' });
  }
});

export default router;
