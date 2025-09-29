# HEROKU APP CREATION - STEP BY STEP GUIDE

## What You Need to Put in Heroku

### 1. APP NAME (Choose One)
Your Heroku app name must be unique globally. Here are some suggestions:
- `aziz-portfolio-2024`
- `mohamed-aziz-dev`
- `aziz-fullstack-portfolio` 
- `abdellaoui-portfolio`
- `aziz-developer-portfolio`

### 2. COMMANDS TO RUN

Open your terminal/command prompt and run these commands ONE BY ONE:

```bash
# Step 1: Login to Heroku (this opens a browser)
heroku login

# Step 2: Create your app (replace 'aziz-portfolio-2024' with your chosen name)
heroku create aziz-portfolio-2024

# Step 3: Set production environment variables
heroku config:set GENERATE_SOURCEMAP=false --app aziz-portfolio-2024
heroku config:set CI=false --app aziz-portfolio-2024

# Step 4: Add Heroku as git remote
heroku git:remote -a aziz-portfolio-2024

# Step 5: Commit your changes
git add .
git commit -m "Deploy optimized portfolio to Heroku"

# Step 6: Deploy to Heroku
git push heroku main

# Step 7: Open your live website
heroku open --app aziz-portfolio-2024
```

### 3. HEROKU DASHBOARD SETTINGS

After creating the app, in your Heroku dashboard:

**Settings Tab:**
- App Name: `your-chosen-name`
- Region: United States or Europe (choose closest to your users)

**Config Vars (Environment Variables):**
- `GENERATE_SOURCEMAP`: `false`
- `CI`: `false`

**Buildpacks (Automatic):**
- Node.js (automatically detected)

### 4. DEPLOYMENT METHOD
- Choose: **Heroku Git** (using command line)
- Or: **GitHub** (connect your GitHub repository for automatic deploys)

### 5. AFTER DEPLOYMENT
Your app will be available at:
`https://your-app-name.herokuapp.com`

Example: `https://aziz-portfolio-2024.herokuapp.com`

### 6. TROUBLESHOOTING
If deployment fails, check logs:
```bash
heroku logs --tail --app your-app-name
```

---

## QUICK START (Copy & Paste)

1. Replace `YOUR_APP_NAME` with your chosen name
2. Run these commands:

```bash
heroku login
heroku create YOUR_APP_NAME
heroku config:set GENERATE_SOURCEMAP=false --app YOUR_APP_NAME
heroku config:set CI=false --app YOUR_APP_NAME
heroku git:remote -a YOUR_APP_NAME
git add .
git commit -m "Deploy portfolio to Heroku"
git push heroku main
heroku open --app YOUR_APP_NAME
```

That's it! Your portfolio will be live! 🚀