@echo off
cd /d "%~dp0"
if not exist node_modules call npm install
echo Opening your portfolio. Keep this window open while you look at it.
call npx vite preview --port 4174 --open
pause
