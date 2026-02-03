// Create floating hearts
function createFloatingHearts() {
    const container = document.getElementById('heartContainer');
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💘'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
        container.appendChild(heart);
        
        setTimeout(() => heart.remove(), 10000);
    }, 800);
}

createFloatingHearts();

// Handle buttons
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const initialScreen = document.getElementById('initialScreen');
const successScreen = document.getElementById('successScreen');

// Yes button - show success
yesBtn.addEventListener('click', () => {
    createSparkles(yesBtn);
    setTimeout(() => {
        initialScreen.style.display = 'none';
        successScreen.classList.add('active');
        createConfetti();
    }, 300);
});

// No button - run away!
noBtn.addEventListener('mouseenter', () => {
    const container = document.querySelector('.container');
    const btnRect = noBtn.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    
    const maxX = containerRect.width - btnRect.width - 40;
    const maxY = containerRect.height - btnRect.height - 40;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    noBtn.style.position = 'absolute';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.transition = 'all 0.3s ease';
});

// Create sparkles effect
function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 20; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = centerX + 'px';
        sparkle.style.top = centerY + 'px';
        
        const angle = (Math.PI * 2 * i) / 20;
        const distance = 50 + Math.random() * 50;
        sparkle.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
        sparkle.style.setProperty('--ty', Math.sin(angle) * distance + 'px');
        
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 1000);
    }
}

// Create confetti effect
function createConfetti() {
    const container = document.getElementById('heartContainer');
    const confettiColors = ['#ff6b9d', '#ffd700', '#ff69b4', '#fff', '#ffb3c6'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'absolute';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-20px';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.animation = `float ${Math.random() * 3 + 3}s ease-in forwards`;
            confetti.style.opacity = '1';
            container.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 6000);
        }, i * 30);
    }
}