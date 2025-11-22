# ⚡ Quick Deploy Reference Card

## 🎯 Fastest Way: Render.com (5 Minutes)

### Prerequisites
- ✅ Code pushed to GitHub
- ✅ Hugging Face API key (optional)

### Steps

1. **Go to**: [render.com](https://render.com) → Sign up with GitHub

2. **Click**: "New +" → "Web Service"

3. **Connect**: Your GitHub repository

4. **Settings**:
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app`

5. **Environment Variables**:
   - `HUGGINGFACE_API_KEY` = `your_key_here`
   - `FLASK_ENV` = `production`

6. **Deploy**: Click "Create Web Service"

7. **Wait**: 2-5 minutes for deployment

8. **Done!** Your app is live at `https://your-app.onrender.com`

---

## 🔧 Alternative: Railway (3 Minutes)

1. Go to [railway.app](https://railway.app) → Sign up
2. "New Project" → "Deploy from GitHub"
3. Select your repo
4. Variables → Add `HUGGINGFACE_API_KEY`
5. Done! Auto-deploys.

---

## 📝 Commands Cheat Sheet

### First Time GitHub Setup
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

### Update Deployed App
```bash
git add .
git commit -m "Update message"
git push  # Auto-deploys on Render/Railway
```

### Heroku Commands
```bash
heroku login
heroku create app-name
heroku config:set HUGGINGFACE_API_KEY=your_key
git push heroku main
```

---

## ✅ Checklist Before Deploying

- [ ] Code works locally (`python app.py`)
- [ ] All files committed to GitHub
- [ ] `.env` file is NOT in git (check `.gitignore`)
- [ ] `requirements.txt` has all dependencies
- [ ] `gunicorn` is in `requirements.txt`
- [ ] API key ready to paste

---

## 🐛 Quick Fixes

**Build Fails?**
- Check `requirements.txt` has all packages
- Verify Python version (3.8+)

**App Crashes?**
- Check logs on platform dashboard
- Verify environment variables are set
- Make sure `gunicorn` is installed

**API Not Working?**
- App works without API key (canned responses)
- Verify variable name: `HUGGINGFACE_API_KEY` (exact)
- Restart app after setting variables

---

**For detailed instructions, see [DEPLOY_ONLINE.md](DEPLOY_ONLINE.md)**
