# URL Shortening Service (Bitly Clone)

A complete, production-ready Full Stack URL Shortening Service built with React, Node.js, Express.js, and MySQL.

## Features

- **Create Short URLs**: Paste any long URL to generate a unique short link.
- **Redirection**: Instant redirection from the short URL to the original destination.
- **Analytics & Stats**: Track total clicks and creation date for each shortened URL.
- **Dashboard Management**: View, search, edit, and delete your created URLs in a modern, responsive table.
- **Clipboard Integration**: Easily copy short URLs to your clipboard.
- **Modern UI**: Clean and beautiful interface using Tailwind CSS and React Icons.
- **RESTful API**: Standardized backend API with proper error handling and status codes.

## Folder Structure

```
url-shortener/
├── backend/                  # Node.js + Express Backend
│   ├── config/               # Database connection (MySQL)
│   ├── controllers/          # Business logic & routing handlers
│   ├── middleware/           # Express middlewares (error handling)
│   ├── models/               # MySQL queries (urlModel)
│   ├── routes/               # API endpoint definitions
│   ├── server.js             # Entry point
│   ├── .env.example          # Example environment variables
│   └── package.json          # Backend dependencies
├── frontend/                 # React + Vite Frontend
│   ├── src/
│   │   ├── components/       # Reusable UI components (Navbar)
│   │   ├── pages/            # Page views (Home, ManageUrls, Stats)
│   │   ├── App.jsx           # Main App component with Routing
│   │   ├── index.css         # Tailwind base styles
│   │   └── main.jsx          # React entry point
│   ├── tailwind.config.js    # Tailwind configuration
│   ├── postcss.config.js     # PostCSS configuration
│   └── package.json          # Frontend dependencies
├── schema.sql                # MySQL database schema setup
└── README.md                 # Project documentation
```

## Installation & Setup

### Prerequisites
- Node.js (v16+)
- MySQL Server

### 1. Database Setup
1. Create a MySQL database (e.g., `url_shortener`).
2. Run the provided `schema.sql` file in your MySQL environment to create the required tables:
   ```sql
   mysql -u root -p < schema.sql
   ```

### 2. Backend Setup
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and fill in your database credentials:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=url_shortener
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

## API Documentation

### URL Endpoints
- **POST `/api/url`**: Create a new short URL. Expects `{ originalUrl }`.
- **GET `/api/url`**: Get all URLs.
- **GET `/api/url/:id/stats`**: Get statistics for a specific URL ID.
- **PUT `/api/url/:id`**: Update the original URL. Expects `{ originalUrl }`.
- **DELETE `/api/url/:id`**: Delete a URL.

### Redirect Endpoint
- **GET `/:shortCode`**: Redirects to the `originalUrl` and increments the click count.

## Technologies Used
- **Frontend**: React, Vite, React Router, Tailwind CSS, Axios, React Icons, React Toastify
- **Backend**: Node.js, Express.js, MySQL2 (Promises), Nanoid, CORS, Dotenv

---
*Built as a scalable full-stack application demonstrating modern web development practices.*
