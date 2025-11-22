# Deployment Guide - GitHub & Production

This guide explains how to deploy your Mental Health & Fitness chatbot to GitHub and make it work with your API key in production.

## 🔒 Important: Protecting Your API Key

Your `.env` file is already in `.gitignore`, so it **won't be committed** to GitHub. This is good for security!

However, when deploying to production, you need to set your API key as an environment variable on your hosting platform.

---

## 📦 Step 1: Commit to GitHub

### 1.1 Initialize Git Repository (if not already done)

```bash
git init
```

### 1.2 Add All Files

```bash
git add .
```

### 1.3 Commit

```bash
git commit -m "Initial commit: Mental Health & Fitness Chatbot"
```

### 1.4 Create GitHub Repository

1. Go to [GitHub](https://github.com) and create a new repository
2. **Don't** initialize it with README, .gitignore, or license (we already have these)

### 1.5 Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

**✅ Your code is now on GitHub, and your `.env` file is safely excluded!**

---

## 🚀 Step 2: Deploy to Production

Choose one of these free hosting platforms:

### Option A: Render (Recommended - Free Tier Available)

1. **Sign up** at [render.com](https://render.com) (free tier available)

2. **Create New Web Service**:
   - Connect your GitHub repository
   - Build command: `pip install -r requirements.txt`
   - Start command: `python app.py` (or `gunicorn app:app` for production)

3. **Set Environment Variables**:
   - Go to your service → Environment
   - Add: `HUGGINGFACE_API_KEY` = `your_api_key_here`
   - Click "Save Changes"

4. **Deploy**: Render will automatically deploy your app

**Your app will be live at: `https://your-app-name.onrender.com`**

---

### Option B: Railway (Free Tier Available)

1. **Sign up** at [railway.app](https://railway.app)

2. **New Project** → Deploy from GitHub repo

3. **Set Environment Variables**:
   - Go to Variables tab
   - Add: `HUGGINGFACE_API_KEY` = `your_api_key_here`

4. **Deploy**: Railway auto-deploys on git push

---

### Option C: Heroku (Free Tier Discontinued, but Still Popular)

1. **Install Heroku CLI** from [heroku.com](https://devcenter.heroku.com/articles/heroku-cli)

2. **Login**:
   ```bash
   heroku login
   ```

3. **Create App**:
   ```bash
   heroku create your-app-name
   ```

4. **Set Environment Variable**:
   ```bash
   heroku config:set HUGGINGFACE_API_KEY=your_api_key_here
   ```

5. **Deploy**:
   ```bash
   git push heroku main
   ```

---

### Option D: PythonAnywhere (Free Tier Available)

1. **Sign up** at [pythonanywhere.com](https://www.pythonanywhere.com)

2. **Upload Files** via Files tab

3. **Set Environment Variables**:
   - Go to Web tab → WSGI configuration file
   - Add: `import os; os.environ['HUGGINGFACE_API_KEY'] = 'your_api_key_here'`

4. **Reload** your web app

---

## 🔧 Step 3: Update app.py for Production

For production, you might want to use a production WSGI server. Update your `app.py`:

```python
if __name__ == '__main__':
    # For development
    app.run(debug=True, port=5000)
    # For production, use: gunicorn app:app
```

**Add to requirements.txt for production:**
```
gunicorn==21.2.0
```

---

## 🧪 Step 4: Test Your Deployment

1. Visit your deployed URL
2. Test the chatbot - it should work with your API key
3. Check that responses are enhanced (if API key is set)

---

## 🔐 Security Best Practices

1. ✅ **Never commit `.env` files** (already in `.gitignore`)
2. ✅ **Use environment variables** on hosting platforms
3. ✅ **Rotate API keys** if they're accidentally exposed
4. ✅ **Use different API keys** for development and production
5. ✅ **Monitor API usage** to avoid exceeding free tier limits

---

## 📝 Quick Reference: Setting Environment Variables

### Render
- Dashboard → Your Service → Environment → Add Variable

### Railway
- Project → Variables → New Variable

### Heroku
```bash
heroku config:set HUGGINGFACE_API_KEY=your_key
```

### PythonAnywhere
- Web tab → WSGI config file → Add `os.environ['HUGGINGFACE_API_KEY'] = 'key'`

---

## 🐛 Troubleshooting

### API Key Not Working in Production

1. **Check environment variable is set** on your hosting platform
2. **Verify variable name** is exactly `HUGGINGFACE_API_KEY`
3. **Restart your app** after setting environment variables
4. **Check logs** on your hosting platform for errors

### App Crashes on Deploy

1. **Check Python version** - most platforms need Python 3.8+
2. **Verify all dependencies** are in `requirements.txt`
3. **Check build logs** for error messages
4. **Ensure port** is set correctly (some platforms use `PORT` env variable)

---

## 📚 Additional Resources

- [Render Documentation](https://render.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [Heroku Python Guide](https://devcenter.heroku.com/articles/getting-started-with-python)
- [Hugging Face API Docs](https://huggingface.co/docs/api-inference/index)

---

**Remember**: Your chatbot works without the API key (using canned responses), but the API key enhances the responses with AI capabilities!


