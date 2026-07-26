# Avinash Cosmetics — Full Stack E-commerce Application

A responsive full-stack e-commerce web app for a cosmetics brand, built with
**React (Vite)**, **Node.js / Express**, and **MySQL**. Converted from an
original static HTML/CSS/JS site into a full MERN-style (MySQL instead of Mongo)
stack application — same visual design, now with real backend-powered
functionality.

> Great for a resume/project entry such as:
> "Developed a responsive full stack ecommerce web application using HTML, CSS,
> JavaScript, React, Node.js, Express.js, and MySQL."

---

## ✨ Features

- 🛍️ Product catalog (Skincare, Makeup, Hair Care, Nails) served from a MySQL database via REST API
- 🔎 Search products by name
- 👤 User registration & login with JWT authentication (passwords hashed with bcrypt)
- 🛒 Persistent server-side cart (add / update quantity / remove / clear)
- 📦 Checkout flow that converts a cart into an order, with order history per user
- ✉️ Working contact form that stores submissions in the database
- 📱 Fully responsive design — identical look & feel to the original static site
- 🔐 Protected routes on the frontend (Cart, Checkout, Orders require login)
- 🧩 Clean separation of concerns: `backend/` (API) and `frontend/` (React SPA)

---

## 🗂️ Project Structure

```
cosmetics-store/
├── backend/
│   ├── config/db.js            # MySQL connection pool
│   ├── controllers/            # Route handler logic
│   ├── middleware/authMiddleware.js
│   ├── routes/                 # Express routers
│   ├── schema.sql               # Database tables
│   ├── seed.sql                 # Sample product data (matches original site)
│   ├── server.js                 # App entry point
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── public/images/            # Product & brand images (placeholders included)
    ├── src/
    │   ├── api/axios.js          # Configured axios instance (adds JWT header)
    │   ├── context/               # AuthContext, CartContext
    │   ├── components/            # Navbar, Footer, ProductCard, ProductGrid, etc.
    │   ├── pages/                  # Home, Shop, Skincare, Makeup, HairCare,
    │   │                            About, Contact, Login, Register, Cart,
    │   │                            Checkout, Orders
    │   ├── style.css               # Your ORIGINAL stylesheet, unchanged
    │   ├── App.jsx                  # Routes
    │   └── main.jsx                  # App bootstrap
    ├── package.json
    └── .env.example
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 18+ and npm
- MySQL 8+ (or MariaDB) running locally or accessible remotely

### 2. Set up the database
```bash
mysql -u root -p < backend/schema.sql
mysql -u root -p cosmetics_store < backend/seed.sql
```

### 3. Configure and run the backend
```bash
cd backend
cp .env.example .env
# edit .env with your MySQL credentials and a strong JWT_SECRET
npm install
npm run dev        # starts on http://localhost:5000 (requires nodemon, included in devDependencies)
# or: npm start
```

### 4. Configure and run the frontend
```bash
cd frontend
cp .env.example .env
# VITE_API_URL should point to your backend, e.g. http://localhost:5000/api
npm install
npm run dev         # starts on http://localhost:5173
```

Open **http://localhost:5173** in your browser. Register a new account, browse
products, add items to your cart, and place an order to see the full flow.

---

## 🖼️ About the images

No image assets were included in the original upload, so this project ships
with generated placeholder images (`frontend/public/images/`) so nothing looks
broken out of the box. Simply drop your real product photos, logo, and
favicon into that folder using the **same filenames** (e.g. `n1.png`, `s1.jpg`,
`logo.png`) to replace them — no code changes required.

---

## 🔑 API Overview

| Method | Endpoint                | Auth | Description                          |
|--------|--------------------------|------|---------------------------------------|
| POST   | `/api/auth/register`    | –    | Create a new account                  |
| POST   | `/api/auth/login`       | –    | Log in, returns JWT                   |
| GET    | `/api/auth/me`          | ✅    | Get current user profile              |
| GET    | `/api/products`         | –    | List products (filters: category, search, trending, popular) |
| GET    | `/api/products/:id`     | –    | Get a single product                  |
| POST   | `/api/products`         | ✅ Admin | Create a product                  |
| PUT    | `/api/products/:id`     | ✅ Admin | Update a product                  |
| DELETE | `/api/products/:id`     | ✅ Admin | Delete a product                  |
| GET    | `/api/cart`             | ✅    | Get current user's cart               |
| POST   | `/api/cart`             | ✅    | Add item to cart                      |
| PUT    | `/api/cart/:cartItemId` | ✅    | Update item quantity                  |
| DELETE | `/api/cart/:cartItemId` | ✅    | Remove item from cart                 |
| DELETE | `/api/cart`             | ✅    | Clear cart                            |
| POST   | `/api/orders`           | ✅    | Place an order from the current cart  |
| GET    | `/api/orders`           | ✅    | Get logged-in user's order history    |
| GET    | `/api/orders/:id`       | ✅    | Get a single order                    |
| POST   | `/api/contact`          | –    | Submit the contact form               |

To make a user an **admin**, run:
```sql
UPDATE users SET role = 'admin' WHERE email = 'you@example.com';
```

---

## 🧱 Tech Stack

- **Frontend:** React 18, React Router 6, Vite, Axios
- **Backend:** Node.js, Express.js
- **Database:** MySQL (via `mysql2`)
- **Auth:** JWT (`jsonwebtoken`) + `bcryptjs` password hashing

---

## 📌 Possible Next Steps (nice additions for extra resume credit)

- Add product image upload (Multer + cloud storage)
- Add an admin dashboard UI for managing products/orders
- Add payment gateway integration (Razorpay/Stripe test mode)
- Add product reviews & ratings
- Add pagination and category filters in the UI
- Write automated tests (Jest + Supertest for backend, React Testing Library for frontend)
- Dockerize the app (docker-compose with MySQL + backend + frontend)

---

Built on top of the original Avinash Cosmetics static site design — CSS is
100% unchanged, only extended with new rules for login/cart/checkout pages.
