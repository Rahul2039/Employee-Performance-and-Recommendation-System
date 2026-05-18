@echo off
echo Starting Employee Performance System...

echo Starting Backend Server...
cd backend
start cmd /k "npm install && node server.js"
cd ..

echo Starting Frontend Server...
cd frontend
start cmd /k "npm install && npm run dev"
cd ..

echo Both servers are starting up in new windows!
echo Once the frontend is ready, open your browser to http://localhost:5173
pause
