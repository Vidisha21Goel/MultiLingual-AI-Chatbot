import React, { useState, useEffect, useRef } from 'react';
import './App.css';

// Robot Avatar Component
const RobotAvatar = ({ isTyping, isListening }) => {
  return (
    <div className={`robot-avatar ${isTyping ? 'typing' : ''} ${isListening ? 'listening' : ''}`}>
      <div className="robot-container">
        <svg width="60" height="60" viewBox="0 0 100 100" className="robot-svg">
          <circle cx="50" cy="35" r="20" fill="#4ECDC4" stroke="#44A08D" strokeWidth="2"/>
          <circle cx="45" cy="32" r="3" fill="#ffffff"/>
          <circle cx="55" cy="32" r="3" fill="#ffffff"/>
          <circle cx="45" cy="32" r="1.5" fill="#333"/>
          <circle cx="55" cy="32" r="1.5" fill="#333"/>
          <rect x="47" y="38" width="6" height="2" rx="1" fill="#ffffff"/>
          <rect x="40" y="50" width="20" height="25" rx="5" fill="#4ECDC4" stroke="#44A08D" strokeWidth="2"/>
          <rect x="32" y="55" width="8" height="3" rx="1.5" fill="#44A08D"/>
          <rect x="60" y="55" width="8" height="3" rx="1.5" fill="#44A08D"/>
          <rect x="44" y="75" width="4" height="8" rx="2" fill="#44A08D"/>
          <rect x="52" y="75" width="4" height="8" rx="2" fill="#44A08D"/>
          <line x1="50" y1="15" x2="50" y2="10" stroke="#44A08D" strokeWidth="2"/>
          <circle cx="50" cy="8" r="2" fill="#FF6B6B"/>
        </svg>
        
        {(isTyping || isListening) && (
          <div className="speech-bubble">
            {isListening ? '👂' : '💭'}
          </div>
        )}
      </div>
    </div>
  );
};

function App() {
  // Authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [isAdminLogin, setIsAdminLogin] = useState(false);
  const [user, setUser] = useState(null);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [signupForm, setSignupForm] = useState({ 
    name: '', email: '', phone: '', password: '', age: '', location: '', gender: '' 
  });

  // Chat state
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);

  // Features
  const [chatMode, setChatMode] = useState('general');
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  
  // Profile & Quest System
  const [userPoints, setUserPoints] = useState(0);
  const [dailyQuest, setDailyQuest] = useState({
    id: 1,
    task: "Drink 8 glasses of water today",
    points: 50,
    completed: false,
    date: new Date().toDateString()
  });

  // Myth Bubbles
  const [activeBubbles, setActiveBubbles] = useState([]);
  const [selectedMyth, setSelectedMyth] = useState(null);

  // User Management & Admin
  const [registeredUsers, setRegisteredUsers] = useState([]); // Track all registered users
  const [alerts, setAlerts] = useState([]);
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [alertForm, setAlertForm] = useState({
    userId: '',
    type: 'general',
    subject: '',
    message: '',
    methods: []
  });

  // Bot speech control
  const [isBotSpeechEnabled, setIsBotSpeechEnabled] = useState(true);

  // User preferences for admin communication
  const [userPreferences, setUserPreferences] = useState({
    email: false,
    sms: false,
    whatsapp: false
  });

  // Pandemic Info
  const [pandemicData, setPandemicData] = useState({
    totalCases: "6,968,150,000",
    activeCases: "45,230",
    recovered: "6,920,890,000",
    lastUpdated: "2025-09-09"
  });

  // Refs for auto-scroll
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);

  // Load initial registered users (mock data)
  useEffect(() => {
    const initialUsers = [
      {
        id: 'user1',
        name: 'Sarah Johnson',
        email: 'sarah@example.com',
        phone: '+1234567890',
        age: 28,
        gender: 'Female',
        location: 'New York',
        status: 'online',
        lastActive: new Date(),
        preferences: {
          email: true,
          sms: true,
          whatsapp: false
        },
        currentIssue: 'headache',
        registrationDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // 7 days ago
      },
      {
        id: 'user2',
        name: 'Mike Chen',
        email: 'mike@example.com',
        phone: '+1234567891',
        age: 35,
        gender: 'Male',
        location: 'California',
        status: 'offline',
        lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        preferences: {
          email: true,
          sms: false,
          whatsapp: true
        },
        currentIssue: 'fever',
        registrationDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) // 3 days ago
      }
    ];
    setRegisteredUsers(initialUsers);
  }, []);

  // Myths Data
  const mythsData = [
    {
      id: 1,
      title: "Cracking knuckles causes arthritis",
      myth: "🔍 MYTH BUSTED! ❌",
      info: "Multiple studies show NO link between knuckle cracking and arthritis development. The 'pop' sound comes from gas bubbles in synovial fluid, not joint damage.",
      color: "#FF6B6B"
    },
    {
      id: 2,
      title: "Reading in dim light damages eyesight",
      myth: "🔍 MOSTLY MYTH ⚠️",
      info: "Reading in dim light causes eye strain and fatigue, but NO permanent damage to vision. Eyes adjust to available light, but poor lighting makes them work harder.",
      color: "#4ECDC4"
    },
    {
      id: 3,
      title: "We only use 10% of our brain",
      myth: "🔍 COMPLETE MYTH! ❌",
      info: "We use virtually ALL of our brain, even during simple tasks. Brain imaging shows activity throughout the brain during various activities.",
      color: "#45B7D1"
    },
    {
      id: 4,
      title: "Cold weather causes colds",
      myth: "🔍 PARTIAL MYTH ❄️",
      info: "Viruses cause illness, not temperature alone. However, cold weather may slightly weaken immune system and force people indoors where viruses spread easier.",
      color: "#96CEB4"
    },
    {
      id: 5,
      title: "Hair grows faster after shaving",
      myth: "🔍 MYTH BUSTED! ❌",
      info: "Shaving doesn't change hair growth rate or thickness. Cut hair has blunt ends that may feel coarser, creating the illusion of thicker hair.",
      color: "#FECA57"
    }
  ];

  // Auto-scroll function
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'end'
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Generate random bubbles for myth buster
  useEffect(() => {
    if (chatMode === 'myths') {
      const interval = setInterval(() => {
        const randomMyth = mythsData[Math.floor(Math.random() * mythsData.length)];
        const newBubble = {
          ...randomMyth,
          bubbleId: Date.now() + Math.random(),
          x: Math.random() * 80 + 10,
          animationDuration: 8 + Math.random() * 4
        };
        
        setActiveBubbles(prev => [...prev, newBubble]);
        
        setTimeout(() => {
          setActiveBubbles(prev => prev.filter(b => b.bubbleId !== newBubble.bubbleId));
        }, newBubble.animationDuration * 1000);
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [chatMode]);

  // Multi-language content
  const content = {
    en: {
      title: "AI Health Assistant",
      subtitle: "Your trusted health companion for SIH 2025",
      disclaimer: "⚠️ This is not medical advice. Consult a doctor for serious symptoms.",
      placeholder: "Ask about health topics...",
      login: {
        title: "Welcome Back!",
        subtitle: "Sign in to your health account",
        email: "Email Address",
        password: "Password",
        button: "Sign In",
        switchToSignup: "Don't have an account? Sign Up",
        switchToAdmin: "👨‍⚕️ Admin Login",
        validation: "Please fill all fields"
      },
      adminLogin: {
        title: "Admin Portal",
        subtitle: "CareMate Health Assistant Administration",
        email: "Admin Email",
        password: "Admin Password",
        button: "Admin Sign In",
        switchToUser: "👤 User Login",
        validation: "Invalid admin credentials"
      },
      signup: {
        title: "Create Account",
        subtitle: "Join our health community", 
        name: "Full Name",
        email: "Email Address",
        phone: "Phone Number",
        password: "Password",
        age: "Age",
        location: "Location",
        gender: "Gender",
        button: "Create Account",
        switchToLogin: "Already have an account? Sign In",
        validation: "Please fill all fields",
        preferences: "Communication Preferences",
        emailPref: "Allow admin to contact via email",
        smsPref: "Allow admin to contact via SMS",
        whatsappPref: "Allow admin to contact via WhatsApp"
      },
      profile: {
        welcome: "Welcome back",
        points: "Health Points",
        dailyQuest: "Daily Quest",
        questCompleted: "Quest Completed! 🎉",
        completeQuest: "Mark as Complete",
        pandemicTitle: "Current Health Info",
        getInfoEmail: "📧 Get via Email",
        getInfoWhatsApp: "📱 Get via WhatsApp",
        getInfoSMS: "💬 Get via SMS"
      },
      modes: {
        title: "🎯 Choose Your Health Journey",
        general: {
          title: "General Health Info",
          desc: "Get information about diseases, prevention, and health tips",
          icon: "🏥"
        },
        symptoms: {
          title: "Symptom Checker",
          desc: "Describe your symptoms to understand possible conditions",
          icon: "🌡️"
        },
        myths: {
          title: "Myth Buster",
          desc: "Interactive myth-busting with floating bubbles",
          icon: "🔍"
        }
      },
      quickTopicsTitle: "🚀 Quick Topics",
      clearChat: "Clear Chat",
      logout: "Logout",
      changeMode: "Change Mode",
      backToDashboard: "← Back to Dashboard",
      welcomeMessage: "🏥 Hello! I'm your AI Health Assistant. How can I help you today?",
      symptomCheckerWelcome: "🌡️ Welcome to Symptom Checker! Please describe your symptoms.",
      mythBusterWelcome: "🔍 Welcome to Myth Buster! Share any health information you've heard.",
      quickTopics: {
        general: [
          { text: "Tell me about diabetes", query: "diabetes" },
          { text: "Prevention tips", query: "prevention" },
          { text: "Heart health", query: "heart health" },
          { text: "Mental wellness", query: "mental health" }
        ],
        symptoms: [
          { text: "I have fever and cough", query: "fever cough symptoms" },
          { text: "Headache and fatigue", query: "headache fatigue symptoms" },
          { text: "Stomach pain", query: "stomach pain symptoms" },
          { text: "Joint pain", query: "joint pain symptoms" }
        ],
        myths: [
          { text: "Does cracking knuckles cause arthritis?", query: "knuckle cracking arthritis myth" },
          { text: "Is reading in dim light bad for eyes?", query: "dim light reading myth" },
          { text: "Do we only use 10% of our brain?", query: "10 percent brain myth" },
          { text: "Does cold weather cause cold?", query: "cold weather illness myth" }
        ]
      }
    }
  };

  // Enhanced responses
  const getResponse = (userInput, mode, language) => {
    const responses = {
      en: {
        general: {
          "diabetes": "🍯 **Diabetes Overview:**\n\n**Types:**\n• Type 1: Autoimmune condition\n• Type 2: Lifestyle-related (90% of cases)\n\n**Prevention:**\n• Healthy, balanced diet\n• Regular physical activity (150 min/week)\n• Maintain healthy weight\n• Limit processed foods & sugar\n• Regular health screenings\n\n**Key Signs:** Excessive thirst, frequent urination, unexplained weight loss, fatigue",
          
          "prevention": "🛡️ **Essential Health Prevention:**\n\n**Daily Habits:**\n• Eat 5-6 servings fruits/vegetables\n• Exercise 30+ minutes daily\n• Sleep 7-9 hours\n• Drink 8-10 glasses water\n• Practice stress management\n\n**Regular Care:**\n• Annual health checkups\n• Vaccinations on schedule\n• Dental cleanings every 6 months\n• Eye exams yearly\n\n**Avoid:** Smoking, excessive alcohol, processed foods, sedentary lifestyle",
          
          "heart health": "❤️ **Heart Health Guide:**\n\n**Diet:** Omega-3 rich fish, nuts, olive oil, whole grains, limit salt & saturated fats\n\n**Exercise:** 150 min moderate activity/week, strength training 2x/week\n\n**Lifestyle:** Don't smoke, limit alcohol, manage stress, maintain healthy weight\n\n**Monitor:** Blood pressure, cholesterol, blood sugar regularly",
          
          "mental health": "🧠 **Mental Wellness Tips:**\n\n**Daily Practices:**\n• Meditation/mindfulness (10+ min)\n• Regular exercise (boosts mood)\n• Social connections\n• Adequate sleep\n• Healthy nutrition\n\n**Stress Management:**\n• Deep breathing exercises\n• Time in nature\n• Hobbies & relaxation\n• Work-life balance\n\n**Seek Help:** If feeling persistently sad, anxious, or hopeless"
        },
        
        symptoms: {
          "fever cough": "🌡️ **Fever + Cough Analysis:**\n\n**Possible Causes:**\n• Common cold/flu\n• Respiratory infection\n• COVID-19\n• Bronchitis\n\n**Self-Care:**\n• Rest and hydration\n• Warm liquids (tea, soup)\n• Honey for cough (if >1 year old)\n• Monitor temperature\n\n**⚠️ See Doctor If:**\n• Fever >102°F (38.9°C)\n• Difficulty breathing\n• Chest pain\n• Symptoms worsen or persist >7 days",
          
          "headache fatigue": "🤕 **Headache + Fatigue Analysis:**\n\n**Common Causes:**\n• Stress & tension\n• Dehydration\n• Sleep deprivation\n• Eye strain\n• Caffeine withdrawal\n\n**Self-Care:**\n• Rest in dark, quiet room\n• Stay hydrated\n• Gentle neck/shoulder massage\n• Regular sleep schedule\n\n**⚠️ See Doctor If:**\n• Severe, sudden headache\n• Vision changes\n• Fever with headache\n• Persistent fatigue >2 weeks",
          
          "stomach pain": "🤲 **Stomach Pain Analysis:**\n\n**Common Causes:**\n• Indigestion/gas\n• Food intolerance\n• Stress\n• Gastritis\n• Overeating\n\n**Self-Care:**\n• BRAT diet (Bananas, Rice, Applesauce, Toast)\n• Small, frequent meals\n• Avoid spicy/fatty foods\n• Stay hydrated\n\n**⚠️ See Doctor If:**\n• Severe, persistent pain\n• Vomiting blood\n• High fever\n• Signs of dehydration",
          
          "joint pain": "🦴 **Joint Pain Analysis:**\n\n**Common Causes:**\n• Arthritis\n• Injury/strain\n• Inflammation\n• Overuse\n\n**Self-Care:**\n• Rest affected joint\n• Ice (acute) or heat (chronic)\n• Gentle movement/stretching\n• Over-the-counter pain relief\n\n**⚠️ See Doctor If:**\n• Severe pain/swelling\n• Joint deformity\n• Unable to use joint\n• Symptoms persist >1 week"
        }
      }
    };

    const modeResponses = responses[language]?.[mode] || responses.en[mode];
    const input = userInput.toLowerCase();
    
    const irrelevantPatterns = [
      'weather', 'sports', 'politics', 'movies', 'music', 'games', 'food', 'travel',
      'joke', 'story', 'news', 'recipe', 'cooking', 'restaurant'
    ];
    
    const isIrrelevant = irrelevantPatterns.some(pattern => input.includes(pattern));
    
    if (isIrrelevant) {
      return "I'm specifically designed to help with health and medical topics. Please ask health-related questions. I can provide information about diseases, symptoms, prevention, or general wellness.";
    }
    
    for (let key in modeResponses) {
      if (input.includes(key.toLowerCase())) {
        return modeResponses[key];
      }
    }
    
    return "I can provide more information on this topic. Please ask a more specific question.";
  };

  // Initialize voice recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = currentLanguage === 'hi' ? 'hi-IN' : 'en-US';
      
      recognitionInstance.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
        setTimeout(() => sendMessage(transcript), 500);
      };
      
      recognitionInstance.onerror = () => setIsListening(false);
      recognitionInstance.onend = () => setIsListening(false);
      
      setRecognition(recognitionInstance);
    }
  }, [currentLanguage]);

  // Login handler
  const handleLogin = () => {
    if (!loginForm.email.trim() || !loginForm.password.trim()) {
      alert(content[currentLanguage].login.validation);
      return;
    }
    
    // Admin login check
    if (isAdminLogin) {
      if (loginForm.email === 'admin@caremate.com' && loginForm.password === 'admin123') {
        setUser({
          id: 'admin_1',
          name: 'CareMate Admin',
          email: loginForm.email,
          role: 'admin',
          loginTime: new Date()
        });
        setIsLoggedIn(true);
      } else {
        alert(content[currentLanguage].adminLogin.validation);
      }
      return;
    }
    
    // Regular user login - check if user exists in registered users
    const existingUser = registeredUsers.find(u => u.email === loginForm.email);
    if (existingUser) {
      // Update user status to online
      setRegisteredUsers(prev => prev.map(u => 
        u.email === loginForm.email 
          ? { ...u, status: 'online', lastActive: new Date() }
          : u
      ));
      
      setUser({
        ...existingUser,
        role: 'user',
        loginTime: new Date()
      });
      setUserPreferences(existingUser.preferences);
    } else {
      setUser({
        id: 'user_' + Date.now(),
        name: "Health User",
        email: loginForm.email,
        role: 'user',
        preferences: userPreferences,
        loginTime: new Date()
      });
    }
    setIsLoggedIn(true);
  };

  // Signup handler - Enhanced with phone number and user registration
  const handleSignup = () => {
    if (!signupForm.name.trim() || !signupForm.email.trim() || !signupForm.phone.trim() ||
        !signupForm.password.trim() || !signupForm.age.trim() || 
        !signupForm.location.trim() || !signupForm.gender) {
      alert(content[currentLanguage].signup.validation);
      return;
    }
    
    // Create new user object
    const newUser = {
      id: 'user_' + Date.now(),
      name: signupForm.name,
      email: signupForm.email,
      phone: signupForm.phone,
      age: parseInt(signupForm.age),
      location: signupForm.location,
      gender: signupForm.gender,
      role: 'user',
      preferences: userPreferences,
      status: 'online',
      lastActive: new Date(),
      currentIssue: '',
      registrationDate: new Date()
    };
    
    // Add to registered users list
    setRegisteredUsers(prev => [...prev, newUser]);
    
    setUser(newUser);
    setIsLoggedIn(true);
  };

  // Complete daily quest
  const completeQuest = () => {
    if (!dailyQuest.completed) {
      setUserPoints(prev => prev + dailyQuest.points);
      setDailyQuest(prev => ({ ...prev, completed: true }));
      
      setTimeout(() => {
        const quests = [
          "Walk 10,000 steps today",
          "Meditate for 10 minutes",
          "Eat 5 servings of fruits/vegetables",
          "Sleep 8 hours tonight",
          "Do 30 minutes of exercise",
          "Drink 8 glasses of water today"
        ];
        const newQuest = quests[Math.floor(Math.random() * quests.length)];
        setDailyQuest({
          id: dailyQuest.id + 1,
          task: newQuest,
          points: 50,
          completed: false,
          date: new Date().toDateString()
        });
      }, 2000);
    }
  };

  // Handle sharing info
  const shareInfo = (method) => {
    const info = `COVID-19 Update: ${pandemicData.totalCases} total cases globally. Stay safe! - AI Health Assistant`;
    
    switch(method) {
      case 'email':
        window.open(`mailto:?subject=Health Update&body=${encodeURIComponent(info)}`);
        break;
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(info)}`);
        break;
      case 'sms':
        window.open(`sms:?body=${encodeURIComponent(info)}`);
        break;
    }
  };

  // Open myth dialog
  const openMythDialog = (myth) => {
    setSelectedMyth(myth);
    document.body.style.overflow = 'hidden';
  };

  // Close myth dialog
  const closeMythDialog = () => {
    setSelectedMyth(null);
    document.body.style.overflow = 'auto';
  };

  // Back to dashboard handler
  const backToDashboard = () => {
    setChatMode('general');
    setMessages([]);
  };

  // Admin alert functionality
  const handleSendAlert = async (e) => {
    e.preventDefault();
    
    const selectedUser = registeredUsers.find(u => u.id === alertForm.userId);
    if (!selectedUser) {
      alert('Please select a user');
      return;
    }

    // Filter methods based on user preferences
    const allowedMethods = alertForm.methods.filter(method => {
      return selectedUser.preferences[method];
    });

    if (allowedMethods.length === 0) {
      alert('User has not enabled any of the selected communication methods');
      return;
    }

    // Simulate sending alert
    const newAlert = {
      id: Date.now(),
      timestamp: new Date(),
      userId: alertForm.userId,
      userName: selectedUser.name,
      type: alertForm.type,
      subject: alertForm.subject,
      message: alertForm.message,
      methods: allowedMethods,
      status: 'sent'
    };
    
    setAlerts(prev => [newAlert, ...prev]);
    alert(`Alert sent successfully to ${selectedUser.name} via: ${allowedMethods.join(', ')}`);
    setShowAlertModal(false);
    setAlertForm({ userId: '', type: 'general', subject: '', message: '', methods: [] });
  };

  // Logout handler
  const handleLogout = () => {
    // Update user status to offline before logout
    if (user && user.role === 'user') {
      setRegisteredUsers(prev => prev.map(u => 
        u.id === user.id 
          ? { ...u, status: 'offline', lastActive: new Date() }
          : u
      ));
    }
    
    setIsLoggedIn(false);
    setUser(null);
    setMessages([]);
    setLoginForm({ email: '', password: '' });
    setSignupForm({ name: '', email: '', phone: '', password: '', age: '', location: '', gender: '' });
    setChatMode('general');
    setIsAdminLogin(false);
  };

  // Send message
  const sendMessage = async (messageText = input.trim()) => {
    if (!messageText) return;
    
    const userMessage = {
      id: Date.now(),
      text: messageText,
      isBot: false
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    
    // Update user's current issue
    if (user && user.role === 'user') {
      const issueKeywords = ['headache', 'fever', 'cough', 'pain', 'stomach', 'joint'];
      const detectedIssue = issueKeywords.find(keyword => 
        messageText.toLowerCase().includes(keyword)
      );
      
      if (detectedIssue) {
        setRegisteredUsers(prev => prev.map(u => 
          u.id === user.id 
            ? { ...u, currentIssue: detectedIssue, lastActive: new Date() }
            : u
        ));
      }
    }
    
    setTimeout(() => {
      const botResponse = getResponse(messageText, chatMode, currentLanguage);
      const botMessage = {
        id: Date.now() + 1,
        text: botResponse,
        isBot: true
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsLoading(false);
      
      // Auto-speak bot response if enabled
      if (isBotSpeechEnabled && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(botResponse);
        utterance.lang = currentLanguage === 'hi' ? 'hi-IN' : 'en-US';
        utterance.rate = 0.9;
        speechSynthesis.speak(utterance);
      }
    }, 1000);
  };

  // Voice input handler
  const toggleVoiceInput = () => {
    if (!recognition) {
      alert('Speech recognition not supported in this browser');
      return;
    }

    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      try {
        recognition.start();
        setIsListening(true);
      } catch (error) {
        console.error('Voice recognition start error:', error);
        setIsListening(false);
      }
    }
  };

  // Speak text
  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = currentLanguage === 'hi' ? 'hi-IN' : 'en-US';
      utterance.rate = 0.9;
      utterance.pitch = 1;
      speechSynthesis.speak(utterance);
    }
  };

  // Toggle bot speech
  const toggleBotSpeech = () => {
    if (isBotSpeechEnabled && 'speechSynthesis' in window) {
      speechSynthesis.cancel();
    }
    setIsBotSpeechEnabled(!isBotSpeechEnabled);
  };

  // Format time ago helper
  const formatTimeAgo = (date) => {
    const diffMs = new Date() - date;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  };

  const currentContent = content[currentLanguage];

  // Enhanced Login/Signup Page with Admin Toggle
  if (!isLoggedIn) {
    return (
      <div className="auth-container">
        <div className="auth-background"></div>
        <div className="auth-overlay"></div>
        
        <div className="auth-card">
          <div className="auth-header">
            <div className="logo-modern">{isAdminLogin ? '👨‍⚕️' : '🩺'}</div>
            <h1>{isAdminLogin ? currentContent.adminLogin.title : 
                  isSignup ? currentContent.signup.title : currentContent.login.title}</h1>
            <p>{isAdminLogin ? currentContent.adminLogin.subtitle : 
                 isSignup ? currentContent.signup.subtitle : currentContent.login.subtitle}</p>
          </div>

          {/* Admin Login Form */}
          {isAdminLogin ? (
            <form className="auth-form" onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
              <div className="form-group">
                <div className="input-icon">📧</div>
                <input
                  type="email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm(prev => ({ ...prev, email: e.target.value }))}
                  placeholder={currentContent.adminLogin.email}
                  className="form-input"
                  required
                />
              </div>
              
              <div className="form-group">
                <div className="input-icon">🔒</div>
                <input
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm(prev => ({ ...prev, password: e.target.value }))}
                  placeholder={currentContent.adminLogin.password}
                  className="form-input"
                  required
                />
              </div>
              
              <button type="submit" className="auth-btn">
                {currentContent.adminLogin.button}
              </button>
              
              <div className="demo-credentials">
                <small>Demo: admin@caremate.com / admin123</small>
              </div>
              
              <p className="auth-switch" onClick={() => setIsAdminLogin(false)}>
                {currentContent.adminLogin.switchToUser}
              </p>
            </form>
          ) : !isSignup ? (
            // User Login Form
            <form className="auth-form" onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
              <div className="form-group">
                <div className="input-icon">📧</div>
                <input
                  type="email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm(prev => ({ ...prev, email: e.target.value }))}
                  placeholder={currentContent.login.email}
                  className="form-input"
                  required
                />
              </div>
              
              <div className="form-group">
                <div className="input-icon">🔒</div>
                <input
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm(prev => ({ ...prev, password: e.target.value }))}
                  placeholder={currentContent.login.password}
                  className="form-input"
                  required
                />
              </div>
              
              <button type="submit" className="auth-btn">
                {currentContent.login.button}
              </button>
              
              <p className="auth-switch" onClick={() => setIsSignup(true)}>
                {currentContent.login.switchToSignup}
              </p>
              
              <p className="auth-switch" onClick={() => setIsAdminLogin(true)}>
                {currentContent.login.switchToAdmin}
              </p>
            </form>
          ) : (
            // User Signup Form with Phone Number
            <form className="auth-form" onSubmit={(e) => { e.preventDefault(); handleSignup(); }}>
              <div className="form-group">
                <div className="input-icon">👤</div>
                <input
                  type="text"
                  value={signupForm.name}
                  onChange={(e) => setSignupForm(prev => ({ ...prev, name: e.target.value }))}
                  placeholder={currentContent.signup.name}
                  className="form-input"
                  required
                />
              </div>
              
              <div className="form-group">
                <div className="input-icon">📧</div>
                <input
                  type="email"
                  value={signupForm.email}
                  onChange={(e) => setSignupForm(prev => ({ ...prev, email: e.target.value }))}
                  placeholder={currentContent.signup.email}
                  className="form-input"
                  required
                />
              </div>

              {/* Phone Number Field - NEW */}
              <div className="form-group">
                <div className="input-icon">📱</div>
                <input
                  type="tel"
                  value={signupForm.phone}
                  onChange={(e) => setSignupForm(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder={currentContent.signup.phone}
                  className="form-input"
                  required
                />
              </div>
              
              <div className="form-group">
                <div className="input-icon">🔒</div>
                <input
                  type="password"
                  value={signupForm.password}
                  onChange={(e) => setSignupForm(prev => ({ ...prev, password: e.target.value }))}
                  placeholder={currentContent.signup.password}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group half">
                  <div className="input-icon">🎂</div>
                  <input
                    type="number"
                    value={signupForm.age}
                    onChange={(e) => setSignupForm(prev => ({ ...prev, age: e.target.value }))}
                    placeholder={currentContent.signup.age}
                    className="form-input"
                    min="1" max="120"
                    required
                  />
                </div>
                
                <div className="form-group half">
                  <div className="input-icon">📍</div>
                  <input
                    type="text"
                    value={signupForm.location}
                    onChange={(e) => setSignupForm(prev => ({ ...prev, location: e.target.value }))}
                    placeholder={currentContent.signup.location}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <div className="input-icon">⚧️</div>
                <select
                  value={signupForm.gender}
                  onChange={(e) => setSignupForm(prev => ({ ...prev, gender: e.target.value }))}
                  className="form-input"
                  required
                >
                  <option value="">{currentContent.signup.gender}</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Communication Preferences */}
              <div className="preferences-section">
                <h4>{currentContent.signup.preferences}</h4>
                <div className="checkbox-group">
                  <label>
                    <input
                      type="checkbox"
                      checked={userPreferences.email}
                      onChange={(e) => setUserPreferences(prev => ({ 
                        ...prev, email: e.target.checked 
                      }))}
                    />
                    📧 {currentContent.signup.emailPref}
                  </label>
                  
                  <label>
                    <input
                      type="checkbox"
                      checked={userPreferences.sms}
                      onChange={(e) => setUserPreferences(prev => ({ 
                        ...prev, sms: e.target.checked 
                      }))}
                    />
                    📱 {currentContent.signup.smsPref}
                  </label>
                  
                  <label>
                    <input
                      type="checkbox"
                      checked={userPreferences.whatsapp}
                      onChange={(e) => setUserPreferences(prev => ({ 
                        ...prev, whatsapp: e.target.checked 
                      }))}
                    />
                    💬 {currentContent.signup.whatsappPref}
                  </label>
                </div>
              </div>
              
              <button type="submit" className="auth-btn">
                {currentContent.signup.button}
              </button>
              
              <p className="auth-switch" onClick={() => setIsSignup(false)}>
                {currentContent.signup.switchToLogin}
              </p>
            </form>
          )}
        </div>
      </div>
    );
  }

  // Admin Dashboard with User-like UI/UX
  if (user?.role === 'admin') {
    return (
      <div className="app-main admin-theme">
        <header className="app-header">
          <div className="container">
            <div className="header-content">
              <div className="logo-section">
                <div className="app-logo admin-logo">👨‍⚕️</div>
                <div className="logo-text">
                  <h1>Admin Dashboard</h1>
                  <p>Welcome, {user.name}!</p>
                </div>
              </div>
              
              <div className="header-actions">
                <div className="admin-stats-quick">
                  <span className="quick-stat">👥 {registeredUsers.length} Users</span>
                  <span className="quick-stat">📧 {alerts.length} Alerts</span>
                </div>
                <button onClick={handleLogout} className="logout-btn">
                  Logout 🚪
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="admin-dashboard-content">
          <div className="container">
            {/* Stats Overview */}
            <div className="dashboard-grid">
              <div className="stat-card-modern">
                <div className="stat-icon-modern">👥</div>
                <div className="stat-content-modern">
                  <h3>{registeredUsers.length}</h3>
                  <p>Registered Users</p>
                  <span className="stat-change positive">
                    +{registeredUsers.filter(u => {
                      const daysDiff = (new Date() - new Date(u.registrationDate)) / (1000 * 60 * 60 * 24);
                      return daysDiff <= 7;
                    }).length} this week
                  </span>
                </div>
              </div>
              
              <div className="stat-card-modern">
                <div className="stat-icon-modern">🟢</div>
                <div className="stat-content-modern">
                  <h3>{registeredUsers.filter(u => u.status === 'online').length}</h3>
                  <p>Online Users</p>
                  <span className="stat-change neutral">Currently active</span>
                </div>
              </div>
              
              <div className="stat-card-modern">
                <div className="stat-icon-modern">📧</div>
                <div className="stat-content-modern">
                  <h3>{alerts.length}</h3>
                  <p>Alerts Sent</p>
                  <span className="stat-change positive">+{alerts.filter(a => {
                    const daysDiff = (new Date() - new Date(a.timestamp)) / (1000 * 60 * 60 * 24);
                    return daysDiff <= 1;
                  }).length} today</span>
                </div>
              </div>
              
              <div className="stat-card-modern">
                <div className="stat-icon-modern">🌡️</div>
                <div className="stat-content-modern">
                  <h3>{registeredUsers.filter(u => u.currentIssue).length}</h3>
                  <p>Active Issues</p>
                  <span className="stat-change negative">Needs attention</span>
                </div>
              </div>
            </div>

            {/* Users Management */}
            <div className="admin-section">
              <div className="section-header">
                <h2>👥 Registered Users</h2>
                <button 
                  className="btn btn-primary"
                  onClick={() => setShowAlertModal(true)}
                >
                  📧 Send Alert
                </button>
              </div>
              
              <div className="users-table-modern">
                <div className="table-header">
                  <div>Name</div>
                  <div>Contact</div>
                  <div>Location</div>
                  <div>Status</div>
                  <div>Current Issue</div>
                  <div>Communication</div>
                  <div>Actions</div>
                </div>
                
                {registeredUsers.map(userData => (
                  <div key={userData.id} className="table-row">
                    <div className="user-info">
                      <div className="user-avatar">
                        {userData.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="user-name">{userData.name}</div>
                        <div className="user-meta">{userData.age} years • {userData.gender}</div>
                      </div>
                    </div>
                    
                    <div className="contact-info">
                      <div>{userData.email}</div>
                      <div className="phone-number">{userData.phone}</div>
                    </div>
                    
                    <div className="location-info">
                      {userData.location}
                    </div>
                    
                    <div>
                      <span className={`status-badge-modern ${userData.status}`}>
                        {userData.status === 'online' ? '🟢' : '🔴'} {userData.status}
                      </span>
                      <div className="last-seen">
                        {formatTimeAgo(userData.lastActive)}
                      </div>
                    </div>
                    
                    <div className="issue-info">
                      {userData.currentIssue ? (
                        <span className="issue-badge">{userData.currentIssue}</span>
                      ) : (
                        <span className="no-issue">No issues</span>
                      )}
                    </div>
                    
                    <div className="preferences-display">
                      {userData.preferences.email && <span className="pref-badge email">📧</span>}
                      {userData.preferences.sms && <span className="pref-badge sms">📱</span>}
                      {userData.preferences.whatsapp && <span className="pref-badge whatsapp">💬</span>}
                    </div>
                    
                    <div>
                      <button 
                        className="action-btn"
                        onClick={() => {
                          setAlertForm(prev => ({ ...prev, userId: userData.id }));
                          setShowAlertModal(true);
                        }}
                      >
                        Send Alert
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Alerts */}
            {alerts.length > 0 && (
              <div className="admin-section">
                <h2>📧 Recent Alerts</h2>
                <div className="alerts-grid">
                  {alerts.slice(0, 6).map(alert => (
                    <div key={alert.id} className="alert-card-modern">
                      <div className="alert-header">
                        <span className={`alert-type-badge ${alert.type}`}>
                          {alert.type}
                        </span>
                        <span className="alert-time">
                          {formatTimeAgo(alert.timestamp)}
                        </span>
                      </div>
                      <h4>{alert.subject}</h4>
                      <p>To: {alert.userName}</p>
                      <div className="alert-methods">
                        Via: {alert.methods.map(method => 
                          method === 'email' ? '📧' : 
                          method === 'sms' ? '📱' : '💬'
                        ).join(' ')}
                      </div>
                      <div className="alert-status">
                        <span className={`status-dot ${alert.status}`}></span>
                        {alert.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Alert Modal */}
        {showAlertModal && (
          <div className="modal active">
            <div className="modal-content">
              <div className="modal-header">
                <h3>📧 Send Alert</h3>
                <button 
                  className="modal-close"
                  onClick={() => setShowAlertModal(false)}
                >
                  ×
                </button>
              </div>
              
              <form className="modal-body" onSubmit={handleSendAlert}>
                <div className="form-group">
                  <label>Select User</label>
                  <select
                    value={alertForm.userId}
                    onChange={(e) => setAlertForm(prev => ({ ...prev, userId: e.target.value }))}
                    required
                  >
                    <option value="">Choose a user...</option>
                    {registeredUsers.map(userData => (
                      <option key={userData.id} value={userData.id}>
                        {userData.name} ({userData.currentIssue || 'No active issue'})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Alert Type</label>
                  <select
                    value={alertForm.type}
                    onChange={(e) => setAlertForm(prev => ({ ...prev, type: e.target.value }))}
                  >
                    <option value="general">General</option>
                    <option value="followup">Follow-up</option>
                    <option value="reminder">Reminder</option>
                    <option value="emergency">Emergency</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Subject</label>
                  <input
                    type="text"
                    value={alertForm.subject}
                    onChange={(e) => setAlertForm(prev => ({ ...prev, subject: e.target.value }))}
                    placeholder="Alert subject"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Message</label>
                  <textarea
                    value={alertForm.message}
                    onChange={(e) => setAlertForm(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Alert message"
                    rows="4"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Notification Methods</label>
                  <div className="checkbox-group">
                    {['email', 'sms', 'whatsapp'].map(method => (
                      <label key={method}>
                        <input
                          type="checkbox"
                          checked={alertForm.methods.includes(method)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setAlertForm(prev => ({
                                ...prev,
                                methods: [...prev.methods, method]
                              }));
                            } else {
                              setAlertForm(prev => ({
                                ...prev,
                                methods: prev.methods.filter(m => m !== method)
                              }));
                            }
                          }}
                        />
                        {method === 'email' ? '📧 Email' : 
                         method === 'sms' ? '📱 SMS' : '💬 WhatsApp'}
                      </label>
                    ))}
                  </div>
                  <small>Note: Only methods enabled by the user will be used</small>
                </div>

                <div className="form-actions">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowAlertModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Send Alert
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  // User Dashboard and all existing functionality continues here...
  // Mode Selection/Dashboard with preferences panel
  if (chatMode === 'general' && messages.length === 0) {
    return (
      <div className="app-main">
        <header className="app-header">
          <div className="container">
            <div className="header-content">
              <div className="logo-section">
                <div className="app-logo">🩺</div>
                <div className="logo-text">
                  <h1>{currentContent.title}</h1>
                </div>
              </div>
              
              <div className="header-actions">
                <button 
                  onClick={toggleBotSpeech}
                  className={`speech-toggle-btn ${isBotSpeechEnabled ? 'enabled' : 'disabled'}`}
                  title={isBotSpeechEnabled ? 'Mute Bot Speech' : 'Enable Bot Speech'}
                >
                  {isBotSpeechEnabled ? '🔊' : '🔇'}
                </button>
                <button onClick={handleLogout} className="logout-btn">
                  Logout 🚪
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Enhanced Profile Section with Preferences */}
        <div className="profile-dashboard">
          <div className="container">
            <div className="dashboard-grid">
              {/* User Profile Card */}
              <div className="profile-card">
                <div className="profile-header">
                  <div className="profile-avatar">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <div className="profile-info">
                    <h3>{currentContent.profile.welcome}, {user.name}!</h3>
                    <p>{user.location} • {user.age} years old</p>
                    {user.phone && <p>📱 {user.phone}</p>}
                    <div className="points-display">
                      <span className="points-icon">⭐</span>
                      <span>{userPoints} {currentContent.profile.points}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Daily Quest Card */}
              <div className="quest-card">
                <h4>{currentContent.profile.dailyQuest}</h4>
                <div className="quest-content">
                  <p className="quest-task">{dailyQuest.task}</p>
                  <div className="quest-reward">+{dailyQuest.points} points</div>
                  {!dailyQuest.completed ? (
                    <button onClick={completeQuest} className="quest-btn">
                      {currentContent.profile.completeQuest}
                    </button>
                  ) : (
                    <div className="quest-completed">
                      {currentContent.profile.questCompleted}
                    </div>
                  )}
                </div>
              </div>

              {/* Communication Preferences Card */}
              <div className="preferences-card">
                <h4>📞 Communication Settings</h4>
                <p>Allow admin to contact you via:</p>
                <div className="preference-options">
                  <label className="preference-option">
                    <input
                      type="checkbox"
                      checked={userPreferences.email}
                      onChange={(e) => {
                        const newPrefs = { ...userPreferences, email: e.target.checked };
                        setUserPreferences(newPrefs);
                        // Update in registered users list
                        setRegisteredUsers(prev => prev.map(u => 
                          u.id === user.id ? { ...u, preferences: newPrefs } : u
                        ));
                      }}
                    />
                    <span className="checkmark"></span>
                    📧 Email Notifications
                  </label>
                  
                  <label className="preference-option">
                    <input
                      type="checkbox"
                      checked={userPreferences.sms}
                      onChange={(e) => {
                        const newPrefs = { ...userPreferences, sms: e.target.checked };
                        setUserPreferences(newPrefs);
                        setRegisteredUsers(prev => prev.map(u => 
                          u.id === user.id ? { ...u, preferences: newPrefs } : u
                        ));
                      }}
                    />
                    <span className="checkmark"></span>
                    📱 SMS Messages
                  </label>
                  
                  <label className="preference-option">
                    <input
                      type="checkbox"
                      checked={userPreferences.whatsapp}
                      onChange={(e) => {
                        const newPrefs = { ...userPreferences, whatsapp: e.target.checked };
                        setUserPreferences(newPrefs);
                        setRegisteredUsers(prev => prev.map(u => 
                          u.id === user.id ? { ...u, preferences: newPrefs } : u
                        ));
                      }}
                    />
                    <span className="checkmark"></span>
                    💬 WhatsApp Messages
                  </label>
                </div>
              </div>

              {/* Pandemic Info Card */}
              <div className="pandemic-card">
                <h4>{currentContent.profile.pandemicTitle}</h4>
                <div className="pandemic-stats">
                  <div className="stat">
                    <span className="stat-value">{pandemicData.totalCases}</span>
                    <span className="stat-label">Total Cases</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{pandemicData.activeCases}</span>
                    <span className="stat-label">Active Cases</span>
                  </div>
                </div>
                <div className="share-buttons">
                  <button onClick={() => shareInfo('email')} className="share-btn email">
                    {currentContent.profile.getInfoEmail}
                  </button>
                  <button onClick={() => shareInfo('whatsapp')} className="share-btn whatsapp">
                    {currentContent.profile.getInfoWhatsApp}
                  </button>
                  <button onClick={() => shareInfo('sms')} className="share-btn sms">
                    {currentContent.profile.getInfoSMS}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mode Selection */}
        <div className="mode-selection">
          <div className="container">
            <h2>{currentContent.modes.title}</h2>
            <div className="modes-grid">
              <div className="mode-card" onClick={() => {
                setChatMode('general');
                setMessages([{
                  id: Date.now(),
                  text: currentContent.welcomeMessage,
                  isBot: true
                }]);
              }}>
                <div className="mode-icon">{currentContent.modes.general.icon}</div>
                <h3>{currentContent.modes.general.title}</h3>
                <p>{currentContent.modes.general.desc}</p>
              </div>
              
              <div className="mode-card" onClick={() => {
                setChatMode('symptoms');
                setMessages([{
                  id: Date.now(),
                  text: currentContent.symptomCheckerWelcome,
                  isBot: true
                }]);
              }}>
                <div className="mode-icon">{currentContent.modes.symptoms.icon}</div>
                <h3>{currentContent.modes.symptoms.title}</h3>
                <p>{currentContent.modes.symptoms.desc}</p>
              </div>
              
              <div className="mode-card" onClick={() => setChatMode('myths')}>
                <div className="mode-icon">{currentContent.modes.myths.icon}</div>
                <h3>{currentContent.modes.myths.title}</h3>
                <p>{currentContent.modes.myths.desc}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Myth Buster with Animated Bubbles
  if (chatMode === 'myths') {
    return (
      <div className="myth-buster">
        <header className="app-header">
          <div className="container">
            <div className="header-content">
              <div className="logo-section">
                <div className="app-logo">🩺</div>
                <div className="logo-text">
                  <h1>🔍 Health Myth Buster</h1>
                </div>
              </div>
              
              <div className="header-actions">
                <button onClick={backToDashboard} className="back-btn">
                  {currentContent.backToDashboard}
                </button>
                <button 
                  onClick={toggleBotSpeech}
                  className={`speech-toggle-btn ${isBotSpeechEnabled ? 'enabled' : 'disabled'}`}
                  title={isBotSpeechEnabled ? 'Mute Bot Speech' : 'Enable Bot Speech'}
                >
                  {isBotSpeechEnabled ? '🔊' : '🔇'}
                </button>
                <button onClick={handleLogout} className="logout-btn">
                  Logout 🚪
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="bubbles-container">
          <div className="instructions">
            <h2>Click on the bubbles to learn about health myths!</h2>
            <p>Bubbles will continuously float up from the bottom</p>
          </div>

          {activeBubbles.map((bubble) => (
            <div
              key={bubble.bubbleId}
              className="floating-bubble"
              style={{
                left: `${bubble.x}%`,
                backgroundColor: bubble.color,
                animationDuration: `${bubble.animationDuration}s`
              }}
              onClick={() => openMythDialog(bubble)}
            >
              <span className="bubble-text">{bubble.title}</span>
            </div>
          ))}
        </div>

        {/* Myth Dialog */}
        {selectedMyth && (
          <div className="myth-dialog-overlay" onClick={closeMythDialog}>
            <div className="myth-dialog" onClick={(e) => e.stopPropagation()}>
              <div className="dialog-header">
                <h3>{selectedMyth.title}</h3>
                <button className="close-btn" onClick={closeMythDialog}>×</button>
              </div>
              <div className="dialog-content">
                <div className="myth-status">{selectedMyth.myth}</div>
                <p>{selectedMyth.info}</p>
              </div>
              <div className="dialog-footer">
                <button onClick={closeMythDialog} className="close-dialog-btn">
                  Got it! 👍
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Chat Interface with Robot Avatar
  return (
    <div className="app-main">
      {/* Robot Avatar - Fixed Position */}
      <RobotAvatar isTyping={isLoading} isListening={isListening} />
      
      <header className="app-header">
        <div className="container">
          <div className="header-content">
            <div className="logo-section">
              <div className="app-logo">🩺</div>
              <div className="logo-text">
                <h1>{currentContent.title}</h1>
                <p>{user.name} • Mode: {chatMode.toUpperCase()}</p>
              </div>
            </div>
            
            <div className="header-actions">
              <button onClick={backToDashboard} className="back-btn">
                {currentContent.backToDashboard}
              </button>
              <button 
                onClick={toggleBotSpeech}
                className={`speech-toggle-btn ${isBotSpeechEnabled ? 'enabled' : 'disabled'}`}
                title={isBotSpeechEnabled ? 'Mute Bot Speech' : 'Enable Bot Speech'}
              >
                {isBotSpeechEnabled ? '🔊' : '🔇'}
              </button>
              <button onClick={handleLogout} className="logout-btn">
                Logout 🚪
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          <div className="chat-container">
            <div className="disclaimer">
              {currentContent.disclaimer}
            </div>

            {/* Quick Topics */}
            <div className="quick-topics">
              <h3>{currentContent.quickTopicsTitle}</h3>
              <div className="topics-grid">
                {currentContent.quickTopics[chatMode]?.map((topic, index) => (
                  <button
                    key={index}
                    className="topic-btn"
                    onClick={() => {
                      setInput(topic.query);
                      setTimeout(() => sendMessage(topic.query), 100);
                    }}
                  >
                    {topic.text}
                  </button>
                ))}
              </div>
            </div>

            <div className="messages" ref={chatContainerRef}>
              {messages.map((message) => (
                <div 
                  key={message.id} 
                  className={`message ${message.isBot ? 'bot' : 'user'}`}
                >
                  <div className="message-content">
                    <div className="message-text">
                      {message.text.split('\n').map((line, index) => (
                        <div key={index}>
                          {line.includes('**') ? (
                            <strong>{line.replace(/\*\*/g, '')}</strong>
                          ) : line.startsWith('•') ? (
                            <div className="bullet-point">{line}</div>
                          ) : line}
                        </div>
                      ))}
                    </div>
                    {message.isBot && (
                      <button 
                        className="speak-btn"
                        onClick={() => speakText(message.text)}
                        title="Read aloud"
                      >
                        🔊
                      </button>
                    )}
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="message bot">
                  <div className="message-content typing">
                    <span></span><span></span><span></span>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            <div className="input-area">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder={currentContent.placeholder}
                className="chat-input"
              />
              
              <button 
                className={`voice-btn ${isListening ? 'listening' : ''}`}
                onClick={toggleVoiceInput}
                title={isListening 
                  ? 'Stop listening'
                  : 'Start voice input'
                }
              >
                {isListening ? '🎙️' : '🎤'}
              </button>
              
              <button 
                onClick={() => sendMessage()}
                className="send-btn"
                disabled={!input.trim()}
                title="Send"
              >
                📤
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
