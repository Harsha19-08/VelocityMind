@echo off
echo Starting AI Research Assistant with PDF Chat Integration...
echo.

echo Installing Python dependencies...
pip install -r requirements_api.txt

echo.
echo Starting FastAPI backend server...
start "API Server" cmd /k "python api_server.py"

echo.
echo Waiting for backend to start...
timeout /t 3 /nobreak > nul

echo Starting React frontend...
start "React App" cmd /k "npm run dev"

echo.
echo ========================================
echo  AI Research Assistant is starting...
echo ========================================
echo  Frontend: http://localhost:5173
echo  Backend API: http://localhost:8000
echo ========================================
echo.
echo Both servers are starting in separate windows.
echo You can close this window once both are running.
pause