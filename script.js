// Biblical verses data
const biblicalVerses = [
    {
        verse: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
        reference: "John 3:16"
    },
    {
        verse: "The Lord is my shepherd, I lack nothing.",
        reference: "Psalm 23:1"
    },
    {
        verse: "I can do all this through him who gives me strength.",
        reference: "Philippians 4:13"
    },
    {
        verse: "Commit your way to the Lord; trust in him and he will do this.",
        reference: "Psalm 37:5"
    },
    {
        verse: "And we know that in all things God works for the good of those who love him.",
        reference: "Romans 8:28"
    },
    {
        verse: "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.",
        reference: "Isaiah 41:10"
    },
    {
        verse: "Trust in the Lord with all your heart and lean not on your own understanding.",
        reference: "Proverbs 3:5"
    },
    {
        verse: "But blessed is the one who trusts in the Lord, whose confidence is in him.",
        reference: "Jeremiah 17:7"
    },
    {
        verse: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, to give you hope and a future.",
        reference: "Jeremiah 29:11"
    },
    {
        verse: "The Lord will grant you abundant prosperity—in the fruit of your womb, the young of your livestock and the crops of your ground.",
        reference: "Deuteronomy 28:11"
    },
    {
        verse: "Be still before the Lord and wait patiently for him.",
        reference: "Psalm 37:7"
    },
    {
        verse: "The Lord is my light and my salvation—whom shall I fear? The Lord is the stronghold of my life—of whom shall I be afraid?",
        reference: "Psalm 27:1"
    },

    {
        verse: "For through the law I died to the law so that I might live for God. I have been crucified with Christ and I no longer live, but Christ lives in me. The life I now live in the body, I live by faith in the Son of God, who loved me and gave himself for me.",
        reference: "Galatians 2:19-20"
    },

    {
        verse: "If the world hates you, keep in mind that it hated me first.",
        reference: "John 15:18"
    },

    {
        verse: "I have told you these things, so that in me you may have peace. In this world you will have trouble. But take heart! I have overcome the world.",
        reference: "John 16:33"
    },

    {
        verse: "Come to me, all you who are weary and burdened, and I will give you rest.",
        reference: "Matthew 11:28"
    },

    {
        verse: "In the same way, faith by itself, if it is not accompanied by action, is dead",
        reference: "James 2:17"
    }
];

// Control variables
let currentLandscape = 0;
let currentVerse = 0;

// DOM elements
const landscapes = document.querySelectorAll('.landscape');
const verseText = document.getElementById('verseText');
const verseReference = document.getElementById('verseReference');
const verseContainer = document.getElementById('verseContainer');
const progressIndicators = document.getElementById('progressIndicators');

// Initialize landscapes with background images
function initializeLandscapes() {
    landscapes.forEach(landscape => {
        const bgUrl = landscape.getAttribute('data-bg');
        landscape.style.backgroundImage = `url(${bgUrl})`;
    });
}

// Create progress indicators
function createProgressIndicators() {
    progressIndicators.innerHTML = '';
    biblicalVerses.forEach((_, index) => {
        const indicator = document.createElement('div');
        indicator.className = `indicator ${index === currentVerse ? 'active' : ''}`;
        progressIndicators.appendChild(indicator);
    });
}

// Change landscape
function changeLandscape() {
    landscapes[currentLandscape].classList.remove('active');
    currentLandscape = (currentLandscape + 1) % landscapes.length;
    landscapes[currentLandscape].classList.add('active');
}

// Change verse
function changeVerse() {
    verseContainer.classList.add('fade-out');
    
    setTimeout(() => {
        currentVerse = (currentVerse + 1) % biblicalVerses.length;
        verseText.textContent = `"${biblicalVerses[currentVerse].verse}"`;
        verseReference.textContent = biblicalVerses[currentVerse].reference;
        
        // Update indicators
        const indicators = document.querySelectorAll('.indicator');
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentVerse);
        });
        
        verseContainer.classList.remove('fade-out');
    }, 500);
}

// Initialize application
function init() {
    initializeLandscapes();
    createProgressIndicators();
    
    // Change landscape every 15 seconds
    setInterval(changeLandscape, 15000);
    
    // Change verse every 1 minute (60000ms)
    setInterval(changeVerse, 60000);
}

// Start when page loads
document.addEventListener('DOMContentLoaded', init);