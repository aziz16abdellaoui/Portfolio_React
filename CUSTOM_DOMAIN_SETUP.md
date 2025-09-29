# Custom Domain Setup Guide: mohamedazizabdellaoui.dev

## Current Situation
- ✅ Heroku app: `aziz-portfolio-2024`
- ✅ Live at: `https://aziz-portfolio-2024-a7e2efac6d7e.herokuapp.com/`
- 🎯 Goal: Connect to `mohamedazizabdellaoui.dev`

## Option 1: Using Heroku's Paid SSL (Recommended)

### Step 1: Upgrade to Paid Dyno (Required for Custom Domains with SSL)
```bash
# Upgrade to Hobby dyno ($7/month) - required for custom domains
heroku ps:scale web=1:hobby --app aziz-portfolio-2024
```

### Step 2: Add Domain After Upgrade
```bash
# Add your domain
heroku domains:add mohamedazizabdellaoui.dev --app aziz-portfolio-2024
heroku domains:add www.mohamedazizabdellaoui.dev --app aziz-portfolio-2024
```

### Step 3: Get DNS Target
```bash
# Get the DNS target from Heroku
heroku domains --app aziz-portfolio-2024
```

## Option 2: Using Cloudflare (Free SSL)

### Step 1: Set up Cloudflare
1. Go to [Cloudflare.com](https://cloudflare.com)
2. Add your domain `mohamedazizabdellaoui.dev`
3. Cloudflare will scan your DNS records

### Step 2: Update Name.com DNS Settings
In your Name.com dashboard:
1. Go to DNS settings for `mohamedazizabdellaoui.dev`
2. Change nameservers to Cloudflare's nameservers:
   - `claire.ns.cloudflare.com`
   - `walt.ns.cloudflare.com`
   (Cloudflare will provide the exact ones)

### Step 3: Configure Cloudflare DNS
Add these DNS records in Cloudflare:
```
Type: CNAME
Name: @
Target: aziz-portfolio-2024-a7e2efac6d7e.herokuapp.com
Proxied: YES (orange cloud)

Type: CNAME  
Name: www
Target: aziz-portfolio-2024-a7e2efac6d7e.herokuapp.com
Proxied: YES (orange cloud)
```

## Option 3: Direct DNS Setup (Name.com) - HTTP Only

### In Name.com DNS Settings:
```
Type: CNAME
Host: www
Answer: aziz-portfolio-2024-a7e2efac6d7e.herokuapp.com
TTL: 300

Type: URL Redirect (if available)
From: mohamedazizabdellaoui.dev  
To: https://www.mohamedazizabdellaoui.dev
```

## Recommended Approach: Cloudflare (Option 2)

### Why Cloudflare?
- ✅ **Free SSL certificate**
- ✅ **CDN for faster loading**
- ✅ **DDoS protection**
- ✅ **Works with Heroku free tier**
- ✅ **Analytics and optimization**

### Steps to implement:
1. **Sign up for Cloudflare** (free account)
2. **Add your domain** to Cloudflare
3. **Update Name.com nameservers** to Cloudflare's
4. **Configure DNS records** as shown above
5. **Enable SSL/TLS** in Cloudflare (Full mode)

## After DNS Setup (24-48 hours propagation)

Your portfolio will be available at:
- ✅ `https://mohamedazizabdellaoui.dev`
- ✅ `https://www.mohamedazizabdellaoui.dev`
- ✅ SSL certificate (HTTPS) enabled
- ✅ Professional custom domain

## Testing Your Setup

```bash
# Test DNS propagation
nslookup mohamedazizabdellaoui.dev
nslookup www.mohamedazizabdellaoui.dev

# Test in browser
curl -I https://mohamedazizabdellaoui.dev
```

---

## Quick Start: Choose Your Method

**For Students/Free:** Use **Option 2 (Cloudflare)** ← Recommended
**For Professional:** Use **Option 1 (Heroku Paid)** 
**Basic Setup:** Use **Option 3 (Direct DNS)**

Which option would you like to pursue?