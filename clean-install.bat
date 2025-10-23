@echo off
echo 🧹 Limpando cache e reinstalando dependências...
echo.

echo 🗑️ Removendo node_modules e package-lock.json...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del package-lock.json

echo.
echo 📦 Reinstalando dependências...
npm install

echo.
echo ✅ Limpeza concluída!
echo.
echo 🚀 Para executar:
echo    npm run dev
echo.
pause
