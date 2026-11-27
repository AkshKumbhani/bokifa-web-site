import express from 'express';
import { getPool, getIsMySqlConnected, memoryDb } from '../config/db.js';

const router = express.Router();

// GET all products with filtering & search
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    const isConnected = getIsMySqlConnected();

    if (isConnected) {
      const pool = getPool();
      let query = 'SELECT * FROM products WHERE 1=1';
      const params = [];

      if (category && category !== 'All') {
        query += ' AND category = ?';
        params.push(category);
      }

      if (search) {
        query += ' AND (name LIKE ? OR author LIKE ? OR category LIKE ?)';
        params.push(`%${search}%`, `%${search}%`, `%${search}%`);
      }

      query += ' ORDER BY id DESC';
      const [rows] = await pool.query(query, params);
      return res.json({ success: true, count: rows.length, products: rows });
    } else {
      let filtered = [...memoryDb.products];
      if (category && category !== 'All') {
        filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
      }
      if (search) {
        const q = search.toLowerCase();
        filtered = filtered.filter(p =>
          p.name.toLowerCase().includes(q) ||
          p.author.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      }
      return res.json({ success: true, count: filtered.length, products: filtered });
    }
  } catch (error) {
    console.error('Fetch Products Error:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch products.' });
  }
});

// GET single product by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const isConnected = getIsMySqlConnected();

    if (isConnected) {
      const pool = getPool();
      const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
      if (rows.length === 0) return res.status(404).json({ success: false, message: 'Product not found.' });
      return res.json({ success: true, product: rows[0] });
    } else {
      const prod = memoryDb.products.find(p => p.id === parseInt(id));
      if (!prod) return res.status(404).json({ success: false, message: 'Product not found.' });
      return res.json({ success: true, product: prod });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch product.' });
  }
});

// POST Add new product (Admin)
router.post('/', async (req, res) => {
  try {
    const { name, price, oldPrice, author, category, stock, image, description } = req.body;

    if (!name || !price) {
      return res.status(400).json({ success: false, message: 'Product name and price are required.' });
    }

    const isConnected = getIsMySqlConnected();

    if (isConnected) {
      const pool = getPool();
      const [result] = await pool.query(
        'INSERT INTO products (name, price, oldPrice, author, category, stock, image, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [name, price, oldPrice || null, author || 'Bokifa', category || 'General', stock || 50, image || 'https://ap-bokifa.myshopify.com/cdn/shop/files/product-1.jpg', description || '']
      );
      return res.status(201).json({ success: true, message: 'Product added successfully!', id: result.insertId });
    } else {
      const newProd = {
        id: memoryDb.products.length + 1,
        name,
        price: parseFloat(price),
        oldPrice: oldPrice ? parseFloat(oldPrice) : null,
        author: author || 'Bokifa',
        category: category || 'General',
        rating: 5.0,
        stock: stock ? parseInt(stock) : 50,
        image: image || 'https://ap-bokifa.myshopify.com/cdn/shop/files/product-1.jpg',
        description: description || ''
      };
      memoryDb.products.unshift(newProd);
      return res.status(201).json({ success: true, message: 'Product added successfully!', product: newProd });
    }
  } catch (error) {
    console.error('Create Product Error:', error);
    return res.status(500).json({ success: false, message: 'Failed to add product.' });
  }
});

// PUT Update product (Admin)
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, oldPrice, author, category, stock, image, description } = req.body;
    const isConnected = getIsMySqlConnected();

    if (isConnected) {
      const pool = getPool();
      await pool.query(
        'UPDATE products SET name=?, price=?, oldPrice=?, author=?, category=?, stock=?, image=?, description=? WHERE id=?',
        [name, price, oldPrice, author, category, stock, image, description, id]
      );
      return res.json({ success: true, message: 'Product updated successfully.' });
    } else {
      const idx = memoryDb.products.findIndex(p => p.id === parseInt(id));
      if (idx !== -1) {
        memoryDb.products[idx] = { ...memoryDb.products[idx], ...req.body };
        return res.json({ success: true, message: 'Product updated successfully.' });
      }
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to update product.' });
  }
});

// DELETE product (Admin)
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const isConnected = getIsMySqlConnected();

    if (isConnected) {
      const pool = getPool();
      await pool.query('DELETE FROM products WHERE id = ?', [id]);
      return res.json({ success: true, message: 'Product deleted successfully.' });
    } else {
      memoryDb.products = memoryDb.products.filter(p => p.id !== parseInt(id));
      return res.json({ success: true, message: 'Product deleted successfully.' });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to delete product.' });
  }
});

export default router;
