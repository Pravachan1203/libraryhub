# LibraryHub - Digital Library Management System

A full-stack library management system with user authentication, book management, and web scraping capabilities.

## Quick Setup

### Backend Setup

1. Go to server folder
2. Run: npm install
3. Add MongoDB URL to .env file (MONGO_URI=mongodb://localhost:27017/library_db) in server and JWT_SECRET too
4. Run: node app.js
5. Create admin user: node createAdmin.js

### Frontend Setup

1. Go to client folder
2. Run: npm install
3. Run: npm run dev

### Access the Application

- **Frontend**: `http://localhost:5173`
- **Backend**: `http://localhost:4000`

## Features

- **User Authentication**: Signup/Login with JWT
- **Book Management**: Add, edit, delete books (Admin only)
- **Reading Lists**: Save books to personal reading list (Students)
- **Web Scraping**: Fetch books from Open Library (Admin only)
- **Search & Filter**: Find books by title, author, category

## Default Admin Account

- **Email**: `admin@library.com`
- **Password**: `admin123`

## Technologies

- **Backend**: Node.js, Express, MongoDB, JWT
- **Frontend**: React, Tailwind CSS, React Router
- **Database**: MongoDB
