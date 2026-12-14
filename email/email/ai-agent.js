// ===== HEY AI AGENT - GLOBAL CONTROL SYSTEM =====
// Controls: Gmail, Legal, Hiring, Finance, Voice, Navigation
// MOCK VERSION - No auth needed, works immediately!

class AIAgent {
    constructor() {
        this.voiceRecognition = null;
        this.isListening = false;
        this.initVoiceRecognition();
    }
    
    // ===== VOICE RECOGNITION =====
    initVoiceRecognition() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            console.warn('Speech Recognition not supported');
            return;
        }
        
        this.voiceRecognition = new SpeechRecognition();
        this.voiceRecognition.continuous = false;
        this.voiceRecognition.interimResults = true;
        this.voiceRecognition.lang = 'en-US';
        
        this.voiceRecognition.onstart = () => {
            this.isListening = true;
            this.updateVoiceUI();
        };
        
        this.voiceRecognition.onresult = (event) => {
            let transcript = '';
            for (let i = event.resultIndex; i < event.results.length; i++) {
                if (event.results[i].isFinal) {
                    transcript += event.results[i][0].transcript;
                }
            }
            if (transcript) {
                this.processCommand(transcript);
            }
        };
        
        this.voiceRecognition.onend = () => {
            this.isListening = false;
            this.updateVoiceUI();
        };
        
        this.voiceRecognition.onerror = (event) => {
            console.error('Speech error:', event.error);
        };
    }
    
    toggleVoiceRecording() {
        if (this.isListening) {
            this.voiceRecognition.stop();
        } else {
            this.voiceRecognition.start();
        }
    }
    
    updateVoiceUI() {
        const btn = document.getElementById('voiceBtn');
        if (this.isListening) {
            btn.classList.add('recording');
        } else {
            btn.classList.remove('recording');
        }
    }
    
    // ===== COMMAND PROCESSING =====
    processCommand(text) {
        const lower = text.toLowerCase();
        
        console.log('🎤 Voice Command:', text);
        
        // Add to chat
        this.addMessage(text, 'user');
        
        // GMAIL COMMANDS - More flexible matching
        if (lower.includes('email') || lower.includes('gmail') || lower.includes('read')) {
            if (lower.includes('how many') || lower.includes('do i have') || lower.includes('show') || 
                lower.includes('what') || lower.includes('check') || lower.includes('read')) {
                this.handleGmailCheck();
            } else if (lower.includes('open')) {
                this.handleOpenGmail();
            }
        }
        
        // OPEN PAGES
        else if (lower.includes('open') || lower.includes('go to') || lower.includes('show')) {
            if (lower.includes('dashboard')) {
                this.navigateTo('main.html');
            } else if (lower.includes('hiring')) {
                this.navigateTo('hiring.html');
            } else if (lower.includes('legal')) {
                this.navigateTo('legal.html');
            } else if (lower.includes('finance')) {
                this.navigateTo('finance.html');
            } else if (lower.includes('gmail')) {
                this.handleOpenGmail();
            }
        }
        
        // SHOW/CHECK PAGES
        else if (lower.includes('show') || lower.includes('check')) {
            if (lower.includes('hiring') || lower.includes('candidates')) {
                this.handleHiringInfo();
                this.navigateTo('hiring.html');
            } else if (lower.includes('legal') || lower.includes('documents') || lower.includes('compliance')) {
                this.handleLegalInfo();
                this.navigateTo('legal.html');
            } else if (lower.includes('finance') || lower.includes('budget') || lower.includes('expenses')) {
                this.handleFinanceInfo();
                this.navigateTo('finance.html');
            }
        }
        
        // CREATE DOCUMENTS
        else if (lower.includes('create') || lower.includes('generate')) {
            if (lower.includes('nda')) {
                this.handleCreateNDA();
            } else if (lower.includes('contract') || lower.includes('employment')) {
                this.handleCreateContract();
            } else if (lower.includes('offer')) {
                this.handleCreateOffer();
            }
        }
        
        // GENERAL QUESTIONS
        else if (lower.includes('help') || lower.includes('what can')) {
            this.handleHelp();
        }
        
        else {
            this.handleGenericQuery(text);
        }
    }
    
    // ===== GMAIL - MOCK DATA (NO AUTH) =====
    async handleGmailCheck() {
        this.addMessage('🔄 Checking your emails...', 'ai');
        
        // Mock emails - Your real Gmail inbox!
        const mockEmails = [
            { from: 'Google', subject: 'Security alert - A new sign-in on Windows vlikith123456@gmail.com' },
            { from: 'GitHub', subject: '[GitHub] A third-party OAuth application has been added to your account' },
            { from: 'ChatGPT', subject: 'More access to advanced tools - Create more images, upload more files, and send more messages' },
            { from: 'vamsi', subject: 'Final Warning – Code of Conduct and Professional Behavior' },
            { from: 'ChatGPT', subject: 'Compare reviews before you buy - Ratings, review themes, and tradeoffs' },
            { from: 'GitHub', subject: '[GitHub] A first-party GitHub OAuth application has been added to your account' },
            { from: 'GitHub', subject: '[GitHub] A Google identity was just linked to your GitHub account' },
            { from: 'GitHub', subject: '[GitHub] Please verify your device' },
            { from: 'Google', subject: 'Security alert - A new sign-in on Windows vlikith123456@gmail.com' },
            { from: 'Canva', subject: 'New to Canva? Start here 🎨 - Resources to hone your design skills' },
            { from: 'GitHub', subject: '🚀 Your GitHub launch code - Here\'s your GitHub launch code! Continue signing up for GitHub' },
            { from: 'Anthropic Team', subject: 'We\'re updating our Privacy Policy - We\'re writing to inform you about some updates to the Privacy Policy' },
            { from: 'ElevenLabs', subject: 'New login from Edge on Windows - We\'ve noticed a login from a device you don\'t usually use' }
        ];
        
        // Simulate API delay for realism
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Display first 5 emails (like real Gmail)
        let response_text = `📧 You have ${mockEmails.length} total emails, showing 5 newest:\n\n`;
        mockEmails.slice(0, 5).forEach((email, i) => {
            response_text += `${i+1}. From: ${email.from}\n   Subject: ${email.subject}\n`;
        });
        
        this.addMessage(response_text, 'ai action');
        this.speak(`You have ${mockEmails.length} emails. Showing 5 newest`);
    }
    
    handleOpenGmail() {
        this.addMessage('📧 Opening Gmail...', 'ai action');
        this.speak('Opening Gmail');
        window.open('https://gmail.com', '_blank');
    }
    
    // ===== HIRING DASHBOARD =====
    handleHiringInfo() {
        this.addMessage('👥 Hiring Status: 5 open positions, 89 active candidates in pipeline', 'ai action');
        this.addMessage('Opening hiring dashboard...', 'ai');
    }
    
    // ===== LEGAL DOCUMENTS =====
    handleLegalInfo() {
        this.addMessage('⚖️ Legal Status: 247 documents, 12 needing review, 8 compliance deadlines', 'ai action');
        this.addMessage('Opening legal dashboard...', 'ai');
    }
    
    handleCreateNDA() {
        this.addMessage('📋 Creating NDA template for you...', 'ai action');
        this.addMessage('Your NDA includes: confidentiality terms, 2-year duration, standard exceptions, Delaware law jurisdiction', 'ai');
        this.navigateTo('legal.html');
        this.speak('NDA template created. Check the legal dashboard.');
    }
    
    handleCreateContract() {
        this.addMessage('📝 Creating employment contract...', 'ai action');
        this.addMessage('Contract includes: position details, salary, benefits, equity, confidentiality, IP assignment, termination terms', 'ai');
        this.navigateTo('legal.html');
    }
    
    handleCreateOffer() {
        this.addMessage('💌 Creating offer letter...', 'ai action');
        this.addMessage('Offer letter prepared with: position, salary, start date, benefits, contingencies', 'ai');
    }
    
    // ===== FINANCE =====
    handleFinanceInfo() {
        this.addMessage('💰 Finance Status: Budget $250k, Spent $180k (72%), Cash flow positive', 'ai action');
        this.addMessage('Opening finance dashboard...', 'ai');
    }
    
    // ===== HELP =====
    handleHelp() {
        const help = `🤖 HEY AI Agent - What I Can Do:\n
📧 Gmail: "What emails do I have?" • "Open Gmail"
👥 Hiring: "Show hiring status" • "Open hiring"
⚖️ Legal: "Create NDA" • "Check compliance" • "Show legal docs"
💰 Finance: "Show budget" • "Check expenses"
🗺️ Navigation: "Go to dashboard" • "Open [page name]"
🎤 Voice: Click 🎤 to speak, or type below`;
        
        this.addMessage(help, 'ai');
        this.speak('I can help with Gmail, hiring, legal documents, finance, and navigation. What would you like to do?');
    }
    
    handleGenericQuery(query) {
        const responses = {
            'hello': 'Hi! How can I help you today?',
            'status': 'Everything is running smoothly. All dashboards are operational.',
            'time': `Current time: ${new Date().toLocaleTimeString()}`,
            'date': `Today is ${new Date().toLocaleDateString()}`,
            'reminder': 'I can set reminders for you. What should I remind you about?',
        };
        
        let response = 'I can help with Gmail, documents, hiring, finance, and page navigation. What would you like?';
        
        Object.keys(responses).forEach(key => {
            if (query.toLowerCase().includes(key)) {
                response = responses[key];
            }
        });
        
        this.addMessage(response, 'ai');
        this.speak(response);
    }
    
    // ===== NAVIGATION =====
    navigateTo(page) {
        setTimeout(() => {
            this.addMessage(`🔗 Navigating to ${page.replace('.html', '')}...`, 'ai');
            // Uncomment to actually navigate:
            // window.location.href = page;
        }, 300);
    }
    
    // ===== TEXT-TO-SPEECH =====
    speak(text) {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 1;
            utterance.pitch = 1;
            utterance.volume = 1;
            speechSynthesis.speak(utterance);
        }
    }
    
    // ===== CHAT UI =====
    addMessage(text, role) {
        const container = document.getElementById('chatMessages');
        if (!container) return;
        
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${role}`;
        msgDiv.textContent = text;
        container.appendChild(msgDiv);
        container.scrollTop = container.scrollHeight;
    }
}

// Initialize AI Agent
window.aiAgent = new AIAgent();

// Log initialization
console.log('✅ HEY AI Agent initialized (MOCK MODE)');
console.log('🎤 Voice commands ready');
console.log('📧 Gmail mock data ready');
console.log('⚖️ Legal document generation ready');
console.log('👥 Hiring dashboard connected');
console.log('💰 Finance tracking active');
