@echo off
cd /d "%~dp0"
echo.
echo ============================================
echo  ATLANTE CRISI MONDIALI - AVVIO WINDOWS
echo ============================================
echo.

if not exist package.json (
  echo ERRORE: package.json non trovato.
  echo Apri questo file dalla cartella principale del progetto.
  echo Se vedi un'altra cartella chiamata atlante-crisi-mondiali, entra dentro quella.
  echo.
  pause
  exit /b 1
)

echo Controllo Node.js e npm...
node -v
npm.cmd -v

echo.
echo Installazione dipendenze...
call npm.cmd install
if errorlevel 1 (
  echo.
  echo ERRORE durante npm install.
  echo Prova ad aprire Prompt dei comandi e rieseguire questo file.
  pause
  exit /b 1
)

echo.
echo Avvio sito in locale...
echo Quando compare l'indirizzo, apri http://localhost:5173/
echo.
call npm.cmd run dev
pause
