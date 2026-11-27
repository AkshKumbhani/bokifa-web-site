# 📚 Bokifa — Modern E-Commerce Bookshop & Admin Dashboard

An enterprise-ready, full-stack online bookstore web application featuring a customer-facing storefront, interactive administrative control panel, RESTful API backend, and interactive Swagger API documentation.

---

## 🌟 Highlights & Key Features

### 🛍️ Customer Storefront
- **Modern Homepage:** Responsive hero slider, promo highlights, stats marquee, and featured book releases.
- **Product Catalog & Filters:** Browse book collections by genre (Fiction, Mystery, Technology, Biography, etc.), keyword search, and real-time sorting.
- **Interactive Cart & Drawer:** Seamless slide-out cart drawer and dedicated cart page with real-time subtotal and free shipping progress.
- **Quick View Modal:** Preview book synopsis and add to cart without navigating away from the page.
- **Customer Wishlist:** Save favorite books with responsive navigation badges.
- **Checkout Experience:** Multi-step shipping and payment processing simulation (Card, UPI, Netbanking, COD).
- **Customer Support & Inquiries:** Dedicated "Need Help?" contact page that stores messages directly into the database.

### 🛡️ Administrative Control Panel (`/admin`)
- **Full Mobile & Desktop Responsiveness:** Collapsible off-canvas navigation drawer with backdrop on mobile/tablet, optimized for all screen sizes.
- **Live Performance Dashboard:** Real-time revenue analytics, total sales orders, catalog count, and customer metrics with growth trends.
- **Comprehensive Pagination System:** Standardized pagination controls across all administrative tables (Products, Orders, Users, Complaints, Wishlist) with customizable items per page.
- **Real-Time Search & Multi-Filters:** Instant search by title, author, customer name, email, order ID, and filter tabs with live counters.
- **Product Management (CRUD):** Add, edit, preview cover images, and delete book titles.
- **Order Fulfillment Tracking:** Update shipment status (Processing, Shipped, Delivered, Cancelled).
- **Role-Based Access Control:** Promote customers to administrators or demote roles with confirmation guards.
- **Customer Support Inbox:** Review, manage status (Pending, In Progress, Resolved), and reply directly to customer inquiries.
- **Storefront Settings:** Live customization of the top announcement banner, contact info, and legal notices with real-time preview.
- **Interactive Tooltip System:** Accessible tooltips on action buttons, status pills, and navigation icons.

### ⚙️ Backend Architecture & Database
- **Express.js RESTful API:** Modular routes for authentication, catalog, orders, payments, admin, and settings.
- **MySQL Integration with Fallback:** Connects to MySQL/XAMPP with automatic fallback to an in-memory database if MySQL is inactive.
- **Interactive Swagger Documentation:** Built-in Swagger UI available at `/api-docs` to test all API endpoints.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, React Router v7, Vite 8, Modern CSS (Responsive Design System) |
| **Backend** | Node.js, Express.js, CORS, Dotenv |
| **Database** | MySQL (mysql2/promise) + In-Memory Fallback Engine |
| **Security** | JSON Web Tokens (JWT), Bcrypt.js password hashing |
| **API Docs** | Swagger UI (`swagger-ui-express`) |

---

## 🚀 Quick Start Guide

### 1. Project Directory Structure (Fullstack Monorepo)

```text
bokifa-web-site/
├── frontend/             # React 19 + Vite 8 frontend app
│   ├── src/
│   ├── public/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/              # Node.js + Express + MySQL API
│   ├── config/
│   ├── routes/
│   ├── server.js
│   ├── swagger_output.json
│   └── package.json
├── .gitignore
├── package.json          # Root scripts to orchestrate frontend & backend
└── README.md
```

### 2. Run the Application

From the root directory:

```bash
# 1. Start the React Frontend client (Runs on http://localhost:5173)
npm run dev

# 2. In a second terminal, start the Backend API (Runs on http://localhost:5000)
npm run server

# 3. Build frontend for production
npm run build
```

### 2. Start Backend API Server

```bash
# From the project root
npm run server
```
- API will start on: `http://localhost:5000`
- Swagger Documentation will be accessible at: `http://localhost:5000/api-docs`

### 3. Start Frontend Dev Server

```bash
# In a new terminal window
npm run dev
```
- Storefront will launch at: `http://localhost:5173`
- Admin Panel will be available at: `http://localhost:5173/admin`

---

## 🔑 Default Credentials

| Role | Email | Password |
|---|---|---|
| **Administrator** | `admin@bokifa.com` | `admin123` |
| **Demo Customer** | `user@bokifa.com` | `user123` |

---

## 📦 Production Build

```bash
# Build the production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## 📄 License
This project is licensed under the MIT License.
