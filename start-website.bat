@echo off
cd /d "%~dp0"
echo Starting ESJEC Racing Platform...
echo Open http://localhost:4173 in your browser.
echo Close this window to stop the server.
npm run preview -- --port 4173 --open
