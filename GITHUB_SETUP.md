# Quick GitHub Setup Guide

## ✅ Step-by-Step: Commit to GitHub

### 1. Initialize Git (if not already done)

```bash
git init
```

### 2. Check What Will Be Committed

```bash
git status
```

You should see:
- ✅ All your code files
- ❌ `.env` file is **NOT** listed (it's in `.gitignore` - this is good!)

### 3. Add All Files

```bash
git add .
```

### 4. Create Your First Commit

```bash
git commit -m "Initial commit: Mental Health & Fitness Chatbot"
```

### 5. Create GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click the **"+"** icon → **"New repository"**
3. Name it (e.g., `mental-health-chatbot`)
4. **Don't** check "Initialize with README" (we already have one)
5. Click **"Create repository"**

### 6. Connect and Push

GitHub will show you commands. Use these:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

**🎉 Done! Your code is on GitHub!**

---

## 🔐 Your API Key is Safe

- ✅ `.env` is in `.gitignore` - it won't be uploaded
- ✅ Your API key stays on your local machine
- ✅ For production, set it as an environment variable on your hosting platform

---

## 🚀 Next: Deploy to Production

See [DEPLOYMENT.md](DEPLOYMENT.md) for:
- How to deploy to Render, Railway, Heroku, etc.
- How to set your API key on hosting platforms
- Production configuration

---

## 📝 Future Updates

When you make changes:

```bash
git add .
git commit -m "Description of your changes"
git push
```

---

## ⚠️ Important Reminders

1. **Never commit `.env` files** - they contain secrets
2. **Check `git status`** before committing to see what will be uploaded
3. **Use environment variables** on hosting platforms, not hardcoded keys
4. **Different keys** for development and production (best practice)


