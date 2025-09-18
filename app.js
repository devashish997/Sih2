// Enhanced Global State Management
const gameState = {
    currentGame: null,
    theme: 'auto',
    currentTestimonial: 0,
    statsAnimated: false,
    codeRunner: {
        level: 1,
        moves: 0,
        score: 0,
        program: [],
        playerPos: { x: 0, y: 4 },
        currentLevel: null,
        objectives: []
    },
    cyberQuest: {
        score: 0,
        questionNumber: 1,
        totalQuestions: 0,
        correctAnswers: 0,
        currentQuestion: null,
        usedQuestions: [],
        questionPool: []
    },
    memoryChallenge: {
        level: 1,
        score: 0,
        sequence: [],
        playerSequence: [],
        sequenceLength: 3,
        gameActive: false,
        showingSequence: false,
        currentStep: 0,
        timeLimit: 10,
        timer: null,
        startTime: 0
    },
    userProfile: {
        gamesPlayed: 0,
        totalScore: 0,
        achievements: ['first_steps'],
        hoursPlayed: 0,
        skillsImproved: 0
    }
};

// Enhanced Game Data with rich content
const gameData = {
    platformStats: {
        totalUsers: 125000,
        gamesPlayed: 450000,
        skillsImproved: 87,
        successRate: 94,
        averagePlayTime: "15 mins"
    },
    testimonials: [
        {
            name: "Sarah Chen",
            role: "Computer Science Student", 
            avatar: "👩‍💻",
            text: "This platform transformed how I learn programming concepts. The visual approach makes complex algorithms so much easier to understand!",
            rating: 5,
            game: "Code Runner"
        },
        {
            name: "Michael Rodriguez",
            role: "IT Security Analyst",
            avatar: "👨‍💼", 
            text: "Cyber Quest helped me identify security threats I never knew existed. Essential training for anyone in tech!",
            rating: 5,
            game: "Cyber Quest"
        },
        {
            name: "Emma Johnson",
            role: "UX Designer",
            avatar: "👩‍🎨",
            text: "The Memory Challenge improved my focus and pattern recognition skills dramatically. Great for cognitive development!",
            rating: 4,
            game: "Memory Challenge"
        }
    ],
    gameDetails: {
        codeRunner: {
            title: "Code Runner",
            subtitle: "Visual Programming Adventure",
            description: "Master programming fundamentals through intuitive drag-and-drop gameplay. Build logical thinking, understand algorithms, and learn coding concepts without writing a single line of code.",
            features: ["Visual Programming", "Algorithm Logic", "Problem Solving", "Pattern Recognition"],
            difficulty: "Beginner to Advanced",
            estimatedTime: "10-20 minutes per level",
            skillsLearned: ["Algorithmic Thinking", "Sequential Logic", "Debugging", "Optimization"],
            rating: 4.8,
            reviews: 1250,
            completionRate: 87
        },
        cyberQuest: {
            title: "Cyber Quest",
            subtitle: "Cybersecurity Awareness Challenge", 
            description: "Become a cybersecurity expert through real-world scenarios and threat simulations. Learn to identify phishing, secure networks, and protect digital assets through interactive challenges.",
            features: ["Threat Detection", "Security Analysis", "Risk Assessment", "Incident Response"],
            difficulty: "Intermediate",
            estimatedTime: "5-15 minutes per session",
            skillsLearned: ["Phishing Detection", "Network Security", "Data Protection", "Threat Analysis"],
            rating: 4.9,
            reviews: 980,
            completionRate: 72
        },
        memoryChallenge: {
            title: "Memory Challenge",
            subtitle: "Cognitive Enhancement Game",
            description: "Enhance your memory, concentration, and cognitive abilities through progressive pattern challenges. Improve working memory and develop mental agility essential for tech careers.",
            features: ["Pattern Recognition", "Working Memory", "Concentration", "Cognitive Speed"],
            difficulty: "Easy to Expert", 
            estimatedTime: "5-10 minutes per session",
            skillsLearned: ["Memory Retention", "Focus Control", "Pattern Analysis", "Mental Agility"],
            rating: 4.7,
            reviews: 756,
            completionRate: 91
        }
    },
    achievements: [
        {id: "first_steps", name: "First Steps", description: "Complete your first game", icon: "🏆", rarity: "common"},
        {id: "code_master", name: "Code Master", description: "Complete all Code Runner levels", icon: "👨‍💻", rarity: "rare"},
        {id: "cyber_guardian", name: "Cyber Guardian", description: "Perfect score in Cyber Quest", icon: "🛡️", rarity: "epic"},
        {id: "memory_expert", name: "Memory Expert", description: "Reach level 10 in Memory Challenge", icon: "🧠", rarity: "legendary"}
    ],
    learningResources: [
        {title: "Introduction to Algorithms", category: "Programming", readTime: "8 min"},
        {title: "Cybersecurity Best Practices", category: "Security", readTime: "12 min"},
        {title: "Memory and Learning Techniques", category: "Cognitive Science", readTime: "6 min"}
    ],
    codeRunnerLevels: [
        {
            id: 1,
            name: "First Steps",
            grid: [
                ["", "", "", "", ""],
                ["", "🧱", "", "💎", ""], 
                ["", "🧱", "", "🧱", ""],
                ["", "", "", "", ""],
                ["🤖", "", "🧱", "", "🎯"]
            ],
            playerPos: { x: 0, y: 4 },
            objectives: ["🎯 Reach the goal", "💎 Collect all items", "⚡ Complete in under 10 moves"],
            optimalMoves: 8
        }
    ],
    cyberQuestQuestions: [
        {
            id: 1,
            question: "You receive an email from 'security@yourbank.com' saying your account will be suspended in 24 hours. The email has a link to 'fake-bank-verification.net'. This is:",
            options: ["Safe - it's from my bank", "Suspicious - but probably okay", "Phishing - definitely dangerous"],
            correct: 2,
            explanation: "This is a classic phishing attempt using urgency tactics and a suspicious domain that doesn't match the claimed sender.",
            category: "Email Security"
        },
        {
            id: 2,
            question: "A website URL shows 'amazom.com' instead of 'amazon.com'. This is:",
            options: ["A legitimate alternate domain", "A typo by Amazon", "Domain spoofing/typosquatting"],
            correct: 2,
            explanation: "This is typosquatting - using a misspelled version of a popular domain to trick users.",
            category: "Domain Security"
        },
        {
            id: 3,
            question: "Which password is most secure?",
            options: ["password123", "P@ssw0rd2024!", "MyDog'sName!IsMax123"],
            correct: 2,
            explanation: "Longer passphrases with mixed characters are more secure than complex but short passwords.",
            category: "Password Security"
        },
        {
            id: 4,
            question: "What should you do if you receive a suspicious attachment in an email?",
            options: ["Open it to see what it is", "Download and scan with antivirus first", "Do not open it and report to IT"],
            correct: 2,
            explanation: "Never open suspicious attachments. Report them to your IT security team immediately.",
            category: "Email Security"
        },
        {
            id: 5,
            question: "Two-factor authentication (2FA) provides:",
            options: ["Just password protection", "An extra layer of security", "Only SMS verification"],
            correct: 1,
            explanation: "2FA adds an additional security layer beyond just passwords, significantly improving account security.",
            category: "Authentication"
        },
        {
            id: 6,
            question: "A popup claiming 'Your computer is infected! Call this number immediately' is:",
            options: ["A helpful security alert", "Probably legitimate tech support", "A scareware/tech support scam"],
            correct: 2,
            explanation: "These are classic tech support scams designed to trick users into paying for fake computer repairs.",
            category: "Scam Awareness"
        }
    ]
};

// Enhanced Screen Navigation Functions
function showWelcome() {
    console.log('Navigating to welcome screen');
    hideAllScreens();
    const welcomeScreen = document.getElementById('welcome-screen');
    if (welcomeScreen) {
        welcomeScreen.classList.add('active');
        
        // Animate stats if not already animated
        if (!gameState.statsAnimated) {
            setTimeout(() => {
                animateStats();
                gameState.statsAnimated = true;
            }, 500);
        }
        
        // Start testimonial carousel
        startTestimonialCarousel();
    }
}

function showGameSelection() {
    console.log('Navigating to game selection screen');
    hideAllScreens();
    const gameSelectionScreen = document.getElementById('game-selection');
    if (gameSelectionScreen) {
        gameSelectionScreen.classList.add('active');
        updateQuickStats();
    }
}

function showAbout() {
    console.log('Navigating to about screen');
    hideAllScreens();
    const aboutScreen = document.getElementById('about-screen');
    if (aboutScreen) {
        aboutScreen.classList.add('active');
    }
}

function showResources() {
    console.log('Navigating to resources screen');
    hideAllScreens();
    const resourcesScreen = document.getElementById('resources-screen');
    if (resourcesScreen) {
        resourcesScreen.classList.add('active');
    }
}

function showProfile() {
    console.log('Navigating to profile screen');
    hideAllScreens();
    const profileScreen = document.getElementById('profile-screen');
    if (profileScreen) {
        profileScreen.classList.add('active');
        updateProfileDisplay();
    }
}

function hideAllScreens() {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
    stopTestimonialCarousel();
}

// Animated Statistics Counter
function animateStats() {
    const statElements = document.querySelectorAll('.stat-number[data-target]');
    
    statElements.forEach(element => {
        const target = parseInt(element.dataset.target);
        const duration = 2000; // 2 seconds
        const startTime = performance.now();
        const startValue = 0;
        
        function updateNumber(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue = Math.floor(startValue + (target - startValue) * easeOutQuart);
            
            element.textContent = formatNumber(currentValue);
            
            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            } else {
                element.textContent = formatNumber(target);
            }
        }
        
        requestAnimationFrame(updateNumber);
    });
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// Testimonials Carousel
let testimonialInterval;

function startTestimonialCarousel() {
    showTestimonial(0);
    testimonialInterval = setInterval(() => {
        nextTestimonial();
    }, 5000);
}

function stopTestimonialCarousel() {
    if (testimonialInterval) {
        clearInterval(testimonialInterval);
        testimonialInterval = null;
    }
}

function showTestimonial(index) {
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    
    testimonials.forEach(card => card.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    if (testimonials[index]) {
        testimonials[index].classList.add('active');
        if (dots[index]) {
            dots[index].classList.add('active');
        }
        gameState.currentTestimonial = index;
    }
}

function nextTestimonial() {
    const nextIndex = (gameState.currentTestimonial + 1) % gameData.testimonials.length;
    showTestimonial(nextIndex);
}

function previousTestimonial() {
    const prevIndex = gameState.currentTestimonial === 0 
        ? gameData.testimonials.length - 1 
        : gameState.currentTestimonial - 1;
    showTestimonial(prevIndex);
}

// Theme Toggle
function toggleTheme() {
    const body = document.body;
    const themeToggle = document.querySelector('.theme-toggle');
    
    if (body.dataset.colorScheme === 'dark') {
        body.dataset.colorScheme = 'light';
        if (themeToggle) themeToggle.textContent = '🌙';
        gameState.theme = 'light';
    } else {
        body.dataset.colorScheme = 'dark';
        if (themeToggle) themeToggle.textContent = '☀️';
        gameState.theme = 'dark';
    }
}

// Game Detail Modal
function showGameDetails(gameType) {
    const modal = document.getElementById('game-detail-modal');
    const title = document.getElementById('modal-game-title');
    const content = document.getElementById('modal-game-content');
    const playBtn = document.getElementById('modal-play-btn');
    
    if (!modal || !title || !content || !playBtn) return;
    
    const gameDetail = gameData.gameDetails[gameType];
    if (!gameDetail) return;
    
    title.textContent = gameDetail.title;
    
    content.innerHTML = `
        <div class="game-detail-content">
            <div class="game-detail-header">
                <h3>${gameDetail.subtitle}</h3>
                <div class="detail-rating">
                    <span class="stars">${'⭐'.repeat(Math.floor(gameDetail.rating))}</span>
                    <span>${gameDetail.rating} (${gameDetail.reviews.toLocaleString()} reviews)</span>
                </div>
            </div>
            
            <p class="detail-description">${gameDetail.description}</p>
            
            <div class="detail-section">
                <h4>🎯 Key Features</h4>
                <div class="feature-tags">
                    ${gameDetail.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
                </div>
            </div>
            
            <div class="detail-section">
                <h4>📚 Skills You'll Learn</h4>
                <ul class="skills-list">
                    ${gameDetail.skillsLearned.map(skill => `<li>${skill}</li>`).join('')}
                </ul>
            </div>
            
            <div class="detail-stats">
                <div class="detail-stat">
                    <span class="stat-label">Difficulty:</span>
                    <span class="stat-value">${gameDetail.difficulty}</span>
                </div>
                <div class="detail-stat">
                    <span class="stat-label">Time per Session:</span>
                    <span class="stat-value">${gameDetail.estimatedTime}</span>
                </div>
                <div class="detail-stat">
                    <span class="stat-label">Completion Rate:</span>
                    <span class="stat-value success">${gameDetail.completionRate}%</span>
                </div>
            </div>
        </div>
    `;
    
    playBtn.onclick = () => {
        closeGameDetails();
        startGame(gameType);
    };
    
    modal.classList.remove('hidden');
    if (document.body) {
        document.body.style.overflow = 'hidden';
    }
}

function closeGameDetails() {
    const modal = document.getElementById('game-detail-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
    if (document.body) {
        document.body.style.overflow = 'auto';
    }
}

// Quick Stats Update
function updateQuickStats() {
    const profile = gameState.userProfile;
    const quickStats = document.querySelectorAll('.quick-stat .stat-number');
    
    if (quickStats.length >= 3) {
        quickStats[0].textContent = profile.achievements.length;
        quickStats[1].textContent = Math.floor(profile.hoursPlayed);
        quickStats[2].textContent = profile.skillsImproved;
    }
}

// Profile Display Update
function updateProfileDisplay() {
    const profile = gameState.userProfile;
    const achievementBadges = document.querySelectorAll('.achievement-badge');
    
    achievementBadges.forEach((badge, index) => {
        const achievement = gameData.achievements[index];
        if (achievement && profile.achievements.includes(achievement.id)) {
            badge.classList.remove('locked');
        } else {
            badge.classList.add('locked');
        }
    });
}

// Enhanced Game Functions
function startGame(gameType) {
    console.log(`Starting game: ${gameType}`);
    hideAllScreens();
    gameState.currentGame = gameType;
    gameState.userProfile.gamesPlayed++;
    
    switch (gameType) {
        case 'codeRunner':
            const codeRunnerScreen = document.getElementById('code-runner-game');
            if (codeRunnerScreen) {
                codeRunnerScreen.classList.add('active');
                initCodeRunner();
            }
            break;
        case 'cyberQuest':
            const cyberQuestScreen = document.getElementById('cyber-quest-game');
            if (cyberQuestScreen) {
                cyberQuestScreen.classList.add('active');
                initCyberQuest();
            }
            break;
        case 'memoryChallenge':
            const memoryChallengeScreen = document.getElementById('memory-challenge-game');
            if (memoryChallengeScreen) {
                memoryChallengeScreen.classList.add('active');
                initMemoryChallenge();
            }
            break;
    }
}

// Code Runner Game Functions
function initCodeRunner() {
    const state = gameState.codeRunner;
    state.level = 1;
    state.moves = 0;
    state.score = 0;
    state.program = [];
    
    loadCodeRunnerLevel(1);
    setupCodeRunnerDragDrop();
    updateCodeRunnerDisplay();
}

function loadCodeRunnerLevel(levelId) {
    const level = gameData.codeRunnerLevels.find(l => l.id === levelId);
    if (!level) return;
    
    gameState.codeRunner.currentLevel = level;
    gameState.codeRunner.playerPos = { ...level.playerPos };
    gameState.codeRunner.objectives = [...level.objectives];
    
    renderCodeRunnerGrid();
    renderObjectives();
}

function renderCodeRunnerGrid() {
    const grid = document.getElementById('cr-grid');
    if (!grid) return;
    
    const level = gameState.codeRunner.currentLevel;
    if (!level) return;
    
    grid.innerHTML = '';
    
    for (let y = 0; y < level.grid.length; y++) {
        for (let x = 0; x < level.grid[y].length; x++) {
            const cell = document.createElement('div');
            cell.className = 'grid-cell';
            cell.dataset.x = x;
            cell.dataset.y = y;
            
            const cellContent = level.grid[y][x];
            if (cellContent === '🧱') {
                cell.classList.add('wall');
                cell.textContent = '🧱';
            } else if (cellContent === '🎯') {
                cell.classList.add('goal');
                cell.textContent = '🎯';
            } else if (cellContent === '💎') {
                cell.textContent = '💎';
            }
            
            if (x === gameState.codeRunner.playerPos.x && y === gameState.codeRunner.playerPos.y) {
                cell.classList.add('player');
                cell.textContent = '🤖';
            }
            
            grid.appendChild(cell);
        }
    }
}

function renderObjectives() {
    const list = document.getElementById('objectives-list');
    if (!list) return;
    
    list.innerHTML = '';
    
    gameState.codeRunner.objectives.forEach(objective => {
        const li = document.createElement('li');
        li.textContent = objective;
        list.appendChild(li);
    });
}

function setupCodeRunnerDragDrop() {
    const programSequence = document.getElementById('program-sequence');
    if (!programSequence) return;
    
    programSequence.addEventListener('dragover', (e) => {
        e.preventDefault();
        programSequence.classList.add('drag-over');
    });
    
    programSequence.addEventListener('dragleave', () => {
        programSequence.classList.remove('drag-over');
    });
    
    programSequence.addEventListener('drop', (e) => {
        e.preventDefault();
        programSequence.classList.remove('drag-over');
        
        const command = e.dataTransfer.getData('text/plain');
        addCommandToProgram(command);
    });
    
    document.querySelectorAll('.command-block').forEach(block => {
        block.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', block.dataset.command);
        });
    });
}

function addCommandToProgram(command) {
    gameState.codeRunner.program.push(command);
    renderProgram();
}

function renderProgram() {
    const sequence = document.getElementById('program-sequence');
    if (!sequence) return;
    
    sequence.innerHTML = '';
    
    gameState.codeRunner.program.forEach((command, index) => {
        const commandDiv = document.createElement('div');
        commandDiv.className = 'program-command';
        commandDiv.textContent = getCommandDisplay(command);
        commandDiv.onclick = () => removeCommand(index);
        sequence.appendChild(commandDiv);
    });
}

function getCommandDisplay(command) {
    const displays = {
        'moveUp': '↑',
        'moveDown': '↓',
        'moveLeft': '←',
        'moveRight': '→',
        'collect': '🔧'
    };
    return displays[command] || command;
}

function removeCommand(index) {
    gameState.codeRunner.program.splice(index, 1);
    renderProgram();
}

function clearProgram() {
    gameState.codeRunner.program = [];
    renderProgram();
}

function runProgram() {
    if (gameState.codeRunner.program.length === 0) return;
    
    const commands = [...gameState.codeRunner.program];
    gameState.codeRunner.moves = 0;
    
    let commandIndex = 0;
    
    function executeNextCommand() {
        if (commandIndex >= commands.length) {
            checkObjectives();
            return;
        }
        
        const command = commands[commandIndex];
        executeCommand(command);
        commandIndex++;
        
        setTimeout(executeNextCommand, 500);
    }
    
    executeNextCommand();
}

function executeCommand(command) {
    const state = gameState.codeRunner;
    const level = state.currentLevel;
    
    if (!level) return;
    
    state.moves++;
    
    switch (command) {
        case 'moveUp':
            if (state.playerPos.y > 0 && level.grid[state.playerPos.y - 1][state.playerPos.x] !== '🧱') {
                state.playerPos.y--;
            }
            break;
        case 'moveDown':
            if (state.playerPos.y < level.grid.length - 1 && level.grid[state.playerPos.y + 1][state.playerPos.x] !== '🧱') {
                state.playerPos.y++;
            }
            break;
        case 'moveLeft':
            if (state.playerPos.x > 0 && level.grid[state.playerPos.y][state.playerPos.x - 1] !== '🧱') {
                state.playerPos.x--;
            }
            break;
        case 'moveRight':
            if (state.playerPos.x < level.grid[0].length - 1 && level.grid[state.playerPos.y][state.playerPos.x + 1] !== '🧱') {
                state.playerPos.x++;
            }
            break;
        case 'collect':
            const currentCell = level.grid[state.playerPos.y][state.playerPos.x];
            if (currentCell === '💎') {
                level.grid[state.playerPos.y][state.playerPos.x] = '';
                state.score += 10;
            }
            break;
    }
    
    renderCodeRunnerGrid();
    updateCodeRunnerDisplay();
}

function checkObjectives() {
    const state = gameState.codeRunner;
    const level = state.currentLevel;
    
    if (!level) return;
    
    if (level.grid[state.playerPos.y][state.playerPos.x] === '🎯') {
        state.score += 50;
        if (state.moves <= level.optimalMoves) {
            state.score += 25;
        }
        gameState.userProfile.totalScore += state.score;
        gameState.userProfile.skillsImproved++;
    }
    
    updateCodeRunnerDisplay();
}

function updateCodeRunnerDisplay() {
    const state = gameState.codeRunner;
    const levelEl = document.getElementById('cr-level');
    const movesEl = document.getElementById('cr-moves');
    const scoreEl = document.getElementById('cr-score');
    
    if (levelEl) levelEl.textContent = state.level;
    if (movesEl) movesEl.textContent = state.moves;
    if (scoreEl) scoreEl.textContent = state.score;
}

// Cyber Quest Game Functions
function initCyberQuest() {
    const state = gameState.cyberQuest;
    
    state.score = 0;
    state.questionNumber = 1;
    state.totalQuestions = 0;
    state.correctAnswers = 0;
    state.usedQuestions = [];
    state.questionPool = [...gameData.cyberQuestQuestions];
    
    updateCyberQuestDisplay();
    loadNextQuestion();
}

function loadNextQuestion() {
    const state = gameState.cyberQuest;
    
    let availableQuestions = state.questionPool.filter(q => !state.usedQuestions.includes(q.id));
    
    if (availableQuestions.length === 0) {
        state.usedQuestions = [];
        availableQuestions = [...state.questionPool];
    }
    
    const randomIndex = Math.floor(Math.random() * availableQuestions.length);
    const question = availableQuestions[randomIndex];
    
    state.currentQuestion = question;
    state.usedQuestions.push(question.id);
    
    renderQuestion(question);
    
    const feedback = document.getElementById('cq-feedback');
    const nextBtn = document.getElementById('cq-next');
    if (feedback) {
        feedback.classList.remove('show', 'correct', 'incorrect');
    }
    if (nextBtn) {
        nextBtn.style.display = 'none';
    }
}

function renderQuestion(question) {
    const categoryEl = document.getElementById('cq-category');
    const questionEl = document.getElementById('cq-question');
    const optionsList = document.getElementById('cq-options');
    
    if (categoryEl) categoryEl.textContent = question.category;
    if (questionEl) questionEl.textContent = question.question;
    
    if (optionsList) {
        optionsList.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option-button';
            button.textContent = option;
            button.onclick = () => selectAnswer(index);
            optionsList.appendChild(button);
        });
    }
}

function selectAnswer(selectedIndex) {
    const state = gameState.cyberQuest;
    const question = state.currentQuestion;
    
    if (!question) return;
    
    const options = document.querySelectorAll('.option-button');
    options.forEach((btn, index) => {
        btn.disabled = true;
        btn.onclick = null;
        
        if (index === question.correct) {
            btn.classList.add('correct');
        } else if (index === selectedIndex && index !== question.correct) {
            btn.classList.add('incorrect');
        }
        
        if (index === selectedIndex) {
            btn.classList.add('selected');
        }
    });
    
    state.totalQuestions++;
    
    const isCorrect = selectedIndex === question.correct;
    
    if (isCorrect) {
        state.correctAnswers++;
        state.score += 10;
        gameState.userProfile.totalScore += 10;
    }
    
    showQuestionFeedback(isCorrect, question.explanation);
    updateCyberQuestDisplay();
    
    const nextBtn = document.getElementById('cq-next');
    if (nextBtn) {
        nextBtn.style.display = 'inline-block';
        nextBtn.onclick = nextQuestion;
    }
}

function showQuestionFeedback(isCorrect, explanation) {
    const feedback = document.getElementById('cq-feedback');
    if (!feedback) return;
    
    const feedbackClass = isCorrect ? 'correct' : 'incorrect';
    const feedbackTitle = isCorrect ? '✅ Correct!' : '❌ Incorrect';
    
    feedback.className = `question-feedback show ${feedbackClass}`;
    feedback.innerHTML = `
        <div class="feedback-text">${feedbackTitle}</div>
        <div class="feedback-explanation">${explanation}</div>
    `;
}

function nextQuestion() {
    const state = gameState.cyberQuest;
    state.questionNumber++;
    loadNextQuestion();
    updateCyberQuestDisplay();
}

function updateCyberQuestDisplay() {
    const state = gameState.cyberQuest;
    const scoreEl = document.getElementById('cq-score');
    const questionEl = document.getElementById('cq-question-number');
    const accuracyEl = document.getElementById('cq-accuracy');
    
    if (scoreEl) scoreEl.textContent = state.score;
    if (questionEl) questionEl.textContent = state.questionNumber;
    
    if (accuracyEl) {
        const accuracy = state.totalQuestions > 0 ? 
            Math.round((state.correctAnswers / state.totalQuestions) * 100) : 100;
        accuracyEl.textContent = `${accuracy}%`;
    }
}

// Memory Challenge Game Functions
function initMemoryChallenge() {
    const state = gameState.memoryChallenge;
    
    state.level = 1;
    state.score = 0;
    state.sequence = [];
    state.playerSequence = [];
    state.sequenceLength = 3;
    state.gameActive = false;
    state.showingSequence = false;
    state.currentStep = 0;
    
    if (state.timer) {
        clearInterval(state.timer);
        state.timer = null;
    }
    
    updateMemoryDisplay();
    setupMemoryButtons();
    
    const startBtn = document.getElementById('mc-start');
    const resetBtn = document.getElementById('mc-reset');
    
    if (startBtn) startBtn.style.display = 'inline-block';
    if (resetBtn) resetBtn.style.display = 'none';
}

function setupMemoryButtons() {
    const buttons = document.querySelectorAll('.memory-button');
    buttons.forEach(button => {
        button.onclick = () => handleMemoryButtonClick(button.dataset.color);
        button.classList.remove('disabled', 'active');
    });
}

function startMemoryGame() {
    const state = gameState.memoryChallenge;
    
    state.gameActive = true;
    state.showingSequence = true;
    state.sequence = generateMemorySequence();
    state.playerSequence = [];
    state.currentStep = 0;
    state.startTime = Date.now();
    
    const startBtn = document.getElementById('mc-start');
    const resetBtn = document.getElementById('mc-reset');
    
    if (startBtn) startBtn.style.display = 'none';
    if (resetBtn) resetBtn.style.display = 'inline-block';
    
    disableMemoryButtons();
    showSequence();
}

function generateMemorySequence() {
    const colors = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];
    const sequence = [];
    const length = gameState.memoryChallenge.sequenceLength;
    
    for (let i = 0; i < length; i++) {
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        sequence.push(randomColor);
    }
    
    return sequence;
}

function showSequence() {
    const state = gameState.memoryChallenge;
    
    updateGameStatus('Watch the sequence...');
    
    let currentIndex = 0;
    
    function showNextColor() {
        if (currentIndex >= state.sequence.length) {
            state.showingSequence = false;
            enableMemoryButtons();
            updateGameStatus('Repeat the sequence!');
            startTimer();
            return;
        }
        
        const color = state.sequence[currentIndex];
        const button = document.querySelector(`[data-color="${color}"]`);
        
        if (button) {
            button.classList.add('active');
            
            setTimeout(() => {
                button.classList.remove('active');
                currentIndex++;
                setTimeout(showNextColor, 200);
            }, 600);
        } else {
            currentIndex++;
            setTimeout(showNextColor, 200);
        }
    }
    
    setTimeout(showNextColor, 1000);
}

function handleMemoryButtonClick(color) {
    const state = gameState.memoryChallenge;
    
    if (!state.gameActive || state.showingSequence || !color) return;
    
    const button = document.querySelector(`[data-color="${color}"]`);
    if (button) {
        button.classList.add('active');
        setTimeout(() => button.classList.remove('active'), 200);
    }
    
    state.playerSequence.push(color);
    
    if (state.playerSequence[state.currentStep] !== state.sequence[state.currentStep]) {
        handleMemoryGameOver(false);
        return;
    }
    
    state.currentStep++;
    
    if (state.currentStep >= state.sequence.length) {
        handleMemoryGameOver(true);
    }
    
    updateProgressBar();
}

function handleMemoryGameOver(success) {
    const state = gameState.memoryChallenge;
    
    if (state.timer) {
        clearInterval(state.timer);
        state.timer = null;
    }
    
    disableMemoryButtons();
    
    if (success) {
        const timeTaken = Math.floor((Date.now() - state.startTime) / 1000);
        const timeBonus = Math.max(0, state.timeLimit - timeTaken);
        const levelScore = state.sequenceLength * 10 + timeBonus;
        state.score += levelScore;
        gameState.userProfile.totalScore += levelScore;
        gameState.userProfile.skillsImproved++;
        
        updateGameStatus(`✅ Success! +${levelScore} points`);
        
        setTimeout(() => {
            state.level++;
            state.sequenceLength = Math.min(8, 3 + state.level - 1);
            state.timeLimit = Math.max(5, 15 - state.level);
            updateMemoryDisplay();
            
            setTimeout(startMemoryGame, 1500);
        }, 2000);
        
    } else {
        updateGameStatus('❌ Wrong sequence! Try again.');
        
        setTimeout(() => {
            const startBtn = document.getElementById('mc-start');
            const resetBtn = document.getElementById('mc-reset');
            
            if (startBtn) startBtn.style.display = 'inline-block';
            if (resetBtn) resetBtn.style.display = 'none';
            
            updateGameStatus('Get ready! Watch the sequence...');
        }, 2000);
    }
    
    state.gameActive = false;
    updateMemoryDisplay();
}

function enableMemoryButtons() {
    document.querySelectorAll('.memory-button').forEach(button => {
        button.classList.remove('disabled');
    });
}

function disableMemoryButtons() {
    document.querySelectorAll('.memory-button').forEach(button => {
        button.classList.add('disabled');
    });
}

function startTimer() {
    const state = gameState.memoryChallenge;
    let timeLeft = state.timeLimit;
    
    const timerEl = document.getElementById('mc-timer');
    if (timerEl) {
        timerEl.textContent = `Time: ${timeLeft}s`;
    }
    
    state.timer = setInterval(() => {
        timeLeft--;
        if (timerEl) {
            timerEl.textContent = `Time: ${timeLeft}s`;
        }
        
        if (timeLeft <= 0) {
            handleMemoryGameOver(false);
        }
    }, 1000);
}

function updateProgressBar() {
    const state = gameState.memoryChallenge;
    const progressEl = document.getElementById('mc-progress');
    
    if (progressEl) {
        const progress = (state.currentStep / state.sequence.length) * 100;
        progressEl.style.width = `${progress}%`;
    }
}

function updateGameStatus(message) {
    const statusEl = document.getElementById('mc-status');
    if (statusEl) {
        statusEl.textContent = message;
    }
}

function updateMemoryDisplay() {
    const state = gameState.memoryChallenge;
    const levelEl = document.getElementById('mc-level');
    const scoreEl = document.getElementById('mc-score');
    const sequenceEl = document.getElementById('mc-sequence-length');
    const timerEl = document.getElementById('mc-timer');
    const progressEl = document.getElementById('mc-progress');
    
    if (levelEl) levelEl.textContent = state.level;
    if (scoreEl) scoreEl.textContent = state.score;
    if (sequenceEl) sequenceEl.textContent = state.sequenceLength;
    if (timerEl) timerEl.textContent = `Time: ${state.timeLimit}s`;
    if (progressEl) progressEl.style.width = '0%';
}

function resetMemoryGame() {
    const state = gameState.memoryChallenge;
    
    if (state.timer) {
        clearInterval(state.timer);
        state.timer = null;
    }
    
    state.gameActive = false;
    state.showingSequence = false;
    
    enableMemoryButtons();
    updateGameStatus('Get ready! Watch the sequence...');
    
    const startBtn = document.getElementById('mc-start');
    const resetBtn = document.getElementById('mc-reset');
    const progressEl = document.getElementById('mc-progress');
    
    if (startBtn) startBtn.style.display = 'inline-block';
    if (resetBtn) resetBtn.style.display = 'none';
    if (progressEl) progressEl.style.width = '0%';
}

// Initialize the enhanced application
document.addEventListener('DOMContentLoaded', () => {
    console.log('Tech Gaming Hub initializing...');
    
    // Set initial theme
    try {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        const themeToggle = document.querySelector('.theme-toggle');
        
        if (prefersDark) {
            document.body.dataset.colorScheme = 'dark';
            if (themeToggle) themeToggle.textContent = '☀️';
        } else {
            if (themeToggle) themeToggle.textContent = '🌙';
        }
    } catch (e) {
        console.warn('Theme detection failed:', e);
    }
    
    // Initialize welcome screen
    showWelcome();
    
    // Event listeners
    document.addEventListener('click', (e) => {
        if (e.target && e.target.classList.contains('modal-overlay')) {
            closeGameDetails();
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeGameDetails();
        }
    });
    
    console.log('Tech Gaming Hub initialized successfully!');
});

// Make all functions globally accessible
if (typeof window !== 'undefined') {
    window.showWelcome = showWelcome;
    window.showGameSelection = showGameSelection;
    window.showAbout = showAbout;
    window.showResources = showResources;
    window.showProfile = showProfile;
    window.startGame = startGame;
    window.showGameDetails = showGameDetails;
    window.closeGameDetails = closeGameDetails;
    window.nextTestimonial = nextTestimonial;
    window.previousTestimonial = previousTestimonial;
    window.showTestimonial = showTestimonial;
    window.toggleTheme = toggleTheme;
    window.nextQuestion = nextQuestion;
    window.selectAnswer = selectAnswer;
    window.startMemoryGame = startMemoryGame;
    window.resetMemoryGame = resetMemoryGame;
    window.runProgram = runProgram;
    window.clearProgram = clearProgram;
}