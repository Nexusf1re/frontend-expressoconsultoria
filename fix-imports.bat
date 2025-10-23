@echo off
echo 🔧 Corrigindo problemas de importação...
echo.

echo 🗑️ Limpando cache do Vite...
if exist node_modules\.vite rmdir /s /q node_modules\.vite

echo.
echo 📦 Reinstalando dependências...
npm install

echo.
echo ✅ Correções aplicadas!
echo.
echo 🚀 Para executar:
echo    npm run dev
echo.
echo 💡 Se ainda houver problemas, limpe o cache do navegador (Ctrl+Shift+R)
echo.
pause
