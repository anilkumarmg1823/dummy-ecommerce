# Premium Watch E-commerce Website

A beautiful, premium watch e-commerce website built with React, Vite, and Tailwind CSS, featuring a contact form with SQLite database integration.

## Project Structure

```
├── frontend/          # React frontend application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── backend/           # Express backend server
│   ├── server.js
│   ├── package.json
│   └── contacts.db    # SQLite database (created automatically)
└── README.md
```

## Features

- 🎨 Premium landing page design with hero section, featured products, and testimonials
- 📝 Contact form with validation (Name, Email, Phone, Message)
- 💾 SQLite database for storing contact submissions
- 🚀 Fast development with Vite
- 📱 Fully responsive design
- ✨ Smooth animations and transitions

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, React Router
- **Backend**: Node.js, Express
- **Database**: SQLite

## Installation

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Start the Backend Server

In one terminal, navigate to the backend directory and start the server:
```bash
cd backend
npm start
```

The server will run on `http://localhost:5000`

### Start the Frontend Development Server

In another terminal, navigate to the frontend directory and start the dev server:
```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

- `POST /api/contact` - Submit contact form
  - Body: `{ name, email, phone, message }`
  - Returns: `{ success: boolean, message: string }`

- `GET /api/contact` - Get all contact submissions (optional)

## Database Schema

The `contacts` table has the following structure:
- `id` (INTEGER PRIMARY KEY)
- `name` (TEXT)
- `email` (TEXT)
- `phone` (TEXT)
- `message` (TEXT)
- `created_at` (DATETIME)

The database file (`contacts.db`) is created automatically in the `backend` directory when you first run the server.

## Development

The project uses:
- Vite for fast development and building
- Tailwind CSS for styling
- React Router for navigation
- Axios for API calls
- SQLite3 for database operations

## License

MIT
