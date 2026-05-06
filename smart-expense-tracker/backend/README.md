# 💰 Smart Expense Tracker

A full-stack MERN application to track income and expenses with beautiful charts, filters, dark mode, and CSV export.

## 📁 Project Structure

```
smart-expense-tracker/
├── backend/          # Node.js + Express + MongoDB API
└── frontend/         # React + Vite + Tailwind CSS
```

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB (local) or a MongoDB Atlas account

---

### 1. Setup Backend

```bash
cd backend
npm install
```

Create/edit `.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/smart-expense-tracker
JWT_SECRET=supersecretjwtkey123456789
JWT_EXPIRE=30d
```

Seed sample data:
```bash
npm run seed
```

Start the server:
```bash
npm run dev
```

The API runs at: `http://localhost:5000`

---

### 2. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

The app runs at: `http://localhost:3000`

---

## 🧪 Demo Account

After running `npm run seed` in the backend:

| Field    | Value              |
|----------|--------------------|
| Email    | demo@example.com   |
| Password | password123        |

---

## ✨ Features

- 🔐 JWT Authentication (register/login)
- 📊 Dashboard with stat cards and charts
- 💳 Add, Edit, Delete transactions
- 🔍 Filter by date, category, type + search
- 📈 Pie chart (categories) + Bar chart (monthly)
- 🌙 Dark / Light mode toggle
- 📥 CSV export
- ⚠️ Budget limit warning
- 📱 Mobile responsive with sidebar drawer

## 🔑 API Endpoints

| Method | Endpoint                   | Description         |
|--------|----------------------------|---------------------|
| POST   | /api/auth/register         | Register user       |
| POST   | /api/auth/login            | Login user          |
| GET    | /api/auth/me               | Get current user    |
| PUT    | /api/auth/budget           | Update budget limit |
| GET    | /api/transactions          | Get all (filtered)  |
| GET    | /api/transactions/summary  | Get stats + charts  |
| POST   | /api/transactions          | Create transaction  |
| PUT    | /api/transactions/:id      | Update transaction  |
| DELETE | /api/transactions/:id      | Delete transaction  |
