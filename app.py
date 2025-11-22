from flask import Flask, render_template, request, jsonify
import json
import os
import re
from huggingface_hub import InferenceClient
import random
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

app = Flask(__name__)

# Load canned mental health suggestions
def load_mental_health_responses():
    with open('mental_health_responses.json', 'r', encoding='utf-8') as f:
        return json.load(f)

mental_health_data = load_mental_health_responses()

# Initialize Hugging Face client (free tier)
# You can use your own API key or use the public endpoint
HF_API_KEY = os.getenv('HUGGINGFACE_API_KEY', '')
# Using a free model for text generation
HF_MODEL = "microsoft/DialoGPT-medium"  # Free conversational model

# Keywords for mental health conditions
MENTAL_HEALTH_KEYWORDS = {
    'anxiety': ['anxiety', 'anxious', 'worry', 'worried', 'panic', 'nervous', 'stress'],
    'depression': ['depression', 'depressed', 'sad', 'hopeless', 'down', 'unhappy', 'melancholy'],
    'stress': ['stress', 'stressed', 'pressure', 'overwhelmed', 'tension'],
    'sleep': ['sleep', 'insomnia', 'tired', 'exhausted', 'restless', 'night'],
    'self_esteem': ['self-esteem', 'confidence', 'worthless', 'inadequate', 'insecure'],
    'loneliness': ['lonely', 'alone', 'isolated', 'disconnected', 'social'],
    'anger': ['anger', 'angry', 'frustrated', 'irritated', 'mad', 'rage'],
    'grief': ['grief', 'loss', 'mourning', 'bereavement', 'death'],
}

def detect_mental_health_topic(user_message):
    """Detect which mental health topic the user is discussing"""
    message_lower = user_message.lower()
    for topic, keywords in MENTAL_HEALTH_KEYWORDS.items():
        for keyword in keywords:
            if keyword in message_lower:
                return topic
    return 'general'

def get_canned_response(topic, user_message):
    """Get appropriate canned response based on topic"""
    if topic in mental_health_data:
        responses = mental_health_data[topic]
        return random.choice(responses)
    return random.choice(mental_health_data['general'])

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/chat', methods=['POST'])
def chat():
    try:
        data = request.json
        user_message = data.get('message', '').strip()
        chat_type = data.get('type', 'mental')  # 'mental' or 'physical'
        
        if not user_message:
            return jsonify({'error': 'Message cannot be empty'}), 400
        
        if chat_type == 'mental':
            # Detect topic
            topic = detect_mental_health_topic(user_message)
            
            # Get canned response
            response = get_canned_response(topic, user_message)
            
            # Optionally enhance with Hugging Face (if API key is available)
            if HF_API_KEY:
                try:
                    client = InferenceClient(token=HF_API_KEY)
                    # Use a simple prompt for mental health
                    prompt = f"User: {user_message}\nAssistant: {response}"
                    enhanced_response = client.text_generation(
                        prompt,
                        max_new_tokens=50,
                        temperature=0.7
                    )
                    # Use enhanced response if it makes sense
                    if enhanced_response and len(enhanced_response) > 10:
                        response = enhanced_response.split('\n')[-1].strip()
                except Exception as e:
                    # Fallback to canned response if API fails
                    print(f"Hugging Face API error: {e}")
                    pass
            
            return jsonify({
                'response': response,
                'topic': topic,
                'type': 'mental'
            })
        
        elif chat_type == 'physical':
            # Physical health responses
            physical_responses = [
                "For physical health, I recommend regular exercise, balanced nutrition, and adequate sleep.",
                "Consider starting with 30 minutes of moderate exercise daily. Walking, jogging, or cycling are great options.",
                "Stay hydrated! Aim for 8 glasses of water per day.",
                "A balanced diet with fruits, vegetables, lean proteins, and whole grains is essential.",
                "Make sure to get 7-9 hours of quality sleep each night.",
                "Remember to warm up before exercise and cool down afterward to prevent injuries.",
                "Consistency is key! Small daily habits lead to big long-term results.",
            ]
            return jsonify({
                'response': random.choice(physical_responses),
                'type': 'physical'
            })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/health-tips', methods=['GET'])
def health_tips():
    """Get random health tips"""
    tips = mental_health_data.get('tips', [])
    return jsonify({'tip': random.choice(tips) if tips else 'Take care of yourself!'})

if __name__ == '__main__':
    # Get port from environment variable (for production) or use 5000 for local
    port = int(os.getenv('PORT', 5000))
    # Only run in debug mode locally, not in production
    debug = os.getenv('FLASK_ENV') == 'development'
    app.run(debug=debug, host='0.0.0.0', port=port)


