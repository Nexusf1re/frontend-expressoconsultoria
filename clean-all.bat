@echo off
echo 🧹 Limpeza completa do projeto...
echo.

echo 🗑️ Removendo node_modules...
if exist node_modules rmdir /s /q node_modules

echo 🗑️ Removendo package-lock.json...
if exist package-lock.json del package-lock.json

echo 🗑️ Removendo cache do Vite...
if exist node_modules\.vite rmdir /s /q node_modules\.vite

echo 🗑️ Removendo dist...
if exist dist rmdir /s /q dist

echo.
echo 📦 Reinstalando dependências...
npm install

echo.
echo ✅ Limpeza completa concluída!
echo.
echo 🚀 Para executar:
echo    npm run dev
echo.
echo 💡 Dica: Limpe também o cache do navegador (Ctrl+Shift+R)
echo.
pause
