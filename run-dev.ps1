# Script khởi chạy đồng thời Frontend và Backend cho RollyProject
Write-Host "=================================================" -ForegroundColor Cyan
Write-Host "🚀 Đang khởi động Rolly F&B AI Training Platform..." -ForegroundColor Cyan
Write-Host "=================================================" -ForegroundColor Cyan

$rootDir = Split-Path -Parent $MyInvocation.MyCommand.Path

# 1. Chạy Backend trong cửa sổ PowerShell mới
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$rootDir\backend'; Write-Host '--- ROLLY BACKEND (FastAPI - Port 8000) ---' -ForegroundColor Green; uv run uvicorn app.main:app --reload --port 8000"

# 2. Chạy Frontend trong cửa sổ PowerShell mới
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$rootDir\frontend'; Write-Host '--- ROLLY FRONTEND (Next.js - Port 3000) ---' -ForegroundColor Cyan; npm run dev"

Write-Host "✅ Đã mở 2 cửa sổ chạy riêng cho Backend và Frontend!" -ForegroundColor Green
Write-Host "👉 Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "👉 Backend Docs: http://localhost:8000/docs" -ForegroundColor White
