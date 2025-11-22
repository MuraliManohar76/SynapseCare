// Global variables
let currentMode = 'mental';
let currentChatType = 'mental';

// DOM Elements
const mentalBtn = document.getElementById('mental-btn');
const physicalBtn = document.getElementById('physical-btn');
const mentalChat = document.getElementById('mental-chat');
const physicalInterface = document.getElementById('physical-interface');
const chatMessages = document.getElementById('chat-messages');
const physicalChatMessages = document.getElementById('physical-chat-messages');
const userInput = document.getElementById('user-input');
const physicalUserInput = document.getElementById('physical-user-input');
const sendBtn = document.getElementById('send-btn');
const physicalSendBtn = document.getElementById('physical-send-btn');
const suggestionButtons = document.querySelectorAll('.suggestion-btn');
const refreshTipBtn = document.getElementById('refresh-tip');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadDailyTip();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Mode switching
    mentalBtn.addEventListener('click', () => switchMode('mental'));
    physicalBtn.addEventListener('click', () => switchMode('physical'));
    
    // Send messages
    sendBtn.addEventListener('click', () => sendMessage('mental'));
    physicalSendBtn.addEventListener('click', () => sendMessage('physical'));
    
    // Enter key to send
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage('mental');
    });
    
    physicalUserInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage('physical');
    });
    
    // Quick suggestions
    suggestionButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const suggestion = btn.getAttribute('data-suggestion');
            userInput.value = suggestion;
            sendMessage('mental');
        });
    });
    
    // Refresh tip
    refreshTipBtn.addEventListener('click', loadDailyTip);
}

// Switch between mental and physical modes
function switchMode(mode) {
    currentMode = mode;
    
    if (mode === 'mental') {
        mentalBtn.classList.add('active');
        physicalBtn.classList.remove('active');
        mentalChat.classList.remove('hidden');
        physicalInterface.classList.add('hidden');
        userInput.focus();
    } else {
        mentalBtn.classList.remove('active');
        physicalBtn.classList.add('active');
        mentalChat.classList.add('hidden');
        physicalInterface.classList.remove('hidden');
    }
}

// Send message to chatbot
async function sendMessage(type) {
    const input = type === 'mental' ? userInput : physicalUserInput;
    const messagesContainer = type === 'mental' ? chatMessages : physicalChatMessages;
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message to chat
    addMessage(messagesContainer, message, 'user');
    
    // Clear input
    input.value = '';
    
    // Show loading indicator
    const loadingId = addMessage(messagesContainer, 'Thinking...', 'bot', true);
    
    try {
        // Send to backend
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                message: message,
                type: type
            })
        });
        
        const data = await response.json();
        
        // Remove loading message
        const loadingMsg = document.getElementById(loadingId);
        if (loadingMsg) loadingMsg.remove();
        
        // Add bot response
        if (data.error) {
            addMessage(messagesContainer, 'Sorry, I encountered an error. Please try again.', 'bot');
        } else {
            addMessage(messagesContainer, data.response, 'bot');
        }
        
    } catch (error) {
        console.error('Error:', error);
        const loadingMsg = document.getElementById(loadingId);
        if (loadingMsg) loadingMsg.remove();
        addMessage(messagesContainer, 'Sorry, I\'m having trouble connecting. Please try again later.', 'bot');
    }
}

// Add message to chat
function addMessage(container, text, type, isLoading = false) {
    const messageDiv = document.createElement('div');
    const messageId = 'msg-' + Date.now();
    messageDiv.id = messageId;
    messageDiv.className = `message ${type}-message`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const p = document.createElement('p');
    p.textContent = text;
    
    if (isLoading) {
        const loading = document.createElement('span');
        loading.className = 'loading';
        loading.style.marginLeft = '10px';
        p.appendChild(loading);
    }
    
    contentDiv.appendChild(p);
    messageDiv.appendChild(contentDiv);
    container.appendChild(messageDiv);
    
    // Scroll to bottom
    container.scrollTop = container.scrollHeight;
    
    return messageId;
}

// Load daily health tip
async function loadDailyTip() {
    try {
        const response = await fetch('/api/health-tips');
        const data = await response.json();
        document.getElementById('daily-tip').textContent = data.tip;
    } catch (error) {
        console.error('Error loading tip:', error);
        document.getElementById('daily-tip').textContent = 'Take care of yourself today!';
    }
}

// Physical health interface functions
function openExerciseTracker() {
    alert('Exercise Tracker feature coming soon! This will help you log and track your workouts.');
}

function openNutritionGuide() {
    alert('Nutrition Guide feature coming soon! This will provide personalized meal plans and nutrition tips.');
}

function openSleepTracker() {
    alert('Sleep Tracker feature coming soon! This will help you monitor and improve your sleep quality.');
}

function openFitnessChat() {
    const physicalChat = document.getElementById('physical-chat');
    const physicalGrid = document.querySelector('.physical-grid');
    
    if (physicalChat.classList.contains('hidden')) {
        physicalChat.classList.remove('hidden');
        physicalGrid.style.display = 'none';
        physicalUserInput.focus();
    } else {
        physicalChat.classList.add('hidden');
        physicalGrid.style.display = 'grid';
    }
}


