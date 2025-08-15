// LoveQuest - Enhanced Date Night Planner

const enhancedDateActivities = [
    {
        title: "Cooking Together",
        description: "Prepare a romantic meal together, sharing cooking duties and enjoying wine while you cook.",
        intimacy: 8,
        spontaneity: 3,
        budget: "medium",
        difficulty: "medium",
        location: "home",
        timeOfDay: ["evening"],
        weather: ["any"],
        tags: ["romantic", "food", "indoor"],
        category: "romantic"
    },
    {
        title: "Midnight Adventure Walk",
        description: "Take an impromptu walk through your neighborhood or a nearby park under the stars.",
        intimacy: 6,
        spontaneity: 9,
        budget: "free",
        difficulty: "low",
        location: "outdoor",
        timeOfDay: ["late"],
        weather: ["clear", "partly_cloudy"],
        tags: ["spontaneous", "outdoor", "romantic"],
        category: "adventurous"
    },
    {
        title: "Wine Tasting at Home",
        description: "Create your own wine tasting experience with different wines and small appetizers.",
        intimacy: 7,
        spontaneity: 4,
        budget: "medium",
        difficulty: "low",
        location: "home",
        timeOfDay: ["evening"],
        weather: ["any"],
        tags: ["romantic", "drinks", "indoor"],
        category: "romantic"
    },
    {
        title: "Surprise Picnic",
        description: "Pack a surprise picnic and find a beautiful outdoor spot to enjoy together.",
        intimacy: 6,
        spontaneity: 8,
        budget: "low",
        difficulty: "medium",
        location: "outdoor",
        timeOfDay: ["afternoon"],
        weather: ["sunny", "partly_cloudy"],
        tags: ["outdoor", "food", "romantic"],
        category: "adventurous"
    },
    {
        title: "Couples Massage",
        description: "Give each other relaxing massages with scented oils and candles.",
        intimacy: 9,
        spontaneity: 2,
        budget: "low",
        difficulty: "low",
        location: "home",
        timeOfDay: ["evening"],
        weather: ["any"],
        tags: ["intimate", "relaxing", "romantic"],
        category: "romantic"
    },
    {
        title: "Dance in the Living Room",
        description: "Put on your favorite music and dance together in the comfort of your home.",
        intimacy: 8,
        spontaneity: 7,
        budget: "free",
        difficulty: "medium",
        location: "home",
        timeOfDay: ["evening"],
        weather: ["any"],
        tags: ["romantic", "fun", "indoor"],
        category: "playful"
    },
    {
        title: "Movie Marathon",
        description: "Cuddled up movie night with all your favorite films and plenty of snacks.",
        intimacy: 7,
        spontaneity: 2,
        budget: "low",
        difficulty: "low",
        location: "home",
        timeOfDay: ["evening"],
        weather: ["any"],
        tags: ["cozy", "indoor", "relaxing"],
        category: "cozy"
    },
    {
        title: "Stargazing",
        description: "Find a quiet spot away from city lights and spend the evening looking at stars.",
        intimacy: 8,
        spontaneity: 5,
        budget: "free",
        difficulty: "low",
        location: "outdoor",
        timeOfDay: ["late"],
        weather: ["clear"],
        tags: ["romantic", "outdoor", "peaceful"],
        category: "romantic"
    },
    {
        title: "Arcade Date",
        description: "Have fun competing against each other at a local arcade or game center.",
        intimacy: 4,
        spontaneity: 6,
        budget: "medium",
        difficulty: "medium",
        location: "public",
        timeOfDay: ["afternoon", "evening"],
        weather: ["any"],
        tags: ["fun", "games", "competitive"],
        category: "playful"
    },
    {
        title: "Coffee Shop Hopping",
        description: "Visit multiple coffee shops in your area, trying different drinks and pastries.",
        intimacy: 5,
        spontaneity: 7,
        budget: "medium",
        difficulty: "medium",
        location: "public",
        timeOfDay: ["morning", "afternoon"],
        weather: ["any"],
        tags: ["drinks", "exploring", "casual"],
        category: "adventurous"
    },
    {
        title: "Art Class Together",
        description: "Take a painting or pottery class together and create something beautiful.",
        intimacy: 6,
        spontaneity: 3,
        budget: "medium",
        difficulty: "medium",
        location: "public",
        timeOfDay: ["afternoon", "evening"],
        weather: ["any"],
        tags: ["creative", "learning", "indoor"],
        category: "cozy"
    },
    {
        title: "Karaoke Night",
        description: "Sing your hearts out at a karaoke bar or set up your own karaoke at home.",
        intimacy: 6,
        spontaneity: 8,
        budget: "medium",
        difficulty: "high",
        location: "public",
        timeOfDay: ["evening"],
        weather: ["any"],
        tags: ["fun", "music", "entertaining"],
        category: "playful"
    },
    {
        title: "Sunrise Hike",
        description: "Wake up early and hike to a scenic spot to watch the sunrise together.",
        intimacy: 7,
        spontaneity: 6,
        budget: "free",
        difficulty: "high",
        location: "outdoor",
        timeOfDay: ["morning"],
        weather: ["clear", "partly_cloudy"],
        tags: ["outdoor", "adventure", "romantic"],
        category: "adventurous"
    },
    {
        title: "Board Game Tournament",
        description: "Have a competitive board game night with your favorite games and playful bets.",
        intimacy: 5,
        spontaneity: 4,
        budget: "free",
        difficulty: "low",
        location: "home",
        timeOfDay: ["evening"],
        weather: ["any"],
        tags: ["games", "competitive", "cozy"],
        category: "cozy"
    },
    {
        title: "Hot Air Balloon Ride",
        description: "Take a romantic hot air balloon ride and see the world from above.",
        intimacy: 9,
        spontaneity: 4,
        budget: "high",
        difficulty: "low",
        location: "outdoor",
        timeOfDay: ["morning", "evening"],
        weather: ["clear", "partly_cloudy"],
        tags: ["romantic", "adventure", "luxury"],
        category: "romantic"
    },
    {
        title: "Food Truck Adventure",
        description: "Find local food trucks and try different cuisines from various vendors.",
        intimacy: 4,
        spontaneity: 9,
        budget: "low",
        difficulty: "medium",
        location: "public",
        timeOfDay: ["afternoon", "evening"],
        weather: ["any"],
        tags: ["food", "exploring", "casual"],
        category: "adventurous"
    },
    {
        title: "Beach Day",
        description: "Spend the day at the beach swimming, sunbathing, and building sandcastles.",
        intimacy: 6,
        spontaneity: 5,
        budget: "low",
        difficulty: "medium",
        location: "outdoor",
        timeOfDay: ["morning", "afternoon"],
        weather: ["sunny"],
        tags: ["outdoor", "water", "relaxing"],
        category: "adventurous"
    },
    {
        title: "Farmers Market Date",
        description: "Explore a local farmers market, sample fresh produce, and buy ingredients for dinner.",
        intimacy: 5,
        spontaneity: 6,
        budget: "medium",
        difficulty: "low",
        location: "outdoor",
        timeOfDay: ["morning", "afternoon"],
        weather: ["sunny", "partly_cloudy"],
        tags: ["food", "outdoor", "exploring"],
        category: "cozy"
    },
    {
        title: "Escape Room Challenge",
        description: "Work together to solve puzzles and escape from a themed escape room.",
        intimacy: 5,
        spontaneity: 7,
        budget: "medium",
        difficulty: "high",
        location: "indoor",
        timeOfDay: ["afternoon", "evening"],
        weather: ["any"],
        tags: ["puzzle", "teamwork", "challenging"],
        category: "playful"
    },
    {
        title: "Candlelit Bath",
        description: "Share a relaxing bath with candles, bath bombs, and soft music.",
        intimacy: 10,
        spontaneity: 3,
        budget: "low",
        difficulty: "low",
        location: "home",
        timeOfDay: ["evening"],
        weather: ["any"],
        tags: ["intimate", "romantic", "relaxing"],
        category: "romantic"
    },
    {
        title: "Spontaneous Road Trip",
        description: "Jump in the car and drive to a nearby town or attraction without planning.",
        intimacy: 7,
        spontaneity: 10,
        budget: "medium",
        difficulty: "medium",
        location: "outdoor",
        timeOfDay: ["morning", "afternoon"],
        weather: ["clear", "partly_cloudy"],
        tags: ["adventure", "spontaneous", "exploring"],
        category: "adventurous"
    },
    {
        title: "Mini Golf Date",
        description: "Play mini golf and make friendly wagers on who will win each hole.",
        intimacy: 4,
        spontaneity: 5,
        budget: "low",
        difficulty: "low",
        location: "outdoor",
        timeOfDay: ["afternoon", "evening"],
        weather: ["sunny", "partly_cloudy"],
        tags: ["games", "fun", "competitive"],
        category: "playful"
    },
    {
        title: "Photography Walk",
        description: "Take cameras or phones and explore your city while taking artistic photos.",
        intimacy: 5,
        spontaneity: 6,
        budget: "free",
        difficulty: "low",
        location: "outdoor",
        timeOfDay: ["morning", "afternoon"],
        weather: ["any"],
        tags: ["creative", "exploring", "outdoor"],
        category: "cozy"
    },
    {
        title: "Ice Cream Social",
        description: "Visit different ice cream shops and create your own ice cream tasting adventure.",
        intimacy: 4,
        spontaneity: 8,
        budget: "low",
        difficulty: "low",
        location: "public",
        timeOfDay: ["afternoon", "evening"],
        weather: ["sunny", "partly_cloudy"],
        tags: ["sweet", "exploring", "casual"],
        category: "playful"
    },
    {
        title: "Indoor Camping",
        description: "Set up a tent or fort in your living room with sleeping bags and camping snacks.",
        intimacy: 8,
        spontaneity: 5,
        budget: "free",
        difficulty: "medium",
        location: "home",
        timeOfDay: ["evening"],
        weather: ["any"],
        tags: ["cozy", "fun", "creative"],
        category: "cozy"
    }
];

const badges = {
    firstActivity: { icon: "🌟", name: "First Steps", description: "Complete your first activity" },
    romanticSoul: { icon: "💕", name: "Romantic Soul", description: "Complete 5 romantic activities" },
    adventureSeeker: { icon: "🗺️", name: "Adventure Seeker", description: "Complete 3 outdoor activities" },
    homebody: { icon: "🏠", name: "Homebody", description: "Complete 5 at-home activities" },
    socialButterfly: { icon: "🦋", name: "Social Butterfly", description: "Complete 3 public activities" },
    weekendWarrior: { icon: "⚔️", name: "Weekend Warrior", description: "Complete 3 activities in one weekend" },
    budgetMaster: { icon: "💰", name: "Budget Master", description: "Complete 5 free activities" },
    highRoller: { icon: "💎", name: "High Roller", description: "Complete 3 expensive activities" },
    earlyBird: { icon: "🌅", name: "Early Bird", description: "Complete 3 morning activities" },
    nightOwl: { icon: "🦉", name: "Night Owl", description: "Complete 3 late night activities" },
    weatherProof: { icon: "☔", name: "Weather Proof", description: "Complete activities in all weather types" },
    perfectWeek: { icon: "🏆", name: "Perfect Week", description: "Complete 7 activities in one week" },
    loyalLover: { icon: "💝", name: "Loyal Lover", description: "Use the app for 30 days straight" },
    pointCollector: { icon: "💯", name: "Point Collector", description: "Reach 5,000 love points" },
    levelUp: { icon: "🆙", name: "Level Up", description: "Reach level 10" }
};

const weeklyTasks = [
    { title: "Adventure Seeker", description: "Complete 3 outdoor activities", target: 3, category: "outdoor" },
    { title: "Romantic Rendezvous", description: "Complete 5 romantic activities", target: 5, category: "romantic" },
    { title: "Budget Explorer", description: "Complete 4 free activities", target: 4, budget: "free" },
    { title: "Home Sweet Home", description: "Complete 3 at-home activities", target: 3, location: "home" },
    { title: "Social Stars", description: "Complete 3 public activities", target: 3, location: "public" },
    { title: "Point Hunter", description: "Earn 1500 love points", target: 1500, type: "points" },
    { title: "Streak Master", description: "Maintain a 7-day streak", target: 7, type: "streak" }
];

const mascotMessages = [
    "Hey lovebirds! Ready for an adventure? 🌟",
    "Love is in the air! What's your mood today? 💕",
    "Time to make some beautiful memories! ✨",
    "Your perfect date awaits! Let's find it! 🎯",
    "Adventure is calling your names! 🗺️",
    "Ready to level up your love story? 🚀",
    "The best dates start with a great mood! 😊",
    "Love points incoming! Keep it up! 💎",
    "Your relationship is blooming beautifully! 🌸",
    "Time for some quality time together! ⏰"
];

class LoveQuestApp {
    constructor() {
        this.currentPage = 1;
        this.activitiesPerPage = 5;
        this.currentActivities = [];
        this.completedActivities = this.loadData('completedActivities', []);
        this.totalScore = this.loadData('totalScore', 0);
        this.currentStreak = this.loadData('currentStreak', 0);
        this.longestStreak = this.loadData('longestStreak', 0);
        this.lastActivityDate = this.loadData('lastActivityDate', null);
        this.earnedBadges = this.loadData('earnedBadges', []);
        this.currentMood = this.loadData('currentMood', null);
        this.userPersonality = this.loadData('userPersonality', null);
        this.currentWeeklyChallenge = this.loadData('currentWeeklyChallenge', null);
        this.hasShownOnboarding = this.loadData('hasShownOnboarding', false);
        this.settings = this.loadData('settings', {
            sounds: true,
            animations: true,
            notifications: true
        });
        this.currentTheme = this.loadData('currentTheme', 'default');

        this.initializeElements();
        this.initializeEventListeners();
        this.applyTheme(this.currentTheme);
        this.updateAllDisplays();
        this.initializeMascot();
        this.loadWeatherData();
        
        if (!this.hasShownOnboarding) {
            this.showOnboarding();
        } else {
            this.showInitialSuggestions();
        }
        
        this.initializeWeeklyChallenge();
        this.checkDailyStreak();
    }

    initializeElements() {
        // Core elements
        this.intimacySlider = document.getElementById('intimacy');
        this.spontaneitySlider = document.getElementById('spontaneity');
        this.intimacyValue = document.getElementById('intimacy-value');
        this.spontaneityValue = document.getElementById('spontaneity-value');
        this.budgetSelect = document.getElementById('budget');
        this.difficultySelect = document.getElementById('difficulty');
        this.timeOfDaySelect = document.getElementById('time-of-day');
        this.locationSelect = document.getElementById('location');

        // Buttons
        this.suggestBtn = document.getElementById('suggest-btn');
        this.surpriseBtn = document.getElementById('surprise-btn');
        this.challengeBtn = document.getElementById('challenge-btn');
        this.prevPageBtn = document.getElementById('prev-page');
        this.nextPageBtn = document.getElementById('next-page');

        // Display elements
        this.activityList = document.getElementById('activity-list');
        this.completedList = document.getElementById('completed-list');
        this.totalScoreElement = document.getElementById('total-score');
        this.achievementLevelElement = document.getElementById('achievement-level');
        this.streakCountElement = document.getElementById('streak-count');
        this.progressFillElement = document.getElementById('progress-fill');
        this.progressPointsElement = document.getElementById('progress-points');
        this.nextLevelElement = document.getElementById('next-level');
        this.resultsCountElement = document.getElementById('results-count');
        this.pageInfoElement = document.getElementById('page-info');
        this.badgesGridElement = document.getElementById('badges-grid');
        this.matchPercentageElement = document.getElementById('match-percentage');
        this.activeFiltersElement = document.getElementById('active-filters');

        // Stats elements
        this.totalCompletedElement = document.getElementById('total-completed');
        this.weekCompletedElement = document.getElementById('week-completed');
        this.favoriteTypeElement = document.getElementById('favorite-type');

        // Challenge elements
        this.challengeTitleElement = document.getElementById('challenge-title');
        this.challengeDescriptionElement = document.getElementById('challenge-description');
        this.challengeTimerElement = document.getElementById('challenge-timer');
        this.challengeProgressFillElement = document.getElementById('challenge-progress-fill');
        this.challengeProgressTextElement = document.getElementById('challenge-progress-text');

        // Weather elements
        this.weatherWidgetElement = document.getElementById('weather-widget');

        // Mood elements
        this.moodButtons = document.querySelectorAll('.mood-btn');

        // Theme elements
        this.themeButtons = document.querySelectorAll('.theme-btn');

        // Settings elements
        this.settingsToggle = document.getElementById('settings-toggle');
        this.settingsPanel = document.getElementById('settings-panel');
        this.soundToggle = document.getElementById('sound-toggle');
        this.animationToggle = document.getElementById('animation-toggle');
        this.notificationToggle = document.getElementById('notification-toggle');

        // Mascot elements
        this.mascot = document.getElementById('mascot');
        this.mascotSpeech = document.getElementById('mascot-speech');

        // Modal elements
        this.achievementModal = document.getElementById('achievement-modal');
        this.badgeModal = document.getElementById('badge-modal');
        this.photoModal = document.getElementById('photo-modal');
        this.onboardingModal = document.getElementById('onboarding-modal');
        this.closeModalBtn = document.getElementById('close-modal');
        this.closeBadgeModalBtn = document.getElementById('close-badge-modal');
    }

    initializeEventListeners() {
        // Slider events
        this.intimacySlider.addEventListener('input', () => {
            this.intimacyValue.textContent = this.intimacySlider.value;
        });

        this.spontaneitySlider.addEventListener('input', () => {
            this.spontaneityValue.textContent = this.spontaneitySlider.value;
        });

        // Button events
        this.suggestBtn.addEventListener('click', () => this.generateSuggestions());
        this.surpriseBtn.addEventListener('click', () => this.generateSurprise());
        this.challengeBtn.addEventListener('click', () => this.showWeeklyChallenge());
        this.prevPageBtn.addEventListener('click', () => this.changePage(-1));
        this.nextPageBtn.addEventListener('click', () => this.changePage(1));

        // Mood events
        this.moodButtons.forEach(btn => {
            btn.addEventListener('click', () => this.setMood(btn.dataset.mood));
        });

        // Theme events
        this.themeButtons.forEach(btn => {
            btn.addEventListener('click', () => this.setTheme(btn.dataset.theme));
        });

        // Settings events
        this.settingsToggle.addEventListener('click', () => this.toggleSettings());
        this.soundToggle.addEventListener('change', () => this.updateSetting('sounds', this.soundToggle.checked));
        this.animationToggle.addEventListener('change', () => this.updateSetting('animations', this.animationToggle.checked));
        this.notificationToggle.addEventListener('change', () => this.updateSetting('notifications', this.notificationToggle.checked));

        // Mascot events
        this.mascot.addEventListener('click', () => this.changeMascotMessage());

        // Modal events
        this.closeModalBtn.addEventListener('click', () => this.closeAchievementModal());
        this.closeBadgeModalBtn.addEventListener('click', () => this.closeBadgeModal());

        // Photo upload events
        this.initializePhotoUpload();

        // Onboarding events
        this.initializeOnboarding();

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }

    // Data Management
    saveData(key, value) {
        localStorage.setItem(`lovequest_${key}`, JSON.stringify(value));
    }

    loadData(key, defaultValue) {
        const saved = localStorage.getItem(`lovequest_${key}`);
        return saved ? JSON.parse(saved) : defaultValue;
    }

    // Theme Management
    setTheme(theme) {
        this.currentTheme = theme;
        this.applyTheme(theme);
        this.saveData('currentTheme', theme);
        this.playSound('theme');
    }

    applyTheme(theme) {
        document.body.className = `theme-${theme}`;
        this.themeButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.theme === theme);
        });
    }

    // Settings Management
    toggleSettings() {
        this.settingsPanel.classList.toggle('open');
    }

    updateSetting(setting, value) {
        this.settings[setting] = value;
        this.saveData('settings', this.settings);
        
        if (setting === 'animations') {
            document.body.style.setProperty('--transition', value ? 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'none');
        }
    }

    // Mood Management
    setMood(mood) {
        this.currentMood = mood;
        this.saveData('currentMood', mood);
        
        this.moodButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.mood === mood);
        });
        
        this.changeMascotMessage(`Great choice! I love ${mood} vibes! 💫`);
        this.playSound('mood');
    }

    // Mascot Management
    initializeMascot() {
        this.changeMascotMessage();
        setInterval(() => {
            if (Math.random() < 0.3) { // 30% chance every 30 seconds
                this.changeMascotMessage();
            }
        }, 30000);
    }

    changeMascotMessage(customMessage = null) {
        if (!this.settings.animations) return;
        
        const message = customMessage || mascotMessages[Math.floor(Math.random() * mascotMessages.length)];
        this.mascotSpeech.textContent = message;
        
        // Trigger animation
        this.mascotSpeech.style.opacity = '1';
        this.mascotSpeech.style.transform = 'translateY(0)';
        
        setTimeout(() => {
            this.mascotSpeech.style.opacity = '0';
            this.mascotSpeech.style.transform = 'translateY(10px)';
        }, 4000);
    }

    // Weather Integration
    async loadWeatherData() {
        try {
            // Simulated weather data - in a real app, you'd use a weather API
            const weatherData = {
                temp: Math.floor(Math.random() * 30) + 60, // 60-90°F
                condition: ['sunny', 'partly_cloudy', 'clear', 'cloudy'][Math.floor(Math.random() * 4)],
                description: 'Perfect date weather!'
            };

            this.updateWeatherDisplay(weatherData);
        } catch (error) {
            console.log('Weather data unavailable');
        }
    }

    updateWeatherDisplay(weather) {
        const icons = {
            sunny: '☀️',
            partly_cloudy: '⛅',
            clear: '🌙',
            cloudy: '☁️',
            rainy: '🌧️'
        };

        const icon = this.weatherWidgetElement.querySelector('.weather-icon');
        const temp = this.weatherWidgetElement.querySelector('.weather-temp');
        const desc = this.weatherWidgetElement.querySelector('.weather-desc');

        if (icon) icon.textContent = icons[weather.condition] || '☀️';
        if (temp) temp.textContent = `${weather.temp}°F`;
        if (desc) desc.textContent = weather.description;
    }

    // Activity Management
    calculateScore(activity, targetIntimacy, targetSpontaneity) {
        const intimacyDiff = Math.abs(activity.intimacy - targetIntimacy);
        const spontaneityDiff = Math.abs(activity.spontaneity - targetSpontaneity);
        
        const intimacyScore = Math.max(0, 10 - intimacyDiff);
        const spontaneityScore = Math.max(0, 10 - spontaneityDiff);
        
        let baseScore = (intimacyScore + spontaneityScore) / 2;
        
        // Mood bonus
        if (this.currentMood && activity.category === this.currentMood) {
            baseScore += 2;
        }
        
        // Personality bonus
        if (this.userPersonality && activity.category === this.userPersonality) {
            baseScore += 1;
        }
        
        return Math.min(10, baseScore);
    }

    calculateCompositeScore(activity) {
        const baseScore = (activity.intimacy + activity.spontaneity) * 10;
        const rarityBonus = activity.intimacy >= 8 || activity.spontaneity >= 8 ? 50 : 0;
        const balanceBonus = Math.abs(activity.intimacy - activity.spontaneity) <= 2 ? 25 : 0;
        
        let difficultyMultiplier = 1;
        if (activity.difficulty === 'high') difficultyMultiplier = 1.2;
        else if (activity.difficulty === 'low') difficultyMultiplier = 0.9;
        
        return Math.floor((baseScore + rarityBonus + balanceBonus) * difficultyMultiplier);
    }

    filterActivities(activities) {
        return activities.filter(activity => {
            const budget = this.budgetSelect.value;
            const difficulty = this.difficultySelect.value;
            const timeOfDay = this.timeOfDaySelect.value;
            const location = this.locationSelect.value;
            
            if (budget !== 'any' && activity.budget !== budget) return false;
            if (difficulty !== 'any' && activity.difficulty !== difficulty) return false;
            if (timeOfDay !== 'any' && !activity.timeOfDay.includes(timeOfDay)) return false;
            if (location !== 'any' && activity.location !== location) return false;
            
            // Don't show completed activities
            if (this.completedActivities.some(completed => completed.title === activity.title)) return false;
            
            return true;
        });
    }

    generateSuggestions() {
        const targetIntimacy = parseInt(this.intimacySlider.value);
        const targetSpontaneity = parseInt(this.spontaneitySlider.value);
        
        let availableActivities = this.filterActivities(enhancedDateActivities);
        
        const scoredActivities = availableActivities.map(activity => ({
            ...activity,
            score: this.calculateScore(activity, targetIntimacy, targetSpontaneity),
            compositeScore: this.calculateCompositeScore(activity)
        }));
        
        this.currentActivities = scoredActivities.sort((a, b) => b.score - a.score);
        this.currentPage = 1;
        this.displayCurrentPage();
        this.updateActiveFilters();
        this.updateMatchPercentage();
        this.playSound('search');
    }

    generateSurprise() {
        let availableActivities = this.filterActivities(enhancedDateActivities);
        
        this.currentActivities = availableActivities
            .sort(() => Math.random() - 0.5)
            .slice(0, 15)
            .map(activity => ({ 
                ...activity, 
                score: Math.random() * 3 + 7, // Random high score for surprise
                compositeScore: this.calculateCompositeScore(activity)
            }));
        
        this.currentPage = 1;
        this.displayCurrentPage();
        this.updateActiveFilters();
        this.updateMatchPercentage();
        this.changeMascotMessage("Surprise! Here are some amazing random activities! 🎲");
        this.playSound('surprise');
    }

    showInitialSuggestions() {
        let availableActivities = this.filterActivities(enhancedDateActivities);
        
        this.currentActivities = availableActivities
            .sort(() => Math.random() - 0.5)
            .map(activity => ({ 
                ...activity, 
                score: 0,
                compositeScore: this.calculateCompositeScore(activity)
            }));
        
        this.currentPage = 1;
        this.displayCurrentPage();
    }

    displayCurrentPage() {
        const startIndex = (this.currentPage - 1) * this.activitiesPerPage;
        const endIndex = startIndex + this.activitiesPerPage;
        const pageActivities = this.currentActivities.slice(startIndex, endIndex);
        
        this.displayActivities(pageActivities);
        this.updatePaginationControls();
    }

    displayActivities(activities) {
        this.activityList.innerHTML = '';
        
        if (activities.length === 0) {
            this.activityList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">😔</div>
                    <h3>No activities found!</h3>
                    <p>Try adjusting your preferences or filters to find more activities.</p>
                </div>
            `;
            return;
        }
        
        activities.forEach(activity => {
            const activityCard = document.createElement('div');
            activityCard.className = 'activity-card';
            
            const tags = activity.tags.map(tag => `<span class="activity-tag">${tag}</span>`).join('');
            
            activityCard.innerHTML = `
                <input type="checkbox" class="activity-checkbox" data-title="${activity.title}">
                <div class="activity-header">
                    <div class="activity-title">${activity.title}</div>
                    <div class="composite-score">${activity.compositeScore} pts</div>
                </div>
                <div class="activity-description">${activity.description}</div>
                <div class="activity-scores">
                    <div class="score">
                        <span>💕 Intimacy:</span>
                        <div class="score-bar">
                            <div class="score-fill" style="width: ${activity.intimacy * 10}%"></div>
                        </div>
                        <span>${activity.intimacy}/10</span>
                    </div>
                    <div class="score">
                        <span>🎲 Spontaneity:</span>
                        <div class="score-bar">
                            <div class="score-fill" style="width: ${activity.spontaneity * 10}%"></div>
                        </div>
                        <span>${activity.spontaneity}/10</span>
                    </div>
                </div>
                <div class="activity-tags">${tags}</div>
            `;
            
            const checkbox = activityCard.querySelector('.activity-checkbox');
            checkbox.addEventListener('change', (e) => {
                if (e.target.checked) {
                    this.completeActivity(activity);
                }
            });
            
            this.activityList.appendChild(activityCard);
        });
    }

    updatePaginationControls() {
        const totalPages = Math.ceil(this.currentActivities.length / this.activitiesPerPage);
        
        this.pageInfoElement.textContent = `Page ${this.currentPage} of ${totalPages || 1}`;
        this.resultsCountElement.textContent = this.currentActivities.length;
        
        this.prevPageBtn.disabled = this.currentPage === 1;
        this.nextPageBtn.disabled = this.currentPage === totalPages || totalPages === 0;
    }

    updateActiveFilters() {
        this.activeFiltersElement.innerHTML = '';
        
        const filters = [];
        if (this.budgetSelect.value !== 'any') filters.push({ label: 'Budget', value: this.budgetSelect.value });
        if (this.difficultySelect.value !== 'any') filters.push({ label: 'Energy', value: this.difficultySelect.value });
        if (this.timeOfDaySelect.value !== 'any') filters.push({ label: 'Time', value: this.timeOfDaySelect.value });
        if (this.locationSelect.value !== 'any') filters.push({ label: 'Location', value: this.locationSelect.value });
        if (this.currentMood) filters.push({ label: 'Mood', value: this.currentMood });
        
        filters.forEach(filter => {
            const filterTag = document.createElement('div');
            filterTag.className = 'filter-tag';
            filterTag.innerHTML = `
                ${filter.label}: ${filter.value}
                <span class="remove" onclick="this.parentElement.remove()">✕</span>
            `;
            this.activeFiltersElement.appendChild(filterTag);
        });
    }

    updateMatchPercentage() {
        const percentage = Math.floor(Math.random() * 20) + 80; // 80-100%
        this.matchPercentageElement.textContent = `${percentage}% Match!`;
    }

    changePage(direction) {
        const totalPages = Math.ceil(this.currentActivities.length / this.activitiesPerPage);
        const newPage = this.currentPage + direction;
        
        if (newPage >= 1 && newPage <= totalPages) {
            this.currentPage = newPage;
            this.displayCurrentPage();
            this.playSound('page');
        }
    }

    // Activity Completion
    completeActivity(activity) {
        const completedActivity = {
            ...activity,
            completedDate: new Date().toLocaleDateString(),
            pointsEarned: activity.compositeScore,
            completedTimestamp: Date.now()
        };
        
        this.completedActivities.push(completedActivity);
        this.totalScore += activity.compositeScore;
        
        this.updateStreak();
        this.saveAllData();
        this.updateAllDisplays();
        this.checkAchievements(activity);
        this.updateWeeklyChallenge(activity);
        
        // Remove from current activities
        this.currentActivities = this.currentActivities.filter(a => a.title !== activity.title);
        
        if (this.currentActivities.length === 0) {
            this.showInitialSuggestions();
        } else {
            this.displayCurrentPage();
        }
        
        this.changeMascotMessage(`Amazing! You earned ${activity.compositeScore} love points! 🌟`);
        this.playSound('complete');
        
        // Show photo upload modal
        setTimeout(() => this.showPhotoModal(completedActivity), 1000);
    }

    updateStreak() {
        const today = new Date().toDateString();
        const lastDate = this.lastActivityDate ? new Date(this.lastActivityDate).toDateString() : null;
        
        if (lastDate === today) {
            // Already completed today, don't update streak
            return;
        }
        
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayString = yesterday.toDateString();
        
        if (lastDate === yesterdayString || lastDate === null) {
            this.currentStreak++;
        } else {
            this.currentStreak = 1;
        }
        
        this.longestStreak = Math.max(this.longestStreak, this.currentStreak);
        this.lastActivityDate = Date.now();
    }

    checkDailyStreak() {
        const today = new Date().toDateString();
        const lastDate = this.lastActivityDate ? new Date(this.lastActivityDate).toDateString() : null;
        
        if (lastDate && lastDate !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayString = yesterday.toDateString();
            
            if (lastDate !== yesterdayString) {
                this.currentStreak = 0;
                this.saveData('currentStreak', this.currentStreak);
                this.updateStreakDisplay();
            }
        }
    }

    // Achievement System
    checkAchievements(activity) {
        const newBadges = [];
        
        // First activity
        if (this.completedActivities.length === 1 && !this.earnedBadges.includes('firstActivity')) {
            newBadges.push('firstActivity');
        }
        
        // Category-based achievements
        const categoryCount = this.completedActivities.filter(a => a.category === activity.category).length;
        if (activity.category === 'romantic' && categoryCount === 5 && !this.earnedBadges.includes('romanticSoul')) {
            newBadges.push('romanticSoul');
        }
        
        // Location-based achievements
        const outdoorCount = this.completedActivities.filter(a => a.location === 'outdoor').length;
        if (outdoorCount === 3 && !this.earnedBadges.includes('adventureSeeker')) {
            newBadges.push('adventureSeeker');
        }
        
        const homeCount = this.completedActivities.filter(a => a.location === 'home').length;
        if (homeCount === 5 && !this.earnedBadges.includes('homebody')) {
            newBadges.push('homebody');
        }
        
        const publicCount = this.completedActivities.filter(a => a.location === 'public').length;
        if (publicCount === 3 && !this.earnedBadges.includes('socialButterfly')) {
            newBadges.push('socialButterfly');
        }
        
        // Budget-based achievements
        const freeCount = this.completedActivities.filter(a => a.budget === 'free').length;
        if (freeCount === 5 && !this.earnedBadges.includes('budgetMaster')) {
            newBadges.push('budgetMaster');
        }
        
        const expensiveCount = this.completedActivities.filter(a => a.budget === 'high').length;
        if (expensiveCount === 3 && !this.earnedBadges.includes('highRoller')) {
            newBadges.push('highRoller');
        }
        
        // Point-based achievements
        if (this.totalScore >= 5000 && !this.earnedBadges.includes('pointCollector')) {
            newBadges.push('pointCollector');
        }
        
        // Level-based achievements
        const level = Math.floor(this.totalScore / 1000) + 1;
        if (level >= 10 && !this.earnedBadges.includes('levelUp')) {
            newBadges.push('levelUp');
        }
        
        // Streak-based achievements
        if (this.currentStreak >= 7 && !this.earnedBadges.includes('perfectWeek')) {
            newBadges.push('perfectWeek');
        }
        
        // Show badges
        newBadges.forEach(badgeId => {
            this.earnedBadges.push(badgeId);
            this.showBadgeModal(badgeId);
        });
        
        // Check for level up
        this.checkLevelUp();
    }

    checkLevelUp() {
        const currentLevel = Math.floor(this.totalScore / 1000) + 1;
        const previousTotal = this.totalScore - this.completedActivities[this.completedActivities.length - 1].pointsEarned;
        const previousLevel = Math.floor(previousTotal / 1000) + 1;
        
        if (currentLevel > previousLevel) {
            setTimeout(() => this.showAchievementModal(currentLevel), 2000);
        }
    }

    // Weekly Challenges
    initializeWeeklyChallenge() {
        if (!this.currentWeeklyChallenge || this.isNewWeek()) {
            this.generateNewWeeklyChallenge();
        }
        this.updateWeeklyChallengeDisplay();
    }

    isNewWeek() {
        if (!this.currentWeeklyChallenge) return true;
        
        const lastWeek = new Date(this.currentWeeklyChallenge.startDate);
        const thisWeek = new Date();
        
        // Get the start of this week (Sunday)
        const startOfThisWeek = new Date(thisWeek);
        startOfThisWeek.setDate(thisWeek.getDate() - thisWeek.getDay());
        startOfThisWeek.setHours(0, 0, 0, 0);
        
        return lastWeek < startOfThisWeek;
    }

    generateNewWeeklyChallenge() {
        const task = weeklyTasks[Math.floor(Math.random() * weeklyTasks.length)];
        
        this.currentWeeklyChallenge = {
            ...task,
            progress: 0,
            completed: false,
            startDate: Date.now()
        };
        
        this.saveData('currentWeeklyChallenge', this.currentWeeklyChallenge);
    }

    updateWeeklyChallenge(activity) {
        if (!this.currentWeeklyChallenge || this.currentWeeklyChallenge.completed) return;
        
        const challenge = this.currentWeeklyChallenge;
        let progressIncrement = 0;
        
        if (challenge.type === 'points') {
            progressIncrement = activity.compositeScore;
        } else if (challenge.type === 'streak') {
            progressIncrement = this.currentStreak >= challenge.target ? challenge.target : 0;
        } else if (challenge.category && activity.category === challenge.category) {
            progressIncrement = 1;
        } else if (challenge.budget && activity.budget === challenge.budget) {
            progressIncrement = 1;
        } else if (challenge.location && activity.location === challenge.location) {
            progressIncrement = 1;
        }
        
        challenge.progress += progressIncrement;
        
        if (challenge.progress >= challenge.target) {
            challenge.completed = true;
            this.changeMascotMessage(`🎉 Weekly challenge completed! You're amazing!`);
            this.playSound('achievement');
        }
        
        this.saveData('currentWeeklyChallenge', challenge);
        this.updateWeeklyChallengeDisplay();
    }

    updateWeeklyChallengeDisplay() {
        if (!this.currentWeeklyChallenge) return;
        
        const challenge = this.currentWeeklyChallenge;
        const startDate = new Date(challenge.startDate);
        const endDate = new Date(startDate);
        endDate.setDate(startDate.getDate() + 7);
        
        const daysLeft = Math.max(0, Math.ceil((endDate - new Date()) / (1000 * 60 * 60 * 24)));
        
        this.challengeTitleElement.textContent = challenge.title;
        this.challengeDescriptionElement.textContent = challenge.description;
        this.challengeTimerElement.textContent = daysLeft > 0 ? `${daysLeft} days left` : 'Expired';
        
        const progressPercent = Math.min(100, (challenge.progress / challenge.target) * 100);
        this.challengeProgressFillElement.style.width = `${progressPercent}%`;
        this.challengeProgressTextElement.textContent = `${challenge.progress}/${challenge.target} ${challenge.type === 'points' ? 'points' : 'completed'}`;
    }

    showWeeklyChallenge() {
        this.changeMascotMessage(`Ready for this week's challenge? You've got this! 💪`);
        document.getElementById('weekly-challenge').scrollIntoView({ behavior: 'smooth' });
    }

    // Display Updates
    updateAllDisplays() {
        this.updateScoreDisplay();
        this.updateStreakDisplay();
        this.updateBadgesDisplay();
        this.updateStatsDisplay();
        this.displayCompletedActivities();
    }

    updateScoreDisplay() {
        this.totalScoreElement.textContent = this.totalScore.toLocaleString();
        
        const level = Math.floor(this.totalScore / 1000) + 1;
        this.achievementLevelElement.textContent = level;
        this.nextLevelElement.textContent = level + 1;
        
        const progressInCurrentLevel = this.totalScore % 1000;
        const progressPercentage = (progressInCurrentLevel / 1000) * 100;
        this.progressFillElement.style.width = `${progressPercentage}%`;
        this.progressPointsElement.textContent = progressInCurrentLevel;
    }

    updateStreakDisplay() {
        this.streakCountElement.textContent = this.currentStreak;
    }

    updateBadgesDisplay() {
        this.badgesGridElement.innerHTML = '';
        
        if (this.earnedBadges.length === 0) {
            this.badgesGridElement.innerHTML = '<div class="badge-placeholder">Complete your first activity to unlock badges! 🏅</div>';
            return;
        }
        
        this.earnedBadges.forEach(badgeId => {
            const badge = badges[badgeId];
            if (badge) {
                const badgeElement = document.createElement('div');
                badgeElement.className = 'badge';
                badgeElement.innerHTML = `
                    <div class="badge-icon">${badge.icon}</div>
                    <div class="badge-name">${badge.name}</div>
                `;
                badgeElement.addEventListener('click', () => this.showBadgeModal(badgeId));
                this.badgesGridElement.appendChild(badgeElement);
            }
        });
    }

    updateStatsDisplay() {
        this.totalCompletedElement.textContent = this.completedActivities.length;
        
        // Calculate this week's completed activities
        const weekStart = new Date();
        weekStart.setDate(weekStart.getDate() - weekStart.getDay());
        weekStart.setHours(0, 0, 0, 0);
        
        const thisWeekCount = this.completedActivities.filter(activity => 
            new Date(activity.completedTimestamp) >= weekStart
        ).length;
        this.weekCompletedElement.textContent = thisWeekCount;
        
        // Calculate favorite activity type
        const categoryCount = {};
        this.completedActivities.forEach(activity => {
            categoryCount[activity.category] = (categoryCount[activity.category] || 0) + 1;
        });
        
        const favoriteCategory = Object.keys(categoryCount).reduce((a, b) => 
            categoryCount[a] > categoryCount[b] ? a : b, '-'
        );
        this.favoriteTypeElement.textContent = favoriteCategory;
    }

    displayCompletedActivities() {
        if (this.completedActivities.length === 0) {
            this.completedList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">🌟</div>
                    <h3>Your adventure starts here!</h3>
                    <p>Complete activities to build your love story and unlock amazing achievements.</p>
                </div>
            `;
            return;
        }
        
        this.completedList.innerHTML = '';
        
        // Show recent 10 completed activities
        this.completedActivities.slice(-10).reverse().forEach(activity => {
            const completedCard = document.createElement('div');
            completedCard.className = 'completed-activity';
            
            completedCard.innerHTML = `
                <div class="activity-info">
                    <div class="activity-title">${activity.title}</div>
                    <div class="completion-date">Completed on ${activity.completedDate}</div>
                </div>
                <div class="points-earned">+${activity.pointsEarned} pts</div>
            `;
            
            this.completedList.appendChild(completedCard);
        });
    }

    // Modal Management
    showAchievementModal(level) {
        document.getElementById('achievement-title').textContent = `Level ${level} Unlocked!`;
        document.getElementById('achievement-description').textContent = 
            `Congratulations! You've reached ${level * 1000} relationship points and unlocked a new achievement level. Keep exploring new activities together!`;
        document.getElementById('points-earned').textContent = '1000';
        
        this.achievementModal.style.display = 'block';
        this.playSound('achievement');
    }

    closeAchievementModal() {
        this.achievementModal.style.display = 'none';
    }

    showBadgeModal(badgeId) {
        const badge = badges[badgeId];
        if (!badge) return;
        
        document.getElementById('badge-icon').textContent = badge.icon;
        document.getElementById('badge-title').textContent = badge.name;
        document.getElementById('badge-description').textContent = badge.description;
        
        this.badgeModal.style.display = 'block';
        this.playSound('badge');
    }

    closeBadgeModal() {
        this.badgeModal.style.display = 'none';
    }

    showPhotoModal(activity) {
        this.currentActivityForPhoto = activity;
        this.photoModal.style.display = 'block';
    }

    initializePhotoUpload() {
        const photoUpload = document.getElementById('photo-upload');
        const photoInput = document.getElementById('photo-input');
        const photoPreview = document.getElementById('photo-preview');
        const previewImage = document.getElementById('preview-image');
        const removePhotoBtn = document.getElementById('remove-photo');
        const skipPhotoBtn = document.getElementById('skip-photo');
        const savePhotoBtn = document.getElementById('save-photo');

        photoUpload.addEventListener('click', () => photoInput.click());
        
        photoUpload.addEventListener('dragover', (e) => {
            e.preventDefault();
            photoUpload.classList.add('dragover');
        });
        
        photoUpload.addEventListener('dragleave', () => {
            photoUpload.classList.remove('dragover');
        });
        
        photoUpload.addEventListener('drop', (e) => {
            e.preventDefault();
            photoUpload.classList.remove('dragover');
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.handlePhotoFile(files[0]);
            }
        });
        
        photoInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                this.handlePhotoFile(e.target.files[0]);
            }
        });
        
        removePhotoBtn.addEventListener('click', () => {
            photoPreview.style.display = 'none';
            photoUpload.style.display = 'block';
            savePhotoBtn.disabled = true;
        });
        
        skipPhotoBtn.addEventListener('click', () => {
            this.photoModal.style.display = 'none';
        });
        
        savePhotoBtn.addEventListener('click', () => {
            // In a real app, you'd upload the photo to a server
            this.changeMascotMessage("Photo saved! What a beautiful memory! 📸");
            this.photoModal.style.display = 'none';
            this.playSound('photo');
        });
    }

    handlePhotoFile(file) {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                document.getElementById('preview-image').src = e.target.result;
                document.getElementById('photo-preview').style.display = 'block';
                document.getElementById('photo-upload').style.display = 'none';
                document.getElementById('save-photo').disabled = false;
            };
            reader.readAsDataURL(file);
        }
    }

    // Onboarding
    showOnboarding() {
        this.onboardingModal.style.display = 'block';
    }

    initializeOnboarding() {
        const nextStepBtns = document.querySelectorAll('.next-step-btn');
        const personalityBtns = document.querySelectorAll('.personality-btn');
        const finishBtn = document.getElementById('finish-onboarding');
        
        let currentStep = 1;
        let selectedPersonality = null;
        
        nextStepBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                currentStep++;
                this.showOnboardingStep(currentStep);
            });
        });
        
        personalityBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                personalityBtns.forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                selectedPersonality = btn.dataset.personality;
            });
        });
        
        finishBtn.addEventListener('click', () => {
            if (selectedPersonality) {
                this.userPersonality = selectedPersonality;
                this.saveData('userPersonality', selectedPersonality);
            }
            
            this.hasShownOnboarding = true;
            this.saveData('hasShownOnboarding', true);
            this.onboardingModal.style.display = 'none';
            this.showInitialSuggestions();
            this.changeMascotMessage("Welcome to LoveQuest! Let's create amazing memories! 🌟");
        });
    }

    showOnboardingStep(step) {
        document.querySelectorAll('.onboarding-step').forEach(stepEl => {
            stepEl.style.display = stepEl.dataset.step == step ? 'block' : 'none';
        });
    }

    // Keyboard Shortcuts
    handleKeyboard(e) {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case 'Enter':
                    e.preventDefault();
                    this.generateSuggestions();
                    break;
                case 'r':
                    e.preventDefault();
                    this.generateSurprise();
                    break;
                case 't':
                    e.preventDefault();
                    this.toggleSettings();
                    break;
            }
        }
        
        if (e.key === 'Escape') {
            // Close any open modals
            document.querySelectorAll('.modal').forEach(modal => {
                modal.style.display = 'none';
            });
            this.settingsPanel.classList.remove('open');
        }
    }

    // Sound Effects
    playSound(type) {
        if (!this.settings.sounds) return;
        
        // In a real app, you'd load and play actual audio files
        const sounds = {
            'complete': '🎉',
            'achievement': '🏆',
            'badge': '🏅',
            'search': '🔍',
            'surprise': '🎲',
            'theme': '🎨',
            'mood': '😊',
            'page': '📄',
            'photo': '📸'
        };
        
        // Visual feedback for sound
        if (sounds[type]) {
            this.changeMascotMessage(`${sounds[type]} ${type} sound!`);
        }
    }

    // Data Persistence
    saveAllData() {
        this.saveData('completedActivities', this.completedActivities);
        this.saveData('totalScore', this.totalScore);
        this.saveData('currentStreak', this.currentStreak);
        this.saveData('longestStreak', this.longestStreak);
        this.saveData('lastActivityDate', this.lastActivityDate);
        this.saveData('earnedBadges', this.earnedBadges);
        this.saveData('currentMood', this.currentMood);
        this.saveData('userPersonality', this.userPersonality);
        this.saveData('settings', this.settings);
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.loveQuestApp = new LoveQuestApp();
});

// Service Worker Registration for PWA functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}