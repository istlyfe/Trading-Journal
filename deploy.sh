#!/bin/bash

# Trading Journal Deployment Script
# This script helps deploy the application to Vercel

echo "🚀 Trading Journal Deployment Script"
echo "======================================"

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI not found. Installing..."
    npm install -g vercel
fi

# Check if user is logged in to Vercel
if ! vercel whoami &> /dev/null; then
    echo "🔐 Please log in to Vercel:"
    vercel login
fi

echo ""
echo "📋 Deployment Options:"
echo "1. Deploy Frontend only"
echo "2. Deploy Backend only"
echo "3. Deploy Both (Recommended)"
echo "4. Show deployment status"
echo "5. Exit"
echo ""

read -p "Choose an option (1-5): " choice

case $choice in
    1)
        echo "🎨 Deploying Frontend..."
        cd frontend
        vercel --prod
        ;;
    2)
        echo "⚙️  Deploying Backend..."
        cd backend
        vercel --prod
        ;;
    3)
        echo "🚀 Deploying Both Frontend and Backend..."
        
        echo "⚙️  Deploying Backend first..."
        cd backend
        BACKEND_URL=$(vercel --prod --yes | grep -o 'https://[^[:space:]]*')
        echo "Backend deployed to: $BACKEND_URL"
        
        echo "🎨 Deploying Frontend..."
        cd ../frontend
        vercel --prod --env NEXT_PUBLIC_API_URL="$BACKEND_URL/api"
        ;;
    4)
        echo "📊 Deployment Status:"
        vercel ls
        ;;
    5)
        echo "👋 Goodbye!"
        exit 0
        ;;
    *)
        echo "❌ Invalid option. Please choose 1-5."
        exit 1
        ;;
esac

echo ""
echo "✅ Deployment completed!"
echo ""
echo "📝 Next Steps:"
echo "1. Set up your PostgreSQL database (Supabase recommended)"
echo "2. Update environment variables in Vercel dashboard"
echo "3. Run database migrations"
echo "4. Test your deployment"
echo ""
echo "📚 For detailed instructions, see:"
echo "- QUICK_DEPLOY.md for quick setup"
echo "- DEPLOYMENT.md for comprehensive guide"
