#!/bin/bash

# 🚀 Nutrition AI Health Dashboard - Setup Script
# Run this to quickly set up the project

set -e

echo "🎯 Nutrition Health AI - Setup Script"
echo "======================================"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Are you in the frontend directory?"
    exit 1
fi

echo "✅ Found frontend directory"
echo ""

# Step 1: Install dependencies
echo "📦 Installing dependencies..."
npm install
echo "✅ Dependencies installed"
echo ""

# Step 2: Create .env file
echo "🔐 Setting up environment variables..."
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "✅ Created .env file from .env.example"
    echo ""
    echo "⚠️  IMPORTANT: Edit .env and add your OpenAI API key (optional):"
    echo "   REACT_APP_OPENAI_API_KEY=sk-xxx..."
    echo ""
else
    echo "✅ .env file already exists"
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit .env to add OpenAI API key (optional)"
echo "2. Run: npm start"
echo "3. Open: http://localhost:3000"
echo ""
echo "📖 For integration with backend, see INTEGRATION_GUIDE.md"
