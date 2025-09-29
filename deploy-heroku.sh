#!/bin/bash

# Heroku Deployment Script for Portfolio
echo "🚀 Starting Heroku deployment process..."

# Check if Heroku CLI is installed
if ! command -v heroku &> /dev/null; then
    echo "❌ Heroku CLI is not installed. Please install it first."
    echo "📥 Download from: https://devcenter.heroku.com/articles/heroku-cli"
    exit 1
fi

# Login to Heroku
echo "🔐 Logging into Heroku..."
heroku login

# Create Heroku app (replace 'your-portfolio-name' with desired name)
read -p "Enter your desired Heroku app name: " app_name
echo "📱 Creating Heroku app: $app_name"
heroku create $app_name

# Set environment variables for production optimization
echo "⚙️ Setting environment variables..."
heroku config:set GENERATE_SOURCEMAP=false --app $app_name
heroku config:set CI=false --app $app_name

# Add Heroku git remote
heroku git:remote -a $app_name

# Deploy to Heroku
echo "🚀 Deploying to Heroku..."
git add .
git commit -m "Deploy optimized portfolio to Heroku - $(date)"
git push heroku main

# Open the deployed app
echo "🎉 Deployment complete! Opening your portfolio..."
heroku open --app $app_name

echo "✅ Portfolio successfully deployed to Heroku!"
echo "🌐 Your portfolio is now live at: https://$app_name.herokuapp.com"