#!/bin/bash

# ReWearth Quick Deploy Script
# This script helps you deploy ReWearth to Railway + Vercel

echo "🌱 ReWearth Deployment Helper"
echo "=============================="
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit - ReWearth project"
    echo "✅ Git repository initialized"
else
    echo "✅ Git repository already exists"
fi

echo ""
echo "📋 Deployment Checklist:"
echo ""
echo "1. Database (Supabase)"
echo "   → Go to: https://supabase.com"
echo "   → Create new project"
echo "   → Copy DATABASE_URL"
echo ""
echo "2. Backend (Railway)"
echo "   → Go to: https://railway.app"
echo "   → Deploy from GitHub"
echo "   → Add DATABASE_URL environment variable"
echo ""
echo "3. Frontend (Vercel)"
echo "   → Go to: https://vercel.com"
echo "   → Import GitHub repository"
echo "   → Add VITE_API_URL environment variable"
echo ""

read -p "Have you pushed your code to GitHub? (y/n) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "✅ Great! Continue with the deployment platforms"
else
    echo "📤 Push your code to GitHub first:"
    echo "   git remote add origin https://github.com/yourusername/rewearth.git"
    echo "   git branch -M main"
    echo "   git push -u origin main"
fi

echo ""
echo "📖 For detailed instructions, see DEPLOY_NOW.md"
echo "🚀 Happy deploying!"