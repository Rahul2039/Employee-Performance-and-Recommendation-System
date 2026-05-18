# AI-Based Employee Performance Analytics System

A full-stack MERN application for managing employee performance and getting AI recommendations using OpenRouter.

## Features
- **Frontend**: React, Vite, Lucide React, Glassmorphism UI
- **Backend**: Node.js, Express, MongoDB
- **AI Integration**: OpenRouter API
- **Auth**: JWT & bcrypt

## How to Run Locally

### 1. Database & AI Config
Make sure you have a `backend/.env` file:
```env
PORT=5000
MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_jwt_secret
OPENROUTER_API_KEY=your_openrouter_api_key
```

### 2. Start Application
Double-click `start.bat` on Windows to launch both the backend and frontend simultaneously. 

Or manually:
- **Backend**: `cd backend && npm install && node server.js`
- **Frontend**: `cd frontend && npm install && npm run dev`
