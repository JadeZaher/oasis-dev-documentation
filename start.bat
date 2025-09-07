@echo off
echo Starting OASIS API Web Client...
echo.
echo Installing dependencies...
pip install -r requirements.txt
echo.
echo Starting Flask application...
echo The web client will be available at: http://localhost:5000
echo Press Ctrl+C to stop the server
echo.
python app.py
pause
