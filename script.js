// Background Music Control - Starts on Heart Click
const backgroundMusic = document.getElementById('backgroundMusic');
const muteToggle = document.getElementById('muteToggle');
const mainHeart = document.getElementById('mainHeart');
let musicStarted = false;

// Target volume
const targetVolume = 0.3;

backgroundMusic.addEventListener('error', (e) => {
    console.error('Music loading error:', e);
    if (backgroundMusic.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
        console.error('No audio source could be loaded. Please add romantic-song.mp3 to your folder.');
    }
});

// Function to start music
function startMusic() {
    if (musicStarted) return;
    
    musicStarted = true;
    backgroundMusic.muted = false;
    backgroundMusic.volume = targetVolume;
    
    backgroundMusic.play()
        .then(() => {
            console.log('Music started playing!');
            mainHeart.classList.add('music-playing');
        })
        .catch(error => {
            console.log('Play failed:', error.message);
            musicStarted = false; // Allow retry
            alert('Unable to play music. Please make sure romantic-song.mp3 is in your folder.');
        });
}

// Start music when heart is clicked
mainHeart.addEventListener('click', startMusic);

// Mute toggle functionality
muteToggle.addEventListener('click', () => {
    if (backgroundMusic.muted || backgroundMusic.volume === 0) {
        backgroundMusic.muted = false;
        backgroundMusic.volume = targetVolume;
        muteToggle.classList.remove('muted');
        muteToggle.querySelector('.mute-icon').textContent = '🔊';
        console.log('Music unmuted');
        
        // Make sure it's playing
        if (backgroundMusic.paused) {
            musicStarted = false;
            startMusic();
        }
    } else {
        backgroundMusic.muted = true;
        muteToggle.classList.add('muted');
        muteToggle.querySelector('.mute-icon').textContent = '🔇';
        console.log('Music muted');
    }
});

// Romantic quotes rotation
const romanticQuotes = [
    "In all the world, there is no heart for me like yours...",
    "You are my today and all of my tomorrows...",
    "I love you not only for what you are, but for what I am when I am with you...",
    "In you, I've found the love of my life and my closest, truest friend...",
    "Every love story is beautiful, but ours is my favorite...",
    "You are my sun, my moon, and all my stars..."
];

let quoteIndex = 0;
const quoteElement = document.getElementById('romanticQuote');

function rotateQuotes() {
    quoteElement.style.opacity = '0';
    quoteElement.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        quoteIndex = (quoteIndex + 1) % romanticQuotes.length;
        quoteElement.textContent = romanticQuotes[quoteIndex];
        quoteElement.style.opacity = '1';
        quoteElement.style.transform = 'translateY(0)';
    }, 500);
}

quoteElement.style.transition = 'all 0.5s ease';
setInterval(rotateQuotes, 6000);

// Rose petals falling animation
function createRosePetal() {
    const petal = document.createElement('div');
    petal.className = 'rose-petal';
    petal.innerHTML = '🌹';
    petal.style.left = Math.random() * 100 + '%';
    petal.style.top = '-50px';
    petal.style.fontSize = (Math.random() * 15 + 15) + 'px';
    petal.style.opacity = Math.random() * 0.6 + 0.4;
    petal.style.animationDuration = (Math.random() * 10 + 10) + 's';
    
    document.body.appendChild(petal);
    
    setTimeout(() => {
        petal.remove();
    }, 20000);
}

// Create rose petals periodically
setInterval(createRosePetal, 600);
for (let i = 0; i < 5; i++) {
    setTimeout(createRosePetal, i * 400);
}

// Bubu Dudu floating emojis
function createFloatingBear() {
    const bear = document.createElement('div');
    const bearTypes = ['🐻', '🐼', '💕', '🧸'];
    bear.className = 'rose-petal';
    bear.innerHTML = bearTypes[Math.floor(Math.random() * bearTypes.length)];
    bear.style.left = Math.random() * 100 + '%';
    bear.style.top = '-50px';
    bear.style.fontSize = (Math.random() * 20 + 20) + 'px';
    bear.style.opacity = Math.random() * 0.5 + 0.3;
    bear.style.animationDuration = (Math.random() * 12 + 12) + 's';
    
    document.body.appendChild(bear);
    
    setTimeout(() => {
        bear.remove();
    }, 24000);
}

// Create Bubu Dudu bears periodically
setInterval(createFloatingBear, 2000);
for (let i = 0; i < 3; i++) {
    setTimeout(createFloatingBear, i * 800);
}

// Typewriter effect
const messages = [
    "I am sorry for hurting a heart so pure like yours...",
    "Loving you is the bestest thing I've ever done...",
    "You make my heart go on a roller coaster, every single day...",
    "With you, i feel complete...",
    "We are the best..."
];

let messageIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typewriterElement = document.getElementById('typewriter');

function typeWriter() {
    const currentMessage = messages[messageIndex];
    
    if (!isDeleting) {
        typewriterElement.textContent = currentMessage.substring(0, charIndex + 1);
        charIndex++;
        
        if (charIndex === currentMessage.length) {
            isDeleting = true;
            setTimeout(typeWriter, 3000);
            return;
        }
    } else {
        typewriterElement.textContent = currentMessage.substring(0, charIndex);
        charIndex--;
        
        if (charIndex === 0) {
            isDeleting = false;
            messageIndex = (messageIndex + 1) % messages.length;
        }
    }
    
    setTimeout(typeWriter, isDeleting ? 30 : 80);
}

// Start typewriter effect
setTimeout(() => {
    typeWriter();
}, 500);

// Interactive hearts grid
const heartsGrid = document.getElementById('heartsGrid');
const reasons = [
    "Your softness ;)",
    "Your tharak",
    "Your Manglu energy",
    "How you baby me",
    "Your all rounderness",
    "Your eyesssssss",
    "Your cutenessss",
    "Your tech savyness",
    "Just one more",
    "Your beautyy",
    "Check last one",
    "Meeeeeeeeee"
];

// Create heart items
reasons.forEach((reason, index) => {
    const heartItem = document.createElement('div');
    heartItem.className = 'heart-item';
    heartItem.innerHTML = `
        <span class="heart-icon">❤️</span>
        <span class="reason">${reason}</span>
    `;
    
    heartItem.addEventListener('click', function() {
        if (!this.classList.contains('revealed')) {
            this.classList.add('revealed');
            createHeartBurst(this);
        }
    });
    
    heartsGrid.appendChild(heartItem);
});

function createHeartBurst(element) {
    const rect = element.getBoundingClientRect();
    const hearts = ['💕', '💖', '💗', '💝'];
    
    for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = rect.left + rect.width / 2 + 'px';
        heart.style.top = rect.top + rect.height / 2 + 'px';
        
        const angle = (i / 8) * Math.PI * 2;
        const distance = 100;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        heart.style.setProperty('--tx', tx + 'px');
        heart.style.setProperty('--ty', ty + 'px');
        
        document.body.appendChild(heart);
        
        setTimeout(() => heart.remove(), 1000);
    }
}

// Add burst animation style
const burstStyle = document.createElement('style');
burstStyle.textContent = `
    .floating-heart {
        animation: burst 1s ease-out forwards;
    }
    @keyframes burst {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(var(--tx), var(--ty)) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(burstStyle);

// Love meter animation
const loveMeter = document.getElementById('loveMeter');
const meterText = document.getElementById('meterText');

setTimeout(() => {
    loveMeter.style.width = '100%';
    let count = 0;
    const interval = setInterval(() => {
        count++;
        meterText.textContent = count + '%';
        if (count >= 100) {
            clearInterval(interval);
            meterText.textContent = '∞% Love! 💕';
        }
    }, 30);
}, 1000);

// Create floating hearts in the background
function createFloatingHeart() {
    const heartsContainer = document.querySelector('.hearts-background');
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.cssText = `
        position: absolute;
        left: ${Math.random() * 100}%;
        top: 100%;
        font-size: ${Math.random() * 20 + 20}px;
        opacity: ${Math.random() * 0.5 + 0.3};
        animation: float-up ${Math.random() * 3 + 4}s linear;
        pointer-events: none;
    `;
    
    heartsContainer.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// Create hearts periodically
setInterval(createFloatingHeart, 300);

// Initial hearts
for (let i = 0; i < 10; i++) {
    setTimeout(createFloatingHeart, i * 200);
}

// Love button surprise
const loveButton = document.getElementById('loveButton');
const surpriseMessage = document.getElementById('surpriseMessage');
let buttonClicked = false;

loveButton.addEventListener('click', () => {
    if (!buttonClicked) {
        buttonClicked = true;
        surpriseMessage.classList.add('show');
        
        // Create massive burst of hearts
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                createFloatingHeartFromButton();
            }, i * 50);
        }
        
        // Confetti effect
        createConfetti();
        
        // Change button text and style
        loveButton.querySelector('.button-text').textContent = 'Forever Yours ❤️';
        loveButton.style.background = 'linear-gradient(135deg, #f50057 0%, #c51162 100%)';
        loveButton.style.transform = 'scale(1.1)';
        
        // Create extra rose petals burst
        for (let i = 0; i < 20; i++) {
            setTimeout(createRosePetal, i * 100);
        }
        
        setTimeout(() => {
            loveButton.style.transform = 'scale(1)';
        }, 300);
    }
});

function createFloatingHeartFromButton() {
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💓', '💞'];
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.bottom = '0';
    heart.style.fontSize = `${Math.random() * 20 + 30}px`;
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 4000);
}

// Simple confetti effect
function createConfetti() {
    const colors = ['#ff1744', '#f50057', '#ff4081', '#ff80ab', '#ff5252', '#ffffff'];
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            const size = Math.random() * 10 + 5;
            confetti.style.cssText = `
                position: fixed;
                width: ${size}px;
                height: ${size}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}%;
                top: -20px;
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                animation: fall ${Math.random() * 2 + 2}s linear;
                pointer-events: none;
                z-index: 1000;
                transform: rotate(${Math.random() * 360}deg);
            `;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 20);
    }
}

// Add fall animation for confetti
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add hover effects to notes with 3D tilt
const notes = document.querySelectorAll('.note');
notes.forEach(note => {
    note.addEventListener('mousemove', (e) => {
        const rect = note.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        note.style.transform = `
            translateY(-15px) 
            perspective(1000px) 
            rotateX(${rotateX}deg) 
            rotateY(${rotateY}deg) 
            scale(1.05)
        `;
    });
    
    note.addEventListener('mouseleave', () => {
        note.style.transform = 'translateY(0) rotateX(0) rotateY(0) scale(1)';
    });
});

// Parallax effect for floating hearts
document.addEventListener('mousemove', (e) => {
    const hearts = document.querySelectorAll('.hearts-background > div');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    hearts.forEach((heart, index) => {
        const speed = (index % 3 + 1) * 0.5;
        const x = (mouseX - 0.5) * speed * 50;
        const y = (mouseY - 0.5) * speed * 50;
        heart.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// Memory cards interaction
const memoryCards = document.querySelectorAll('.memory-card');
memoryCards.forEach((card, index) => {
    card.addEventListener('click', function() {
        this.style.animation = 'pulse 0.6s ease';
        
        // Create hearts burst from card
        const rect = this.getBoundingClientRect();
        for (let i = 0; i < 5; i++) {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.innerHTML = '💕';
            heart.style.left = rect.left + rect.width / 2 + 'px';
            heart.style.top = rect.top + rect.height / 2 + 'px';
            heart.style.position = 'fixed';
            
            const angle = (i / 5) * Math.PI * 2;
            const distance = 80;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            
            heart.style.setProperty('--tx', tx + 'px');
            heart.style.setProperty('--ty', ty + 'px');
            
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 1000);
        }
        
        setTimeout(() => {
            this.style.animation = '';
        }, 600);
    });
});

// Add pulse animation
const pulseStyle = document.createElement('style');
pulseStyle.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }
`;
document.head.appendChild(pulseStyle);
