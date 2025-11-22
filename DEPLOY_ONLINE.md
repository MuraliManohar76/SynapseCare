# 🚀 Step-by-Step: Deploy Your Chatbot Online

This guide will walk you through deploying your Mental Health & Fitness chatbot to the internet for free.

---

## 📋 Prerequisites Checklist

Before starting, make sure you have:
- ✅ Your project code ready
- ✅ A GitHub account (free)
- ✅ Your code pushed to GitHub (see [GITHUB_SETUP.md](GITHUB_SETUP.md) if needed)
- ✅ Your Hugging Face API key (optional but recommended)

---

## 🎯 Option 1: Render.com (Easiest - Recommended)

**Free Tier**: ✅ Yes (with some limitations)
**Best For**: Beginners, easy setup

### Step 1: Sign Up for Render

1. Go to **[render.com](https://render.com)**
2. Click **"Get Started for Free"** or **"Sign Up"**
3. Sign up with:
   - GitHub account (recommended - easiest)
   - Or email address

### Step 2: Create New Web Service

1. Once logged in, click **"New +"** button (top right)
2. Select **"Web Service"**
3. You'll see two options:
   - **"Build and deploy from a Git repository"** ← Choose this
   - Or "Create a new web service from a Docker image"

### Step 3: Connect Your GitHub Repository

1. Click **"Connect account"** if you haven't connected GitHub yet
2. Authorize Render to access your repositories
3. Select your repository (e.g., `mental-health-chatbot`)
4. Click **"Connect"**

### Step 4: Configure Your Service

Fill in these settings:

**Name**: `mental-health-chatbot` (or any name you like)

**Region**: Choose closest to you (e.g., `Oregon (US West)`)

**Branch**: `main` (or `master` if that's your branch)

**Root Directory**: Leave empty (or `./` if needed)

**Runtime**: `Python 3`

**Build Command**: 
```
pip install -r requirements.txt
```

**Start Command**: 
```
gunicorn app:app
```

**Instance Type**: Select **"Free"** (if available)

### Step 5: Set Environment Variables (API Key)

1. Scroll down to **"Environment Variables"** section
2. Click **"Add Environment Variable"**
3. Add:
   - **Key**: `HUGGINGFACE_API_KEY`
   - **Value**: Paste your Hugging Face API key here
4. Click **"Add Environment Variable"** again to add:
   - **Key**: `FLASK_ENV`
   - **Value**: `production`

### Step 6: Deploy!

1. Scroll to bottom
2. Click **"Create Web Service"**
3. Wait for deployment (takes 2-5 minutes)
4. You'll see build logs - watch for any errors

### Step 7: Access Your Live App

Once deployment is complete:
- Your app will be live at: `https://your-app-name.onrender.com`
- Click the URL to open your chatbot!

**🎉 Congratulations! Your chatbot is now online!**

---

## 🎯 Option 2: Railway.app (Also Easy)

**Free Tier**: ✅ Yes ($5 free credit monthly)
**Best For**: Quick deployments, good performance

### Step 1: Sign Up

1. Go to **[railway.app](https://railway.app)**
2. Click **"Start a New Project"**
3. Sign up with GitHub (recommended)

### Step 2: Create New Project

1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. Select your repository
4. Railway will automatically detect it's a Python app

### Step 3: Configure Settings

Railway usually auto-detects, but verify:

**Build Command**: (usually auto-detected)
```
pip install -r requirements.txt
```

**Start Command**: 
```
gunicorn app:app
```

### Step 4: Set Environment Variables

1. Click on your project
2. Go to **"Variables"** tab
3. Click **"New Variable"**
4. Add:
   - **Name**: `HUGGINGFACE_API_KEY`
   - **Value**: Your API key
5. Click **"Add"**

### Step 5: Deploy

1. Railway will automatically deploy
2. Wait for build to complete (1-3 minutes)
3. Click **"Settings"** → **"Generate Domain"** to get your URL

**Your app is live!** 🎉

---

## 🎯 Option 3: Heroku (Traditional Option)

**Free Tier**: ❌ No longer available (but still popular)
**Cost**: ~$5-7/month for basic dyno

### Step 1: Install Heroku CLI

1. Download from: **[devcenter.heroku.com/articles/heroku-cli](https://devcenter.heroku.com/articles/heroku-cli)**
2. Install and verify:
   ```bash
   heroku --version
   ```

### Step 2: Login to Heroku

```bash
heroku login
```
This opens a browser for authentication.

### Step 3: Create Heroku App

```bash
cd C:\Users\mural\OneDrive\Desktop\chatbot_final
heroku create your-app-name
```
Replace `your-app-name` with your desired name (must be unique).

### Step 4: Set Environment Variables

```bash
heroku config:set HUGGINGFACE_API_KEY=your_api_key_here
heroku config:set FLASK_ENV=production
```

### Step 5: Deploy

```bash
git push heroku main
```

If your branch is `master`:
```bash
git push heroku master
```

### Step 6: Open Your App

```bash
heroku open
```

Or visit: `https://your-app-name.herokuapp.com`

---

## 🎯 Option 4: PythonAnywhere (Free Tier Available)

**Free Tier**: ✅ Yes (limited)
**Best For**: Learning, simple apps

### Step 1: Sign Up

1. Go to **[pythonanywhere.com](https://www.pythonanywhere.com)**
2. Click **"Pricing"** → **"Beginner"** (free)
3. Sign up for free account

### Step 2: Upload Files

1. Go to **"Files"** tab
2. Upload all your project files:
   - `app.py`
   - `requirements.txt`
   - `mental_health_responses.json`
   - `templates/` folder
   - `static/` folder

### Step 3: Install Dependencies

1. Go to **"Tasks"** tab
2. Open **"Bash"** console
3. Run:
   ```bash
   pip3.10 install --user -r requirements.txt
   ```

### Step 4: Configure Web App

1. Go to **"Web"** tab
2. Click **"Add a new web app"**
3. Choose **"Flask"** → **"Python 3.10"**
4. Set path: `/home/yourusername/chatbot_final/app.py`

### Step 5: Set Environment Variables

1. In **"Web"** tab, click **"WSGI configuration file"**
2. Find the section that loads your app
3. Add before `application = app`:
   ```python
   import os
   os.environ['HUGGINGFACE_API_KEY'] = 'your_api_key_here'
   ```

### Step 6: Reload Web App

1. Go back to **"Web"** tab
2. Click **"Reload"** button
3. Your app is live at: `yourusername.pythonanywhere.com`

---

## ✅ Verification Checklist

After deployment, test these:

- [ ] Website loads without errors
- [ ] Chatbot interface displays correctly
- [ ] Can type and send messages
- [ ] Bot responds (even without API key, should use canned responses)
- [ ] Physical health section works
- [ ] Daily tips load

---

## 🐛 Common Issues & Solutions

### Issue 1: "Application Error" or "Build Failed"

**Solution**:
- Check build logs on your hosting platform
- Verify `requirements.txt` has all dependencies
- Make sure Python version is 3.8+
- Check that `gunicorn` is in requirements.txt

### Issue 2: "API Key Not Working"

**Solution**:
- Verify environment variable name is exactly `HUGGINGFACE_API_KEY`
- Check for extra spaces in the API key
- Restart/redeploy your app after setting variables
- Remember: App works without API key (uses canned responses)

### Issue 3: "Port Already in Use"

**Solution**:
- This shouldn't happen on hosting platforms (they set PORT automatically)
- If testing locally, change port in `app.py`

### Issue 4: "Module Not Found"

**Solution**:
- Make sure `requirements.txt` includes all packages
- Check build logs to see which package failed
- Some platforms need `gunicorn` explicitly listed

### Issue 5: "Static Files Not Loading"

**Solution**:
- Verify `static/` and `templates/` folders are uploaded
- Check file paths in HTML (should use Flask's `url_for`)
- Clear browser cache

---

## 🔄 Updating Your Deployed App

When you make changes:

### Render/Railway (Auto-deploy)
1. Push changes to GitHub:
   ```bash
   git add .
   git commit -m "Your update message"
   git push
   ```
2. Platform automatically redeploys (usually takes 2-5 minutes)

### Heroku (Manual)
```bash
git add .
git commit -m "Your update message"
git push heroku main
```

### PythonAnywhere (Manual)
1. Upload changed files via web interface
2. Click "Reload" in Web tab

---

## 📊 Monitoring Your App

### Render
- Dashboard shows: Uptime, Logs, Metrics
- Free tier: App sleeps after 15 min inactivity (wakes on next request)

### Railway
- Dashboard shows: Deployments, Logs, Metrics
- Free tier: $5 credit/month

### Heroku
- Dashboard shows: Metrics, Logs, Dyno hours
- Run: `heroku logs --tail` for live logs

---

## 💡 Pro Tips

1. **Use GitHub for version control** - Makes updates easy
2. **Test locally first** - Fix issues before deploying
3. **Monitor API usage** - Hugging Face free tier has limits
4. **Set up custom domain** (optional) - Most platforms support this
5. **Enable HTTPS** - Usually automatic on these platforms

---

## 🎓 Next Steps

After deployment:
- Share your chatbot URL with others
- Monitor usage and performance
- Add more features and redeploy
- Consider adding a database for chat history
- Set up custom domain (optional)

---

## 📞 Need Help?

- Check platform documentation:
  - [Render Docs](https://render.com/docs)
  - [Railway Docs](https://docs.railway.app)
  - [Heroku Python Guide](https://devcenter.heroku.com/articles/getting-started-with-python)
- Check your build logs for specific errors
- Verify all files are committed to GitHub

---

**🎉 You're ready to deploy! Choose the platform that works best for you and follow the steps above.**

