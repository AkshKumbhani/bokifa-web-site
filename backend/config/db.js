import mysql from 'mysql2/promise';

// DB Config options (Default XAMPP MySQL settings)
const dbConfig = {
  host: process.env.DB_HOST || '127.0.0.1',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'bokifa_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

let pool = null;
let isMySqlConnected = false;

// Initial sample products with valid working Shopify CDN book covers
// Initial sample products with valid working Shopify CDN book covers
const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "A Short History Of Nearly Everything",
    price: 29.95,
    oldPrice: 35.00,
    author: "Bill Bryson",
    category: "Non-Fiction",
    rating: 4.9,
    stock: 45,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_15.jpg?v=1728615410&width=520",
    description: "A Short History Of Nearly Everything explores the fascinating history of scientific discovery and human knowledge."
  },
  {
    id: 2,
    name: "Complete Set Of 7 Books: 30 Days To Better English",
    price: 49.95,
    oldPrice: 60.00,
    author: "Norman Lewis",
    category: "Fiction",
    rating: 4.8,
    stock: 30,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_7.jpg?v=1728615154&width=520",
    description: "Complete 7 book box set collection taking you through an epic story across 30 days."
  },
  {
    id: 3,
    name: "Love In The Time Of Cholera",
    price: 27.95,
    oldPrice: 32.99,
    author: "Gabriel García Márquez",
    category: "Fiction",
    rating: 5.0,
    stock: 25,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_9.jpg?v=1728615231&width=520",
    description: "Gabriel García Márquez's masterpiece of love, passion, and enduring devotion across decades."
  },
  {
    id: 4,
    name: "One Hundred Years Of Solitude",
    price: 29.95,
    oldPrice: 35.00,
    author: "Gabriel García Márquez",
    category: "Fiction",
    rating: 4.9,
    stock: 40,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_4.jpg?v=1728615048&width=520",
    description: "The monumental tale of the Buendía family and the mythical town of Macondo."
  },
  {
    id: 5,
    name: "The Brief Wondrous Life Of Oscar Wao",
    price: 31.95,
    oldPrice: 37.64,
    author: "Junot Díaz",
    category: "Fiction",
    rating: 4.7,
    stock: 20,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_27.jpg?v=1728615792&width=520",
    description: "Junot Díaz's Pulitzer Prize-winning novel following the life of Oscar in New Jersey."
  },
  {
    id: 6,
    name: "The Girl With The Dragon Tattoo",
    price: 29.95,
    oldPrice: 35.23,
    author: "Stieg Larsson",
    category: "Fiction",
    rating: 4.8,
    stock: 35,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_19.jpg?v=1728615539&width=520",
    description: "Stieg Larsson's gripping thriller featuring investigative journalist Mikael Blomkvist."
  },
  {
    id: 7,
    name: "The World According To Garp",
    price: 29.95,
    oldPrice: 35.23,
    author: "John Irving",
    category: "Fiction",
    rating: 4.6,
    stock: 15,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_25.jpg?v=1728615733&width=520",
    description: "John Irving's comic masterpiece following the extraordinary life of T.S. Garp."
  },
  {
    id: 8,
    name: "The Wind-Up Bird Chronicle",
    price: 29.95,
    oldPrice: 35.23,
    author: "Haruki Murakami",
    category: "Fiction",
    rating: 4.9,
    stock: 28,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_13.jpg?v=1728615379&width=520",
    description: "Haruki Murakami's mesmerizing journey into a surreal underworld beneath Tokyo."
  },
  {
    id: 9,
    name: "The Unbearable Lightness Of Being",
    price: 29.95,
    oldPrice: 35.23,
    author: "Milan Kundera",
    category: "Fiction",
    rating: 4.7,
    stock: 19,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_23.jpg?v=1728615657&width=520",
    description: "Milan Kundera's story of love, politics, and existential choices."
  },
  {
    id: 10,
    name: "The Shadow Of The Wind",
    price: 29.95,
    oldPrice: 35.23,
    author: "Carlos Ruiz Zafón",
    category: "Fiction",
    rating: 5.0,
    stock: 33,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_8.jpg?v=1728615197&width=520",
    description: "Carlos Ruiz Zafón's atmospheric Gothic mystery set in post-war Barcelona."
  },
  {
    id: 11,
    name: "The Seven Husbands Of Evelyn Hugo",
    price: 29.95,
    oldPrice: 35.23,
    author: "Taylor Jenkins Reid",
    category: "Fiction",
    rating: 4.9,
    stock: 50,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_28.jpg?v=1728615853&width=520",
    description: "Taylor Jenkins Reid's captivating novel about Hollywood legend Evelyn Hugo."
  },
  {
    id: 12,
    name: "The Housemaid",
    price: 29.95,
    oldPrice: 35.23,
    author: "Freida McFadden",
    category: "Mystery",
    rating: 4.8,
    stock: 42,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_24.jpg?v=1728615695&width=520",
    description: "Freida McFadden's mind-bending psychological thriller."
  },
  {
    id: 13,
    name: "A Prayer For Owen Meany",
    price: 29.95,
    oldPrice: 35.23,
    author: "John Irving",
    category: "Fiction",
    rating: 4.8,
    stock: 22,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_26.jpg?v=1728615762&width=520",
    description: "John Irving's classic novel examining friendship, destiny, and faith."
  },
  {
    id: 14,
    name: "All The Light We Cannot See",
    price: 239.95,
    oldPrice: 282.29,
    author: "Anthony Doerr",
    category: "Fiction",
    rating: 4.9,
    stock: 0,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_18.jpg?v=1728615507&width=520",
    description: "Anthony Doerr's Pulitzer Prize-winning novel about World War II."
  },
  {
    id: 15,
    name: "Extremely Loud And Incredibly Close",
    price: 259.95,
    oldPrice: 305.82,
    author: "Jonathan Safran Foer",
    category: "Fiction",
    rating: 4.6,
    stock: 14,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_30.jpg?v=1728615904&width=520",
    description: "Jonathan Safran Foer's moving tale of a young boy searching NYC."
  },
  {
    id: 16,
    name: "The Curious Incident Of The Dog",
    price: 349.95,
    oldPrice: 411.70,
    author: "Mark Haddon",
    category: "Mystery",
    rating: 4.7,
    stock: 18,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_3.jpg?v=1728615010&width=520",
    description: "Mark Haddon's poignant murder mystery investigated by a 15-year-old amateur detective."
  },
  {
    id: 17,
    name: "The Elegance Of The Hedgehog",
    price: 359.95,
    oldPrice: 423.47,
    author: "Muriel Barbery",
    category: "Fiction",
    rating: 4.8,
    stock: 25,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_22.jpg?v=1728615626&width=520",
    description: "Muriel Barbery's enchanting novel set in a Paris apartment building."
  },
  {
    id: 18,
    name: "Harry Potter And The Sorcerer's Stone",
    price: 269.95,
    oldPrice: 317.58,
    author: "J.K. Rowling",
    category: "Fantasy",
    rating: 5.0,
    stock: 60,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_11.jpg?v=1728615321&width=520",
    description: "J.K. Rowling's legendary fantasy adventure launching the wizarding world."
  },
  {
    id: 19,
    name: "Memoirs Of A Geisha",
    price: 289.95,
    oldPrice: 341.11,
    author: "Arthur Golden",
    category: "Fiction",
    rating: 4.9,
    stock: 30,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_2.jpg?v=1728614778&width=520",
    description: "Arthur Golden's masterpiece following Sayuri's life as a geisha in Kyoto."
  },
  {
    id: 20,
    name: "Scattershot: Life, Music, Elton",
    price: 309.95,
    oldPrice: 364.64,
    author: "Bernie Taupin",
    category: "Biography",
    rating: 4.7,
    stock: 16,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_29.jpg?v=1728615878&width=520",
    description: "Bernie Taupin's candid memoir about his legendary music partnership."
  },
  {
    id: 21,
    name: "The Catcher In The Rye",
    price: 329.95,
    oldPrice: 388.17,
    author: "J.D. Salinger",
    category: "Fiction",
    rating: 4.8,
    stock: 35,
    image: "https://ap-bokifa.myshopify.com/cdn/shop/files/bo_pro_17.jpg?v=1728615478&width=520",
    description: "J.D. Salinger's classic coming-of-age story of Holden Caulfield."
  }
];

// Memory DB Fallback
export const memoryDb = {
  users: [
    {
      id: 1,
      name: 'System Admin',
      email: 'admin@bokifa.com',
      phone: '9876543210',
      password: '$2a$10$wI/zK5oX/76.543210987uG1k/H3k6k/O1l0.6K7qW8l9.0123456',
      role: 'admin',
      created_at: new Date()
    },
    {
      id: 2,
      name: 'Aksh Kumbhani',
      email: 'akshkumbhani3@gmail.com',
      phone: '9876543211',
      password: '$2a$10$wI/zK5oX/76.543210987uG1k/H3k6k/O1l0.6K7qW8l9.0123456',
      role: 'admin',
      created_at: new Date()
    },
    {
      id: 3,
      name: 'Demo Customer',
      email: 'user@bokifa.com',
      phone: '9123456789',
      password: '$2a$10$wI/zK5oX/76.543210987uG1k/H3k6k/O1l0.6K7qW8l9.0123456',
      role: 'user',
      created_at: new Date()
    }
  ],
  products: [...INITIAL_PRODUCTS],
  orders: [],
  payments: [],
  help_messages: [
    {
      id: 1,
      name: "Sarah Jenkins",
      email: "sarah.j@example.com",
      phone: "+1 (555) 234-5678",
      message: "Need help tracking my book shipment order #BK-9482. Has it been dispatched?",
      status: "Pending",
      created_at: new Date(Date.now() - 3600000 * 2)
    },
    {
      id: 2,
      name: "Michael Ross",
      email: "mross@techfirm.com",
      phone: "+1 (555) 876-5432",
      message: "I am having trouble applying the 50% discount promo code during checkout on fiction books.",
      status: "In Progress",
      created_at: new Date(Date.now() - 3600000 * 24)
    },
    {
      id: 3,
      name: "Emily Clark",
      email: "emily.clark@gmail.com",
      phone: "+1 (555) 345-6789",
      message: "Received damaged outer box on my last delivery. Requesting replacement for 'Love In The Time Of Cholera'.",
      status: "Pending",
      created_at: new Date(Date.now() - 3600000 * 5)
    }
  ],
  settings: {
    announcement: "All books at least 50% off list prices every day · Free shipping over $100",
    contactEmail: "support@bokifa.com",
    contactPhone: "+1 (800) 250-8833",
    contactAddress: "785 15th Street, Office 478, New York, NY 10011",
    footerNotice: "© 2026 Bokifa Bookshop Inc. All rights reserved."
  }
};

export async function initDb() {
  try {
    const rootConn = await mysql.createConnection({
      host: dbConfig.host,
      port: dbConfig.port,
      user: dbConfig.user,
      password: dbConfig.password
    });

    await rootConn.query(`CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\`;`);
    await rootConn.end();

    pool = mysql.createPool(dbConfig);
    isMySqlConnected = true;
    console.log(`[MySQL] Connected to XAMPP database "${dbConfig.database}"`);

    // Create Tables
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        phone VARCHAR(20) NOT NULL,
        password VARCHAR(255) NOT NULL,
        role ENUM('user', 'admin') DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB;
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        price DECIMAL(10,2) NOT NULL,
        oldPrice DECIMAL(10,2),
        author VARCHAR(100),
        category VARCHAR(50),
        rating DECIMAL(3,1) DEFAULT 5.0,
        stock INT DEFAULT 50,
        image VARCHAR(500),
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB;
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_number VARCHAR(50) UNIQUE NOT NULL,
        user_id INT,
        customer_name VARCHAR(100),
        customer_email VARCHAR(100),
        customer_phone VARCHAR(20),
        shipping_address TEXT,
        total_amount DECIMAL(10,2) NOT NULL,
        payment_status VARCHAR(50) DEFAULT 'Paid',
        order_status VARCHAR(50) DEFAULT 'Processing',
        items JSON,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB;
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS payments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        transaction_id VARCHAR(100) UNIQUE NOT NULL,
        order_id VARCHAR(100) NOT NULL,
        amount DECIMAL(10,2) NOT NULL,
        payment_method VARCHAR(50) NOT NULL,
        status VARCHAR(50) DEFAULT 'SUCCESS',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB;
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS help_messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL,
        phone VARCHAR(30),
        message TEXT NOT NULL,
        status ENUM('Pending', 'In Progress', 'Resolved') DEFAULT 'Pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB;
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS settings (
        id INT PRIMARY KEY DEFAULT 1,
        announcement VARCHAR(500),
        contact_email VARCHAR(100),
        contact_phone VARCHAR(50),
        contact_address TEXT,
        footer_notice TEXT
      ) ENGINE=InnoDB;
    `);

    // Reset/seed products with clean valid CDN image URLs
    await pool.query('DELETE FROM products');
    for (const p of INITIAL_PRODUCTS) {
      await pool.query(
        'INSERT INTO products (name, price, oldPrice, author, category, rating, stock, image, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [p.name, p.price, p.oldPrice, p.author, p.category, p.rating, p.stock, p.image, p.description]
      );
    }

    // Seed Admin Users
    const [existingUsers] = await pool.query('SELECT * FROM users WHERE email = ?', ['admin@bokifa.com']);
    if (existingUsers.length === 0) {
      await pool.query(
        'INSERT INTO users (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)',
        ['System Admin', 'admin@bokifa.com', '9876543210', '$2a$10$wI/zK5oX/76.543210987uG1k/H3k6k/O1l0.6K7qW8l9.0123456', 'admin']
      );
    }
    const [existingAksh] = await pool.query('SELECT * FROM users WHERE email = ?', ['akshkumbhani3@gmail.com']);
    if (existingAksh.length === 0) {
      await pool.query(
        'INSERT INTO users (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)',
        ['Aksh Kumbhani', 'akshkumbhani3@gmail.com', '9876543211', '$2a$10$wI/zK5oX/76.543210987uG1k/H3k6k/O1l0.6K7qW8l9.0123456', 'admin']
      );
    }

  } catch (err) {
    console.warn(`[MySQL Notice] XAMPP Connection Notice: ${err.message}. Memory DB Active.`);
    isMySqlConnected = false;
  }
}

export function getPool() {
  return pool;
}

export function getIsMySqlConnected() {
  return isMySqlConnected;
}
