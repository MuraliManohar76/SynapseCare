# Mental Health & Fitness Website with Chatbot

A comprehensive web application that provides mental health support through an AI-powered chatbot and physical health tracking features.

## Features

- 🧠 **Mental Health Chatbot**: AI-powered chatbot using Hugging Face models with canned suggestions for various mental health conditions
- 💪 **Physical Health Interface**: Track exercise, nutrition, sleep, and get fitness advice
- 🎯 **Smart Topic Detection**: Automatically detects mental health topics (anxiety, depression, stress, etc.)
- 💬 **Quick Suggestions**: Pre-defined quick response buttons for common concerns
- 💡 **Daily Health Tips**: Get daily tips for mental and physical wellness

## Free APIs Used

1. **Hugging Face Inference API** (Free Tier)
   - Model: `microsoft/DialoGPT-medium` (conversational AI)
   - Free tier: 1,000 requests/month
   - No credit card required for basic usage

2. **Canned Responses System**
   - Pre-defined, evidence-based responses for mental health conditions
   - No API calls needed - instant responses
   - Covers: anxiety, depression, stress, sleep, self-esteem, loneliness, anger, grief

## 🚀 Quick Start & Deployment

### For Local Development
See [Step-by-Step Setup Instructions](#step-by-step-setup-instructions) below.

### 🌐 Deploy Online (Step-by-Step Guide)
📖 **👉 [CLICK HERE: Complete Online Deployment Guide](DEPLOY_ONLINE.md) 👈** (Recommended - Detailed step-by-step)

📚 **Quick Reference**: [QUICK_DEPLOY.md](QUICK_DEPLOY.md) - Fast deployment cheat sheet

📚 **Additional Guides**:
- [GITHUB_SETUP.md](GITHUB_SETUP.md) - How to commit to GitHub
- [DEPLOYMENT.md](DEPLOYMENT.md) - Technical deployment reference

**Quick GitHub Setup:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

**Important**: Your `.env` file is in `.gitignore` and won't be committed. Set `HUGGINGFACE_API_KEY` as an environment variable on your hosting platform.

---

## Step-by-Step Setup Instructions

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- A web browser

### Step 1: Install Python Dependencies

Open your terminal/command prompt in the project directory and run:

```bash
pip install -r requirements.txt
```

### Step 2: Get Hugging Face API Key (Optional but Recommended)

1. Go to [Hugging Face](https://huggingface.co/)
2. Create a free account (if you don't have one)
3. Go to your profile → Settings → Access Tokens
4. Create a new token with "Read" permissions
5. Copy the token

### Step 3: Set Up Environment Variables (Optional)

Create a `.env` file in the project root:

```env
HUGGINGFACE_API_KEY=your_api_key_here
```

**Note**: The chatbot will work without the API key using only canned responses. The API key enhances responses but is optional.

### Step 4: Run the Application

Start the Flask server:

```bash
python app.py
```

You should see output like:
```
 * Running on http://127.0.0.1:5000
```

### Step 5: Open in Browser

Open your web browser and navigate to:
```
http://localhost:5000
```

## Project Structure

```
chatbot_final/
├── app.py                          # Flask backend server
├── mental_health_responses.json    # Canned responses database
├── requirements.txt                # Python dependencies
├── README.md                       # This file
├── templates/
│   └── index.html                 # Main HTML page
└── static/
    ├── css/
    │   └── style.css              # Styling
    └── js/
        └── chatbot.js             # Frontend JavaScript
```

## How It Works

### Mental Health Chatbot

1. **User Input**: User types a message about their mental health concern
2. **Topic Detection**: The system analyzes keywords to detect the topic (anxiety, depression, etc.)
3. **Response Generation**:
   - Primary: Uses canned responses from `mental_health_responses.json`
   - Optional Enhancement: If Hugging Face API key is available, enhances the response
4. **Display**: Shows supportive, evidence-based response to the user

### Physical Health Interface

- Click "Physical Health" button to switch modes
- Access exercise tracking, nutrition guides, sleep tracking, and fitness chatbot
- Each section can be expanded for more features

## Customization

### Adding More Mental Health Responses

Edit `mental_health_responses.json` to add more responses for specific topics:

```json
{
  "your_topic": [
    "Response 1",
    "Response 2"
  ]
}
```

### Adding Keywords for Topic Detection

Edit the `MENTAL_HEALTH_KEYWORDS` dictionary in `app.py`:

```python
MENTAL_HEALTH_KEYWORDS = {
    'your_topic': ['keyword1', 'keyword2', 'keyword3'],
    ...
}
```

### Changing the Hugging Face Model

In `app.py`, change the `HF_MODEL` variable:

```python
HF_MODEL = "your-preferred-model-name"
```

## Free Mental Health APIs (Alternative Options)

If you want to integrate additional free APIs:

1. **Crisis Text Line API** (Free)
   - For crisis situations
   - Requires approval

2. **Mental Health APIs** (Some free tiers):
   - OpenWeather API (for mood-weather correlation)
   - Meditation/Wellness APIs (limited free tiers)

3. **Open Source Models**:
   - Use Hugging Face's free models locally
   - No API key needed for local inference

## Important Notes

⚠️ **Disclaimer**: This chatbot is not a replacement for professional mental health care. It provides general support and suggestions. For serious mental health concerns, please consult a licensed mental health professional.

🚨 **Crisis Support**: If you're in crisis, contact:
- US: 988 Suicide & Crisis Lifeline
- UK: 116 123 (Samaritans)
- International: Find your local crisis line

## Troubleshooting

### Port Already in Use
If port 5000 is busy, change it in `app.py`:
```python
app.run(debug=True, port=5001)  # Use different port
```

### Hugging Face API Errors
- The chatbot works without the API key using canned responses
- Check your API key is correct
- Verify you haven't exceeded free tier limits

### Module Not Found Errors
Make sure all dependencies are installed:
```bash
pip install -r requirements.txt
```

## Future Enhancements

- [ ] User authentication and chat history
- [ ] Integration with more mental health resources
- [ ] Physical health tracking with database
- [ ] Mobile app version
- [ ] Multi-language support
- [ ] Voice input/output
- [ ] Integration with wearable devices

## License

This project is open source and available for educational purposes.

## Support

For issues or questions, please check the code comments or create an issue in the repository.

---

**Remember**: Your mental health matters. This tool is here to support you, but professional help is important for serious concerns.

