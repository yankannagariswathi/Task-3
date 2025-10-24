// Application Data
const appData = {
  "companyTypes": {
    "product": {
      "name": "Product-Based Companies",
      "description": "FAANG and tech giants focusing on algorithms and system design",
      "companies": ["Google", "Microsoft", "Amazon", "Facebook", "Apple"],
      "rounds": ["Online Coding Test", "Technical Interview", "System Design", "HR Round"],
      "focusAreas": ["Data Structures & Algorithms", "System Design", "Problem Solving", "Technical Depth"],
      "questions": {
        "technical": [
          "Implement a function to find the longest palindromic substring",
          "Design a data structure that supports insert, delete, and getRandom in O(1)",
          "Explain the time complexity of quicksort and when it performs poorly",
          "How would you detect a cycle in a linked list?",
          "Implement binary search and analyze its time complexity"
        ],
        "systemDesign": [
          "Design a chat application like WhatsApp",
          "How would you design a URL shortening service like bit.ly?",
          "Design a social media feed system",
          "How would you design a distributed cache system?",
          "Design a notification system for millions of users"
        ],
        "behavioral": [
          "Tell me about a time you solved a challenging technical problem",
          "Describe a situation where you had to work with a difficult team member",
          "How do you handle tight deadlines and pressure?",
          "Tell me about a project you're most proud of",
          "How do you stay updated with new technologies?"
        ]
      }
    },
    "service": {
      "name": "Service-Based Companies", 
      "description": "Companies like TCS, Infosys, Wipro focusing on business solutions",
      "companies": ["TCS", "Infosys", "Wipro", "Cognizant", "HCL"],
      "rounds": ["Aptitude Test", "Programming Test", "Technical Interview", "HR Round"],
      "focusAreas": ["Aptitude & Reasoning", "Basic Programming", "Communication Skills", "Domain Knowledge"],
      "questions": {
        "aptitude": [
          "If a train travels 60 mph for 2 hours, how far does it go?",
          "Complete the series: 2, 6, 12, 20, 30, ?",
          "A man is 24 years older than his son. In 2 years, his age will be twice his son's age. Find their current ages.",
          "Choose the odd one out: Apple, Orange, Carrot, Banana",
          "If all roses are flowers and some flowers are red, can we conclude all roses are red?"
        ],
        "programming": [
          "Write a program to check if a number is prime",
          "Explain the difference between abstract class and interface in Java",
          "What is polymorphism? Give an example.",
          "Write a SQL query to find the second highest salary from an employee table",
          "Explain the concept of inheritance in OOP"
        ],
        "behavioral": [
          "Why do you want to join our company?",
          "Tell me about yourself",
          "What are your strengths and weaknesses?",
          "Where do you see yourself in 5 years?",
          "How do you handle stress and pressure?"
        ]
      }
    },
    "startup": {
      "name": "Startup Companies",
      "description": "Dynamic, fast-growing companies focusing on innovation and adaptability", 
      "companies": ["Various Startups", "Scale-ups", "Tech Startups"],
      "rounds": ["Resume Discussion", "Technical Assessment", "Culture Fit", "Founder Round"],
      "focusAreas": ["Adaptability", "Innovation", "Full-stack Skills", "Cultural Fit"],
      "questions": {
        "projects": [
          "Walk me through your most challenging project",
          "How did you handle scope changes in your projects?",
          "Tell me about a time you had to learn a new technology quickly",
          "What's the most innovative solution you've implemented?",
          "How do you approach debugging a complex issue?"
        ],
        "culture": [
          "How do you thrive in a fast-paced, changing environment?",
          "Tell me about a time you took initiative without being asked",
          "How do you handle working with limited resources?",
          "What motivates you to work in a startup environment?",
          "How do you prioritize tasks when everything seems urgent?"
        ],
        "technical": [
          "If you could build any application, what would it be and why?",
          "How would you approach building a product from scratch?",
          "What's your experience with full-stack development?",
          "How do you ensure code quality in a fast-moving environment?",
          "Tell me about a technical decision you made that had business impact"
        ]
      }
    }
  },
  "sampleResumes": {
    "frontend": {
      "name": "Alex Johnson",
      "experience": "2 years",
      "skills": ["JavaScript", "React.js", "HTML/CSS", "Node.js", "Git"],
      "projects": ["E-commerce Website", "Task Management App", "Weather Dashboard"],
      "education": "B.Tech Computer Science"
    },
    "fullstack": {
      "name": "Rithik Sharma", 
      "experience": "1 year",
      "skills": ["JavaScript", "React.js", "Node.js", "MongoDB", "Express.js", "Python"],
      "projects": ["Social Media Platform", "Spotify Clone", "Resume Builder"],
      "education": "B.Tech Computer Science Engineering"
    }
  }
};

// Application State
let currentState = {
  activeSection: 'dashboard',
  uploadedResume: null,
  parsedData: null,
  selectedCompanyType: null,
  currentInterview: {
    questions: [],
    currentQuestionIndex: 0,
    answers: [],
    startTime: null,
    timer: null
  },
  userProgress: {
    interviews: [],
    totalInterviews: 12,
    averageScore: 84,
    improvement: 15
  }
};

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - Initializing app...');
    
    // Initialize all components
    initializeNavigation();
    initializeFileUpload();
    initializeCompanySelection();
    initializeInterview();
    initializeFeedback();
    populateProgressData();
    
    // Set initial section
    navigateToSection('dashboard');
    
    console.log('Application initialization complete');
});

// Navigation System
function initializeNavigation() {
    console.log('Initializing navigation system');
    
    // Navigation buttons
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = this.dataset.section;
            console.log('Nav button clicked:', targetSection);
            navigateToSection(targetSection);
        });
    });

    // Start journey button
    const startJourneyBtn = document.getElementById('startJourney');
    if (startJourneyBtn) {
        startJourneyBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Start journey button clicked');
            navigateToSection('upload');
        });
    }
    
    console.log('Navigation system initialized');
}

function navigateToSection(sectionId) {
    console.log('Navigating to section:', sectionId);
    
    // Update navigation active states
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        if (btn.dataset.section === sectionId) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Update section visibility
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        if (section.id === sectionId) {
            section.classList.add('active');
        } else {
            section.classList.remove('active');
        }
    });

    currentState.activeSection = sectionId;
    
    // Initialize section-specific functionality
    if (sectionId === 'progress') {
        setTimeout(initializeProgressCharts, 200);
    }
}

// File Upload System - Enhanced Implementation
function initializeFileUpload() {
    console.log('Initializing enhanced file upload system');
    
    // Get DOM elements
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');
    const fileSelectBtn = document.getElementById('fileSelectBtn');
    
    // Verify elements exist
    if (!uploadArea) {
        console.error('Upload area not found');
        return;
    }
    
    if (!fileInput) {
        console.error('File input not found');
        return;
    }
    
    if (!fileSelectBtn) {
        console.error('File select button not found');
        return;
    }
    
    console.log('File upload elements found successfully');
    
    // Enhanced file select button handler
    fileSelectBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('File select button clicked - triggering file input');
        
        // Create a simple file input for demo purposes
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.pdf,.doc,.docx,*';
        input.style.display = 'none';
        
        input.onchange = function(event) {
            const file = event.target.files[0];
            if (file) {
                console.log('File selected via button:', file.name);
                handleFileSelection(file);
            }
            // Clean up
            document.body.removeChild(input);
        };
        
        document.body.appendChild(input);
        input.click();
    });
    
    // Enhanced upload area click handler
    uploadArea.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Upload area clicked - triggering file selection');
        
        // For demo purposes, simulate file selection
        simulateFileSelection();
    });
    
    // Drag and drop handlers
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        e.stopPropagation();
        this.classList.add('drag-over');
        console.log('Drag over upload area');
    });
    
    uploadArea.addEventListener('dragleave', function(e) {
        e.preventDefault();
        e.stopPropagation();
        this.classList.remove('drag-over');
        console.log('Drag leave upload area');
    });
    
    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        e.stopPropagation();
        this.classList.remove('drag-over');
        console.log('File dropped on upload area');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            console.log('Processing dropped file:', files[0].name);
            handleFileSelection(files[0]);
        } else {
            // Simulate file drop for demo
            simulateFileSelection();
        }
    });
    
    // Also handle the original file input change
    fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            console.log('File input changed:', file.name);
            handleFileSelection(file);
        }
    });
    
    console.log('File upload system fully initialized');
}

// Simulate file selection for demo purposes
function simulateFileSelection() {
    console.log('Simulating file selection for demo');
    
    // Create a mock file object
    const mockFile = {
        name: 'resume_sample.pdf',
        size: 2048576, // 2MB
        type: 'application/pdf',
        lastModified: Date.now()
    };
    
    handleFileSelection(mockFile);
}

function handleFileSelection(file) {
    console.log('Handling file selection:', file.name, file.type, file.size);
    
    // Store the file
    currentState.uploadedResume = file;
    
    // Start processing immediately
    startProcessing();
}

function startProcessing() {
    console.log('Starting file processing animation');
    
    const uploadArea = document.getElementById('uploadArea');
    const processingSection = document.getElementById('processingSection');
    
    // Hide upload area and show processing
    if (uploadArea) {
        uploadArea.style.display = 'none';
    }
    
    if (processingSection) {
        processingSection.classList.remove('hidden');
        simulateProcessing();
    } else {
        console.error('Processing section not found');
    }
}

function simulateProcessing() {
    console.log('Simulating AI processing with enhanced steps');
    
    const progressFill = document.getElementById('progressFill');
    const processingText = document.getElementById('processingText');
    
    if (!progressFill || !processingText) {
        console.error('Processing elements not found');
        return;
    }
    
    const steps = [
        { progress: 15, text: "Initializing AI analysis..." },
        { progress: 30, text: "Reading resume content..." },
        { progress: 50, text: "Extracting skills and experience..." },
        { progress: 70, text: "Analyzing projects and achievements..." },
        { progress: 85, text: "Categorizing technical expertise..." },
        { progress: 100, text: "Analysis complete! ✓" }
    ];

    let stepIndex = 0;

    function processNextStep() {
        if (stepIndex < steps.length) {
            const step = steps[stepIndex];
            
            // Animate progress bar
            progressFill.style.width = step.progress + '%';
            processingText.textContent = step.text;
            
            console.log(`Processing step ${stepIndex + 1}:`, step.text, `${step.progress}%`);
            
            stepIndex++;
            setTimeout(processNextStep, 1000);
        } else {
            // Processing complete, show results
            setTimeout(showAnalysisResults, 800);
        }
    }

    processNextStep();
}

function showAnalysisResults() {
    console.log('Displaying analysis results');
    
    const processingSection = document.getElementById('processingSection');
    const analysisResults = document.getElementById('analysisResults');
    
    // Hide processing, show results
    if (processingSection) {
        processingSection.classList.add('hidden');
    }
    
    if (analysisResults) {
        analysisResults.classList.remove('hidden');
        
        // Use sample data for demonstration
        const sampleData = appData.sampleResumes.fullstack;
        currentState.parsedData = sampleData;
        
        populateAnalysisResults(sampleData);
        attachAnalysisResultsHandlers();
    } else {
        console.error('Analysis results section not found');
    }
}

function populateAnalysisResults(data) {
    console.log('Populating analysis results with sample data:', data);
    
    // Update candidate information
    const candidateName = document.getElementById('candidateName');
    const candidateExperience = document.getElementById('candidateExperience');
    const educationInfo = document.getElementById('educationInfo');
    
    if (candidateName) candidateName.textContent = data.name;
    if (candidateExperience) candidateExperience.textContent = `${data.experience} experience`;
    if (educationInfo) educationInfo.textContent = data.education;
    
    // Populate skills
    const technicalSkills = document.getElementById('technicalSkills');
    if (technicalSkills) {
        technicalSkills.innerHTML = '';
        data.skills.forEach(skill => {
            const skillTag = document.createElement('span');
            skillTag.className = 'skill-tag';
            skillTag.textContent = skill;
            technicalSkills.appendChild(skillTag);
        });
    }
    
    // Populate projects
    const projectsList = document.getElementById('projectsList');
    if (projectsList) {
        projectsList.innerHTML = '';
        data.projects.forEach(project => {
            const projectTag = document.createElement('span');
            projectTag.className = 'project-tag';
            projectTag.textContent = project;
            projectsList.appendChild(projectTag);
        });
    }
}

function attachAnalysisResultsHandlers() {
    const proceedBtn = document.getElementById('proceedToSelection');
    if (proceedBtn) {
        // Remove any existing listeners
        const newProceedBtn = proceedBtn.cloneNode(true);
        proceedBtn.parentNode.replaceChild(newProceedBtn, proceedBtn);
        
        newProceedBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Proceeding to company selection');
            navigateToSection('selection');
        });
    }
}

// Company Selection System
function initializeCompanySelection() {
    console.log('Initializing company selection system');
    
    const selectButtons = document.querySelectorAll('.select-company');
    selectButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const companyCard = this.closest('.company-card');
            const companyType = companyCard.dataset.type;
            console.log('Company type selected:', companyType);
            selectCompanyType(companyType);
        });
    });
}

function selectCompanyType(type) {
    console.log('Processing company type selection:', type);
    
    currentState.selectedCompanyType = type;
    
    // Update visual selection
    const companyCards = document.querySelectorAll('.company-card');
    companyCards.forEach(card => {
        card.classList.toggle('selected', card.dataset.type === type);
    });
    
    // Navigate to interview section
    setTimeout(() => {
        navigateToSection('interview');
        showInterviewSetup(type);
    }, 600);
}

function showInterviewSetup(type) {
    console.log('Setting up interview for type:', type);
    
    const setupSection = document.getElementById('interviewSetup');
    const interviewRoom = document.getElementById('interviewRoom');
    
    // Show setup, hide room initially
    if (setupSection) setupSection.classList.remove('hidden');
    if (interviewRoom) interviewRoom.classList.add('hidden');
    
    const companyData = appData.companyTypes[type];
    
    // Update setup content
    const selectedCompanyType = document.getElementById('selectedCompanyType');
    const setupDescription = document.getElementById('setupDescription');
    const roundsPreview = document.getElementById('roundsPreview');
    
    if (selectedCompanyType) selectedCompanyType.textContent = companyData.name;
    if (setupDescription) setupDescription.textContent = companyData.description;
    
    if (roundsPreview) {
        roundsPreview.innerHTML = '';
        companyData.rounds.forEach(round => {
            const roundDiv = document.createElement('div');
            roundDiv.className = 'round-preview';
            roundDiv.textContent = round;
            roundsPreview.appendChild(roundDiv);
        });
    }
    
    // Attach start interview handler
    const startBtn = document.getElementById('startInterview');
    if (startBtn) {
        const newStartBtn = startBtn.cloneNode(true);
        startBtn.parentNode.replaceChild(newStartBtn, startBtn);
        
        newStartBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Starting interview');
            startInterview(type);
        });
    }
}

// Interview System
function initializeInterview() {
    console.log('Interview system initialized');
}

function startInterview(type) {
    console.log('Starting interview for company type:', type);
    
    const setupSection = document.getElementById('interviewSetup');
    const interviewRoom = document.getElementById('interviewRoom');
    
    // Switch to interview room
    if (setupSection) setupSection.classList.add('hidden');
    if (interviewRoom) interviewRoom.classList.remove('hidden');
    
    // Prepare interview data
    const companyData = appData.companyTypes[type];
    const allQuestions = [];
    
    // Collect all questions
    Object.values(companyData.questions).forEach(categoryQuestions => {
        allQuestions.push(...categoryQuestions);
    });
    
    // Select random questions for demo
    const selectedQuestions = shuffleArray(allQuestions).slice(0, 6);
    
    // Initialize interview state
    currentState.currentInterview = {
        questions: selectedQuestions,
        currentQuestionIndex: 0,
        answers: [],
        startTime: Date.now(),
        timer: null,
        companyType: type
    };
    
    // Update UI
    const interviewCompanyType = document.getElementById('interviewCompanyType');
    if (interviewCompanyType) {
        interviewCompanyType.textContent = companyData.name;
    }
    
    // Start components
    startInterviewTimer();
    showCurrentQuestion();
    attachInterviewHandlers();
}

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function startInterviewTimer() {
    let timeLeft = 12 * 60; // 12 minutes for demo
    const timerElement = document.getElementById('timer');
    
    // Clear any existing timer
    if (currentState.currentInterview.timer) {
        clearInterval(currentState.currentInterview.timer);
    }
    
    currentState.currentInterview.timer = setInterval(() => {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        
        if (timerElement) {
            timerElement.textContent = `⏱️ ${minutes}:${seconds.toString().padStart(2, '0')}`;
        }
        
        if (timeLeft <= 0) {
            endInterview();
        }
        timeLeft--;
    }, 1000);
}

function showCurrentQuestion() {
    const interview = currentState.currentInterview;
    const question = interview.questions[interview.currentQuestionIndex];
    
    console.log(`Showing question ${interview.currentQuestionIndex + 1}/${interview.questions.length}`);
    
    // Update progress display
    const currentRound = document.getElementById('currentRound');
    if (currentRound) {
        currentRound.textContent = `Question ${interview.currentQuestionIndex + 1}/${interview.questions.length}`;
    }
    
    // Update interviewer message with typewriter effect
    const speechBubble = document.getElementById('interviewerMessage');
    if (speechBubble) {
        typewriterEffect(speechBubble, question);
    }
    
    // Update avatar expression
    const avatarExpression = document.getElementById('avatarExpression');
    if (avatarExpression) {
        const expressions = ['😊', '🤔', '💼', '🎯', '👨‍💻', '🔍'];
        avatarExpression.textContent = expressions[Math.floor(Math.random() * expressions.length)];
    }
    
    // Update question metadata
    updateQuestionInfo(question);
    
    // Clear response input
    const responseInput = document.getElementById('responseInput');
    if (responseInput) {
        responseInput.value = '';
        responseInput.focus();
    }
}

function typewriterEffect(element, text) {
    if (!element) return;
    
    element.textContent = '';
    let charIndex = 0;
    
    const typeInterval = setInterval(() => {
        if (charIndex < text.length) {
            element.textContent += text.charAt(charIndex);
            charIndex++;
        } else {
            clearInterval(typeInterval);
        }
    }, 40);
}

function updateQuestionInfo(question) {
    const questionType = document.getElementById('questionType');
    const questionDifficulty = document.getElementById('questionDifficulty');
    
    if (!questionType || !questionDifficulty) return;
    
    const lowerQuestion = question.toLowerCase();
    
    if (lowerQuestion.includes('implement') || lowerQuestion.includes('algorithm') || lowerQuestion.includes('complexity')) {
        questionType.textContent = 'Technical - Algorithms';
        questionDifficulty.textContent = '⭐⭐⭐ Hard';
    } else if (lowerQuestion.includes('design') || lowerQuestion.includes('system')) {
        questionType.textContent = 'System Design';
        questionDifficulty.textContent = '⭐⭐⭐⭐ Expert';
    } else if (lowerQuestion.includes('tell me') || lowerQuestion.includes('describe') || lowerQuestion.includes('why')) {
        questionType.textContent = 'Behavioral';
        questionDifficulty.textContent = '⭐⭐ Medium';
    } else {
        questionType.textContent = 'General Technical';
        questionDifficulty.textContent = '⭐⭐ Medium';
    }
}

function attachInterviewHandlers() {
    const submitBtn = document.getElementById('submitResponse');
    const skipBtn = document.getElementById('skipQuestion');
    
    if (submitBtn) {
        const newSubmitBtn = submitBtn.cloneNode(true);
        submitBtn.parentNode.replaceChild(newSubmitBtn, submitBtn);
        
        newSubmitBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Submit response clicked');
            submitAnswer();
        });
    }
    
    if (skipBtn) {
        const newSkipBtn = skipBtn.cloneNode(true);
        skipBtn.parentNode.replaceChild(newSkipBtn, skipBtn);
        
        newSkipBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Skip question clicked');
            skipQuestion();
        });
    }
}

function submitAnswer() {
    const responseInput = document.getElementById('responseInput');
    const answer = responseInput ? responseInput.value.trim() : '';
    
    if (!answer) {
        alert('Please provide an answer before submitting.');
        return;
    }
    
    console.log('Submitting answer:', answer.substring(0, 50) + '...');
    
    // Store answer
    currentState.currentInterview.answers.push({
        question: currentState.currentInterview.questions[currentState.currentInterview.currentQuestionIndex],
        answer: answer,
        timestamp: Date.now()
    });
    
    // Move to next question or end
    currentState.currentInterview.currentQuestionIndex++;
    
    if (currentState.currentInterview.currentQuestionIndex >= currentState.currentInterview.questions.length) {
        endInterview();
    } else {
        setTimeout(showCurrentQuestion, 600);
    }
}

function skipQuestion() {
    console.log('Skipping current question');
    
    // Record as skipped
    currentState.currentInterview.answers.push({
        question: currentState.currentInterview.questions[currentState.currentInterview.currentQuestionIndex],
        answer: '[SKIPPED]',
        timestamp: Date.now()
    });
    
    // Move to next
    currentState.currentInterview.currentQuestionIndex++;
    
    if (currentState.currentInterview.currentQuestionIndex >= currentState.currentInterview.questions.length) {
        endInterview();
    } else {
        setTimeout(showCurrentQuestion, 600);
    }
}

function endInterview() {
    console.log('Interview completed');
    
    // Clear timer
    if (currentState.currentInterview.timer) {
        clearInterval(currentState.currentInterview.timer);
    }
    
    // Generate feedback and navigate
    generateFeedback();
    navigateToSection('feedback');
}

// Feedback System
function initializeFeedback() {
    const retakeBtn = document.getElementById('retakeInterview');
    const viewProgressBtn = document.getElementById('viewProgress');
    
    if (retakeBtn) {
        retakeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Retaking interview');
            navigateToSection('selection');
        });
    }
    
    if (viewProgressBtn) {
        viewProgressBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Viewing progress');
            navigateToSection('progress');
        });
    }
}

function generateFeedback() {
    console.log('Generating interview feedback');
    
    const answers = currentState.currentInterview.answers;
    const scores = calculateScores(answers);
    
    updateScoreDisplay(scores);
    updateDetailedFeedback(scores);
    saveInterviewToProgress(scores);
}

function calculateScores(answers) {
    // Base scores with some randomization
    const baseScores = {
        technical: Math.floor(Math.random() * 25) + 70,    // 70-95
        communication: Math.floor(Math.random() * 25) + 65, // 65-90
        problemSolving: Math.floor(Math.random() * 20) + 75, // 75-95
        confidence: Math.floor(Math.random() * 30) + 60      // 60-90
    };
    
    // Adjust based on answers
    let skippedCount = 0;
    let totalAnswerLength = 0;
    
    answers.forEach(answer => {
        if (answer.answer === '[SKIPPED]') {
            skippedCount++;
        } else {
            totalAnswerLength += answer.answer.length;
        }
    });
    
    // Penalties for skipped questions
    baseScores.technical -= skippedCount * 8;
    baseScores.confidence -= skippedCount * 10;
    
    // Bonus for detailed answers
    const avgAnswerLength = totalAnswerLength / (answers.length - skippedCount || 1);
    if (avgAnswerLength > 150) {
        baseScores.communication += 5;
        baseScores.problemSolving += 3;
    }
    
    // Ensure scores are within bounds
    Object.keys(baseScores).forEach(key => {
        baseScores[key] = Math.max(0, Math.min(100, baseScores[key]));
    });
    
    // Calculate weighted overall score
    const overall = Math.round(
        (baseScores.technical * 0.35 + 
         baseScores.communication * 0.25 + 
         baseScores.problemSolving * 0.25 + 
         baseScores.confidence * 0.15)
    );
    
    return { ...baseScores, overall };
}

function updateScoreDisplay(scores) {
    console.log('Updating score display:', scores);
    
    // Update main scores
    const elements = {
        overallScore: scores.overall,
        technicalScore: scores.technical,
        communicationScore: scores.communication,
        problemSolvingScore: scores.problemSolving,
        confidenceScore: scores.confidence
    };
    
    Object.entries(elements).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    });
    
    // Update progress bars with animation
    setTimeout(() => {
        const scoreValues = [scores.technical, scores.communication, scores.problemSolving, scores.confidence];
        const scoreFills = document.querySelectorAll('.metric-card .score-fill');
        
        scoreFills.forEach((fill, index) => {
            if (fill && scoreValues[index] !== undefined) {
                fill.style.width = scoreValues[index] + '%';
            }
        });
    }, 500);
}

function updateDetailedFeedback(scores) {
    const strengths = [
        "Strong analytical thinking and problem-solving approach",
        "Good understanding of technical concepts and fundamentals",
        "Clear communication and structured responses",
        "Demonstrates relevant project experience"
    ];
    
    const improvements = [
        "Work on explaining complex technical concepts more simply",
        "Practice more system design and scalability questions",
        "Improve confidence when discussing challenging topics",
        "Focus on providing more concrete examples from experience"
    ];
    
    const recommendations = [
        "Practice coding problems on platforms like LeetCode (focus on medium difficulty)",
        "Study system design patterns and real-world case studies",
        "Practice behavioral questions using the STAR method (Situation, Task, Action, Result)",
        "Join technical discussion groups and mock interview sessions"
    ];
    
    populateList('strengthsList', strengths.slice(0, 3));
    populateList('improvementsList', improvements.slice(0, 3));
    populateList('recommendationsList', recommendations.slice(0, 3));
}

function populateList(elementId, items) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    element.innerHTML = '';
    items.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        element.appendChild(li);
    });
}

function saveInterviewToProgress(scores) {
    const newInterview = {
        date: new Date().toISOString().split('T')[0],
        companyType: getCompanyTypeDisplayName(currentState.selectedCompanyType),
        score: scores.overall,
        status: scores.overall >= 85 ? 'Excellent' : 
               scores.overall >= 75 ? 'Good' : 
               scores.overall >= 60 ? 'Average' : 'Needs Improvement'
    };
    
    currentState.userProgress.interviews.unshift(newInterview);
    console.log('Interview saved to progress:', newInterview);
}

function getCompanyTypeDisplayName(type) {
    const typeMap = {
        'product': 'Product-Based',
        'service': 'Service-Based',
        'startup': 'Startup'
    };
    return typeMap[type] || type;
}

// Progress System
function populateProgressData() {
    console.log('Populating progress data');
    
    const sampleHistory = [
        { date: '2024-10-05', companyType: 'Product-Based', score: 88, status: 'Excellent' },
        { date: '2024-10-03', companyType: 'Service-Based', score: 76, status: 'Good' },
        { date: '2024-10-01', companyType: 'Startup', score: 82, status: 'Good' },
        { date: '2024-09-28', companyType: 'Product-Based', score: 67, status: 'Average' },
        { date: '2024-09-25', companyType: 'Service-Based', score: 85, status: 'Excellent' }
    ];
    
    populateInterviewHistory(sampleHistory);
    populateAchievements();
}

function populateInterviewHistory(history) {
    const historyItems = document.getElementById('historyItems');
    if (!historyItems) return;
    
    historyItems.innerHTML = '';
    
    history.forEach(item => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        
        const statusClass = 
            item.status === 'Excellent' ? 'status--success' : 
            item.status === 'Good' ? 'status--info' : 
            item.status === 'Average' ? 'status--warning' : 'status--error';
        
        historyItem.innerHTML = `
            <span>${item.date}</span>
            <span>${item.companyType}</span>
            <span>${item.score}</span>
            <span class="status ${statusClass}">${item.status}</span>
        `;
        
        historyItems.appendChild(historyItem);
    });
}

function initializeProgressCharts() {
    if (currentState.activeSection !== 'progress') return;
    
    console.log('Initializing progress charts');
    
    setTimeout(() => {
        createPerformanceChart();
        createSkillsChart();
    }, 300);
}

function createPerformanceChart() {
    const canvas = document.getElementById('performanceChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
            datasets: [{
                label: 'Overall Score',
                data: [65, 72, 78, 75, 82, 88],
                borderColor: '#1FB8CD',
                backgroundColor: 'rgba(31, 184, 205, 0.1)',
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#1FB8CD',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: { beginAtZero: true, max: 100 },
                x: { grid: { display: false } }
            }
        }
    });
}

function createSkillsChart() {
    const canvas = document.getElementById('skillsChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Technical Skills', 'Communication', 'Problem Solving', 'Confidence', 'System Design'],
            datasets: [{
                label: 'Current Level',
                data: [88, 82, 90, 78, 75],
                borderColor: '#1FB8CD',
                backgroundColor: 'rgba(31, 184, 205, 0.2)',
                pointBackgroundColor: '#1FB8CD',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    grid: { color: 'rgba(31, 184, 205, 0.1)' },
                    angleLines: { color: 'rgba(31, 184, 205, 0.1)' }
                }
            }
        }
    });
}

function populateAchievements() {
    const badgesGrid = document.getElementById('badgesGrid');
    if (!badgesGrid) return;
    
    const achievements = [
        { icon: '🏆', title: 'First Interview', description: 'Completed your first mock interview' },
        { icon: '🎯', title: 'High Scorer', description: 'Scored above 85 in an interview' },
        { icon: '💪', title: 'Consistent', description: 'Completed 5+ interviews' },
        { icon: '🚀', title: 'Improving', description: 'Increased score by 15+ points' },
        { icon: '📈', title: 'Top Performer', description: 'Scored in top 10 percentile' },
        { icon: '🎨', title: 'Well Rounded', description: 'Tried all company types' }
    ];
    
    badgesGrid.innerHTML = '';
    
    achievements.forEach(achievement => {
        const badge = document.createElement('div');
        badge.className = 'badge';
        badge.innerHTML = `
            <div class="badge-icon">${achievement.icon}</div>
            <div class="badge-title">${achievement.title}</div>
            <p class="badge-description">${achievement.description}</p>
        `;
        badgesGrid.appendChild(badge);
    });
}