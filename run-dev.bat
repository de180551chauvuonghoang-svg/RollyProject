@echo off
title Rolly Project Launcher
echo =================================================
echo Dang khoi dong Rolly FE va BE...
echo =================================================

start "Rolly Backend (FastAPI - Port 8000)" cmd /k "cd /d "%~dp0backend" && uv run uvicorn app.main:app --reload --port 8000"
start "Rolly Frontend (Next.js - Port 3000)" cmd /k "cd /d "%~dp0frontend" && npm run dev"

echo Da mo 2 cua so chay Backend va Frontend!
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:8000/docs
