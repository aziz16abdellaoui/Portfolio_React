# Heroku Deployment Commands - Run these step by step

# 1. Login to Heroku (this will open browser)
heroku login

# 2. Create a new Heroku app (replace 'your-app-name' with your desired name)
# App names must be unique across all Heroku apps globally
# Good examples: aziz-portfolio-2024, mohamed-aziz-dev, aziz-fullstack-portfolio
heroku create your-app-name

# 3. Set environment variables for production
heroku config:set GENERATE_SOURCEMAP=false
heroku config:set CI=false

# 4. Add git remote (if not automatically added)
heroku git:remote -a your-app-name

# 5. Deploy your code
git add .
git commit -m "Deploy portfolio to Heroku"
git push heroku main

# 6. Open your live app
heroku open

# Optional: View logs if there are issues
heroku logs --tail