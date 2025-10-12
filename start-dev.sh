#!/bin/bash

echo "🚀 Starting Trading Journal Development Environment"
echo "================================================="

# Function to check if a port is in use
check_port() {
    local port=$1
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null ; then
        echo "✅ Port $port is available"
        return 0
    else
        echo "❌ Port $port is in use or unavailable"
        return 1
    fi
}

# Kill any existing processes on our ports
echo "🧹 Cleaning up existing processes..."
pkill -f "uvicorn app.main:app" 2>/dev/null || true
pkill -f "next dev" 2>/dev/null || true
sleep 2

# Check ports
echo "🔍 Checking ports..."
check_port 8000
BACKEND_PORT_OK=$?
check_port 3000
FRONTEND_PORT_OK=$?

if [ $BACKEND_PORT_OK -eq 0 ] && [ $FRONTEND_PORT_OK -eq 0 ]; then
    echo "✅ All ports are available"
else
    echo "❌ Some ports are occupied. Please free them up and try again."
    exit 1
fi

# Start backend
echo "🔧 Starting FastAPI backend on port 8000..."
cd backend
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!
cd ..

# Wait a moment for backend to start
sleep 3

# Start frontend
echo "⚛️  Starting Next.js frontend on port 3000..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo "================================================="
echo "🎉 Development servers started successfully!"
echo ""
echo "📡 Backend API:   http://localhost:8000"
echo "🌐 Frontend App:  http://localhost:3000"
echo "📚 API Docs:      http://localhost:8000/docs"
echo ""
echo "🔄 Both servers are running with hot reload enabled"
echo "📝 Press Ctrl+C to stop all servers"
echo "================================================="

# Wait for user interrupt
wait $BACKEND_PID $FRONTEND_PID
