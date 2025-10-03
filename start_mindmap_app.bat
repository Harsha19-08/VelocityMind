@echo off
echo Starting AI-Powered Mind Map Generator...
echo.

echo 1. Starting Backend API Server...
start "Backend API" cmd /k "cd /d \"%~dp0\" && python api_server.py"

echo 2. Waiting for backend to start...
timeout /t 3 /nobreak >nul

echo 3. Starting Frontend React App...
start "Frontend React" cmd /k "cd /d \"%~dp0\" && npm run dev"

echo.
echo Both servers are starting...
echo Backend: http://localhost:8000
echo Frontend: http://localhost:5173
echo.
echo Please wait for both servers to fully load, then open http://localhost:5173 in your browser
echo.
pause