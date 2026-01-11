@echo off
echo ========================================
echo Setting up Voice Call Web Interface
echo ========================================
echo.

cd voice-call-web

echo Installing dependencies...
call npm install

echo.
echo ========================================
echo Setup complete!
echo ========================================
echo.
echo To start the development server:
echo   cd voice-call-web
echo   npm run dev
echo.
echo To build for production:
echo   cd voice-call-web
echo   npm run build
echo.
echo To deploy to Vercel:
echo   cd voice-call-web
echo   npm install -g vercel
echo   vercel
echo.

pause
