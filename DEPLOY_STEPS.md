# 🚀 Step-by-Step: Deploy Your Chatbot Online

This guide will walk you through deploying your Mental Health & Fitness Chatbot to the internet for free using Render.com.

---

## 📋 Prerequisites Checklist

Before starting, make sure you have:
- ✅ Your project code ready
- ✅ A GitHub account (free)
- ✅ A Render.com account (free)
- ✅ Your Hugging Face API key (optional but recommended)

---

## Part 1: Push Your Code to GitHub

### Step 1: Create a GitHub Account (if you don't have one)

1. Go to [github.com](https://github.com)
2. Click **"Sign up"**
3. Follow the registration process
4. Verify your email

### Step 2: Create a New Repository on GitHub

1. After logging in, click the **"+"** icon in the top right
2. Select **"New repository"**
3. Fill in:
   - **Repository name**: `mental-health-chatbot` (or any name you like)
   - **Description**: "Mental Health & Fitness Chatbot with AI support"
   - **Visibility**: Choose **Public** (free) or **Private**
   - ⚠️ **DO NOT** check "Add a README file" (you already have one)
   - ⚠️ **DO NOT** add .gitignore or license
4. Click **"Create repository"**

### Step 3: Push Your Code to GitHub

Open your terminal/command prompt in your project folder and run:

```bash
# Initialize git (if not already done)
git init

# Check what will be committed (verify .env is NOT listed)
git status

# Add all files
git add .

# Create your first commit
git commit -m "Initial commit: Mental Health Chatbot"

# Add GitHub as remote (replace YOUR_USERNAME and YOUR_REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

**Note**: You'll be asked for your GitHub username and password (or use a Personal Access Token).

✅ **Your code is now on GitHub!**

---

## Part 2: Deploy to Render.com (Free Hosting)

### Step 4: Create a Render Account

1. Go to [render.com](https://render.com)
2. Click **"Get Started for Free"**
3. Sign up with your **GitHub account** (recommended - easier connection)
   - Or use email if you prefer
4. Verify your email if required

### Step 5: Create a New Web Service

1. Once logged in, click **"New +"** button (top right)
2. Select **"Web Service"**

### Step 6: Connect Your GitHub Repository

1. You'll see "Connect a repository"
2. If you signed up with GitHub, you'll see your repositories
3. **Search for** or **select** your `mental-health-chatbot` repository
4. Click **"Connect"**

### Step 7: Configure Your Web Service

Fill in the configuration:

**Basic Settings:**
- **Name**: `mental-health-chatbot` (or any name)
- **Region**: Choose closest to you (e.g., `Oregon (US West)`)
- **Branch**: `main` (should be selected automatically)
- **Root Directory**: Leave empty (or `./` if needed)

**Build & Deploy:**
- **Runtime**: `Python 3`
- **Build Command**: 
  ```
  pip install -r requirements.txt
  ```
- **Start Command**: 
  ```
  gunicorn app:app
  ```

**Plan:**
- Select **"Free"** plan

### Step 8: Add Environment Variables (Your API Key)

1. Scroll down to **"Environment Variables"** section
2. Click **"Add Environment Variable"**
3. Add your Hugging Face API key:
   - **Key**: `HUGGINGFACE_API_KEY`
   - **Value**: Paste your actual API key here (from your `.env` file)
4. Click **"Add Environment Variable"** again to save

**Optional - Add Flask Environment:**
- **Key**: `FLASK_ENV`
- **Value**: `production`

### Step 9: Deploy!

1. Scroll to the bottom
2. Click **"Create Web Service"**
3. Render will start building and deploying your app
4. Wait 2-5 minutes for the first deployment

### Step 10: Access Your Live Website

1. Once deployment is complete, you'll see:
   - ✅ "Live" status
   - A URL like: `https://mental-health-chatbot.onrender.com`
2. **Click the URL** or copy it
3. Your chatbot is now live on the internet! 🎉

---

## Part 3: Verify Everything Works

### Test Your Deployment

1. Open your live URL in a browser
2. Test the chatbot:
   - Type a message like "I'm feeling anxious"
   - Check if you get a response
3. Test the physical health section
4. Check daily health tips

### If Something Doesn't Work

1. **Check Logs**:
   - In Render dashboard → Your service → **"Logs"** tab
   - Look for error messages

2. **Common Issues**:
   - **API Key Not Working**: Verify environment variable is set correctly
   - **App Crashes**: Check logs for Python errors
   - **Build Fails**: Check if all dependencies are in `requirements.txt`

---

## 🔄 Updating Your Deployed App

Whenever you make changes:

1. **Make changes** to your code locally
2. **Commit and push** to GitHub:
   ```bash
   git add .
   git commit -m "Description of changes"
   git push
   ```
3. **Render automatically redeploys** your app (usually takes 1-2 minutes)
4. Your changes go live automatically!

---

## 📊 Monitor Your App

### View Logs
- Render dashboard → Your service → **"Logs"** tab
- See real-time logs and errors

### Check Status
- Render dashboard → Your service → **"Metrics"** tab
- Monitor CPU, memory usage

### Free Tier Limits
- **750 hours/month** (enough for 24/7 operation)
- **512 MB RAM**
- **Spins down after 15 minutes** of inactivity (first request may be slow)

---

## 🎯 Alternative: Deploy to Railway (Another Free Option)

### Railway Deployment Steps

1. Go to [railway.app](https://railway.app)
2. Click **"Start a New Project"**
3. Select **"Deploy from GitHub repo"**
4. Choose your repository
5. Railway auto-detects Python
6. Add environment variable:
   - Go to **"Variables"** tab
   - Add: `HUGGINGFACE_API_KEY` = `your_api_key`
7. Railway auto-deploys!
8. Get your URL from the **"Settings"** tab

---

## 🎯 Alternative: Deploy to Heroku

### Heroku Deployment Steps

1. Install Heroku CLI: [devcenter.heroku.com/articles/heroku-cli](https://devcenter.heroku.com/articles/heroku-cli)

2. Login:
   ```bash
   heroku login
   ```

3. Create app:
   ```bash
   heroku create your-app-name
   ```

4. Set environment variable:
   ```bash
   heroku config:set HUGGINGFACE_API_KEY=your_api_key_here
   ```

5. Deploy:
   ```bash
   git push heroku main
   ```

6. Open:
   ```bash
   heroku open
   ```

---

## ✅ Success Checklist

After deployment, verify:
- [ ] Your website is accessible via the provided URL
- [ ] Mental health chatbot responds to messages
- [ ] Physical health section works
- [ ] Daily tips are loading
- [ ] API key is working (if you set one)
- [ ] No errors in logs

---

## 🆘 Troubleshooting

### Problem: Build Fails
**Solution**: Check `requirements.txt` has all dependencies

### Problem: App Crashes on Start
**Solution**: 
- Check logs in Render dashboard
- Verify `gunicorn` is in `requirements.txt`
- Check `Procfile` exists

### Problem: API Key Not Working
**Solution**:
- Verify environment variable name is exactly `HUGGINGFACE_API_KEY`
- Check the value doesn't have extra spaces
- Restart the service after adding the variable

### Problem: Slow First Load
**Solution**: Normal on free tier - Render spins down inactive apps. First request wakes it up.

### Problem: 502 Bad Gateway
**Solution**: 
- Check if app is building/deploying
- Check logs for errors
- Verify start command is correct

---

## 📚 Additional Resources

- [Render Documentation](https://render.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [Heroku Python Guide](https://devcenter.heroku.com/articles/getting-started-with-python)

---

## 🎉 Congratulations!

Your Mental Health & Fitness Chatbot is now live on the internet! Share the URL with others to use your chatbot.

**Remember**: 
- Your `.env` file stays local (never committed)
- API key is set securely on the hosting platform
- Updates are automatic when you push to GitHub

---

**Need Help?** Check the logs in your hosting platform's dashboard for specific error messages.

