#!/bin/bash

# Futures Trading Journal Startup Script

echo "🚀 Starting Futures Trading Journal..."
echo ""

# Check if streamlit is installed
if ! command -v streamlit &> /dev/null; then
    if ! python3 -m streamlit --version &> /dev/null; then
        echo "❌ Streamlit is not installed. Installing requirements..."
        pip3 install -r requirements.txt
    fi
fi

echo "📊 Opening Trading Journal in your browser..."
echo ""
echo "💡 Tips:"
echo "   - Press Ctrl+C to stop the server"
echo "   - Default URL: http://localhost:8501"
echo "   - Your data is stored in: trading_journal.db"
echo ""

# Start the app
python3 -m streamlit run app.py

