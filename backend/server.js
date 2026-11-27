import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import { initDb } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import settingRoutes from './routes/settingRoutes.js';
import helpRoutes from './routes/helpRoutes.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Load Swagger document
const swaggerDocument = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'swagger_output.json'), 'utf8')
);

// Serve Swagger UI at /api-docs and /api/docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Route Mounts - All APIs start with /api
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/settings', settingRoutes);
app.use('/api/help', helpRoutes);

// Healthcheck & root endpoint
app.get('/api', (req, res) => {
  res.json({
    message: 'Bokifa E-Commerce Backend Server Active',
    swagger: `http://localhost:${PORT}/api-docs`,
    timestamp: new Date()
  });
});

// Initialize database and start Express HTTP server
initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`=================================================`);
    console.log(`🚀 Bokifa Backend Running on: http://localhost:${PORT}`);
    console.log(`📚 Swagger API Docs Available at: http://localhost:${PORT}/api-docs`);
    console.log(`=================================================`);
  });
}).catch(err => {
  console.error('Fatal initialization error:', err);
});
