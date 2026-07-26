# 📦 InVentra - Inventory Management System

A full-stack Inventory Management System built using the MERN Stack (MongoDB, Express.js, React.js, Node.js). The application provides separate Admin and Staff modules for efficient inventory management, billing, supplier management, and sales tracking.

---

## 📌 Features

### 👨‍💼 Admin Module

- Dashboard with inventory statistics
- Product Management
  - Add Product
  - Edit Product
  - Delete Product
  - View Products
- Supplier Management
- Purchase Management
- Inventory History
- Staff Management
- Low Stock Monitoring

---

### 👨‍💻 Staff Module

- Staff Dashboard
- Product View
- Create New Bill
- Shopping Cart
- QR Code Payment
- Invoice Generation
- Sales History
- Reports
- Profile Management

---

## 🚀 Tech Stack

### Frontend

- React.js
- React Router DOM
- Axios
- CSS (Inline Styling)

### Backend

- Node.js
- Express.js

### Database

- MongoDB
- Mongoose

### Other Libraries

- CORS
- dotenv
- react-qr-code

---

## 📂 Project Structure

```
InVentra
│
├── client
│   ├── admin
│   ├── staff
│   ├── layouts
│   ├── components
│   └── App.jsx
│
├── server
│   ├── config
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## 🔑 Main Functionalities

### Product Management

- Add Products
- Update Products
- Delete Products
- View Products

---

### Supplier Management

- Add Suppliers
- View Suppliers
- Purchase Tracking

---

### Billing System

- Create Bills
- Cart Management
- QR Code Payment
- Invoice Generation

---

### Inventory

- Automatic Stock Update
- Low Stock Detection
- Purchase Tracking

---

### Dashboard

Admin Dashboard

- Total Products
- Total Suppliers
- Total Purchases
- Low Stock Products
- Recent Inventory Activity

Staff Dashboard

- Total Products
- Low Stock Products
- Today's Bills
- Recent Bills

---

## 🛠 Installation

### Clone Repository

```bash
git clone https://github.com/DevarakondaAkshita/InVentra.git
```

---

### Install Backend

```bash
cd server
npm install
```

---

### Install Frontend

```bash
cd client
npm install
```

---

### Start Backend

```bash
npm start
```

or

```bash
nodemon server.js
```

---

### Start Frontend

```bash
npm run dev
```

---

## 🌐 Backend Runs On

```
http://localhost:5000
```

## 🌐 Frontend Runs On

```
http://localhost:5173
```

---

## 📡 REST APIs

### Products

```
GET     /api/product
POST    /api/product
PUT     /api/product/:id
DELETE  /api/product/:id
```

### Suppliers

```
GET
POST
PUT
DELETE
```

### Purchases

```
GET
POST
PUT
DELETE
```

### Sales

```
GET
POST
PUT
DELETE
```

### Dashboard

```
GET /api/dashboard
GET /api/staff/dashboard
```

---

## 💾 Database

MongoDB Collections

- Products
- Suppliers
- Purchases
- Sales
- Users

---

## 🎯 Future Enhancements

- JWT Authentication
- Role-Based Access Control
- Barcode Scanner Integration
- Product Search
- Email Invoice
- Excel Report Export
- Charts & Analytics
- Notifications
- Cloud Deployment

---

## 👩‍💻 Developed By

**Akshita Devarakonda**
**Eega Ankitha**
**Maisani Kaveri**

B.Tech CSE

Sreenidhi Institute of Science and Technology

---

## 📜 License

This project is developed for educational and learning purposes.