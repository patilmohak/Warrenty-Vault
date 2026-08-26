# WarrantyVault — Simple MERN Warranty Tracker

WarrantyVault is a clean, modern, dark-themed web application built with the **MERN Stack** (MongoDB, Express.js, React, Node.js) to store purchased products and manage warranty lifecycles.

It allows users to monitor active warranties, receive advance warnings for items expiring soon, and view past expired warranties through an intuitive SaaS-inspired dashboard.

---

## 🚀 Technologies Used

- **Frontend**: React (JavaScript, JSX, standard CSS, React Router v6)
- **Backend**: Node.js & Express.js REST API
- **Database**: MongoDB & Mongoose ODM
- **Communication**: Native `fetch()` API calls (Frontend ↔ Express ↔ MongoDB)

> **Student Note**: Built strictly using core MERN technologies without complex external state libraries, heavy frameworks, or unnecessary abstraction layers.

---

## 🌟 Key Features

1. **Live Dashboard & Metrics**:
   - **Total Products** registered in your vault.
   - **Active Warranties** (more than 30 days remaining).
   - **Expiring Soon** (expiring within the next 30 days).
   - **Expired Warranties** (passed expiry date).
   - Real-time calculations derived directly from MongoDB records.
   
2. **Product Management (Full CRUD)**:
   - **Add Product**: Form with date validation (ensures expiry date is not before purchase date).
   - **View All Products**: Responsive cards showing category, purchase date, expiry date, and status badges.
   - **Product Details View**: Dynamic status banner displaying exact days remaining or days since expiry, plus serial numbers, purchase store, and custom notes.
   - **Edit Product**: Update any product details or extend warranty expiration.
   - **Delete Product**: Safe deletion with confirmation modal.

3. **Search & Status Filtering**:
   - Instant search by **Product Name** or **Brand**.
   - Filter tabs: `All`, `Active`, `Expiring Soon`, and `Expired`.

4. **Dynamic Warranty Calculation**:
   - Warranty status is computed dynamically in real-time based on the current date and `warrantyExpiry`. No stale statuses stored in the database!

---

## 📁 Project Structure

```text
WarrentyVault/
├── server/                       # Backend (Node.js & Express)
│   ├── config/
│   │   └── db.js                 # MongoDB connection using Mongoose
│   ├── models/
│   │   └── Product.js            # Product Schema & validation rules
│   ├── controllers/
│   │   └── productController.js  # CRUD controller functions
│   ├── routes/
│   │   └── productRoutes.js      # REST API route endpoints
│   ├── seed.js                   # Development sample data seeder
│   ├── server.js                 # Express server configuration
│   ├── .env                      # Environment variables
│   └── package.json
│
├── client/                       # Frontend (React & Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx       # Navigation sidebar (responsive)
│   │   │   ├── StatCard.jsx      # Dashboard metric card
│   │   │   ├── StatusBadge.jsx   # Status indicator badge
│   │   │   ├── ProductCard.jsx   # Product summary card
│   │   │   └── EmptyState.jsx    # Empty state UI handler
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx     # Dashboard overview page
│   │   │   ├── Products.jsx      # Product listing, search & filter
│   │   │   ├── AddProduct.jsx    # New product registration form
│   │   │   ├── ProductDetails.jsx# Detailed product warranty view
│   │   │   └── EditProduct.jsx   # Product edit form
│   │   ├── utils/
│   │   │   └── warrantyUtils.js  # Date formatting & status calculation
│   │   ├── App.jsx               # Route definitions & layout shell
│   │   ├── main.jsx              # React DOM entry point
│   │   └── index.css             # Dark modern CSS design system
│   ├── vite.config.js            # Vite configuration with API proxy
│   └── package.json
│
└── README.md
```

---

## 🛠️ How to Setup and Run

### 1. Prerequisites
- **Node.js** (v18 or higher recommended)
- **MongoDB** running locally (`mongodb://127.0.0.1:27017`) or a MongoDB Atlas connection string.

---

### 2. Backend Setup
1. Open a terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install server dependencies:
   ```bash
   npm install
   ```
3. Configure your `.env` file (one is provided by default):
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/warrantyvault
   ```
4. *(Optional)* Seed sample data for testing:
   ```bash
   npm run seed
   ```
5. Start the Express server:
   ```bash
   npm start
   ```
   The backend API will run at **`http://localhost:5000`**.

---

### 3. Frontend Setup
1. Open a second terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install client dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
4. Open your browser at **`http://localhost:5173`**.

---

## 📡 REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/products` | Retrieve all registered products (newest first) |
| `GET` | `/api/products/:id` | Retrieve single product details by ID |
| `POST` | `/api/products` | Add a new product to MongoDB |
| `PUT` | `/api/products/:id` | Update an existing product by ID |
| `DELETE` | `/api/products/:id` | Delete a specific product by ID |

---

## 🛡️ Warranty Status Rules

- **Active**: `warrantyExpiry` is **more than 30 days** in the future.
- **Expiring Soon**: `warrantyExpiry` is **between 0 and 30 days** in the future.
- **Expired**: `warrantyExpiry` is **in the past**.
