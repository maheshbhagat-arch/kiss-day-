document.addEventListener('DOMContentLoaded', () => {
    const starsContainer = document.querySelector('.stars-container');
    const petalsContainer = document.querySelector('.petals-container');
    const particlesContainer = document.querySelector('.particles-container');
    const sceneContainer = document.querySelector('.scene-container');
    const island = document.querySelector('.floating-island');

    // Create Stars
    function createStars() {
        const starCount = 150;
        for (let i = 0; i < starCount; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            const size = Math.random() * 3;
            const x = Math.random() * 100;
            const y = Math.random() * 70; // Stars mostly in top part
            const duration = 2 + Math.random() * 3;

            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.left = `${x}%`;
            star.style.top = `${y}%`;
            star.style.setProperty('--duration', `${duration}s`);
            star.style.animationDelay = `${Math.random() * 5}s`;

            starsContainer.appendChild(star);
        }
    }

    // Create Petals
    function createPetal() {
        const petal = document.createElement('div');
        petal.className = 'petal';
        const size = 10 + Math.random() * 15;
        const startX = Math.random() * 100;
        const duration = 10 + Math.random() * 15;

        petal.style.width = `${size}px`;
        petal.style.height = `${size * 0.8}px`;
        petal.style.left = `${startX}%`;
        petal.style.animationDuration = `${duration}s`;
        petal.style.opacity = 0.5 + Math.random() * 0.5;

        petalsContainer.appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, duration * 1000);
    }

    // Create Heart Particles
    function createHeart() {
        const hearts = ['❤️', '✨', '💖', '⭐'];
        const heart = document.createElement('div');
        heart.className = 'heart-particle';
        heart.innerText = hearts[Math.floor(Math.random() * hearts.length)];

        const startX = 20 + Math.random() * 60; // Concentrated around middle
        const delay = Math.random() * 2;
        const duration = 3 + Math.random() * 4;

        heart.style.left = `${startX}%`;
        heart.style.bottom = '20%';
        heart.style.fontSize = `${10 + Math.random() * 20}px`;
        heart.style.animationDuration = `${duration}s`;
        heart.style.animationDelay = `${delay}s`;

        particlesContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, (duration + delay) * 1000);
    }

    // Parallax Effect
    sceneContainer.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 50;
        island.style.transform = `translate(${xAxis}px, ${yAxis}px)`;
    });

    // Create Clouds
    function createClouds() {
        const cloudCount = 8;
        for (let i = 0; i < cloudCount; i++) {
            const cloud = document.createElement('div');
            cloud.className = 'cloud';
            const width = 200 + Math.random() * 300;
            const height = 100 + Math.random() * 150;
            const top = Math.random() * 60;
            const left = Math.random() * 100 - 20;
            const duration = 60 + Math.random() * 120;

            cloud.style.width = `${width}px`;
            cloud.style.height = `${height}px`;
            cloud.style.top = `${top}%`;
            cloud.style.left = `${left}%`;
            cloud.style.animationDuration = `${duration}s`;
            cloud.style.animationDelay = `-${Math.random() * duration}s`;

            document.querySelector('.clouds-container').appendChild(cloud);
        }
    }

    // Interaction: Kiss Button
    const kissBtn = document.getElementById('kissBtn');
    const interactiveStart = document.querySelector('.interactive-start');
    const kissAnimation = document.getElementById('kissAnimation');
    const kissMarkContainer = document.getElementById('kissMarkContainer');

    kissBtn.addEventListener('click', () => {
        // Fade out initial UI
        interactiveStart.classList.add('fade-out');
        setTimeout(() => interactiveStart.classList.add('hidden'), 500);

        // Show Kiss Animation
        kissAnimation.classList.remove('hidden');
        kissAnimation.classList.add('kiss-active');

        // Vibration effect (if mobile)
        if (navigator.vibrate) {
            navigator.vibrate([100, 30, 200]);
        }

        // Trigger heavy heart burst
        for (let i = 0; i < 30; i++) {
            setTimeout(createHeart, i * 50);
        }

        // After kiss, show mark
        setTimeout(() => {
            kissAnimation.classList.add('fade-out');
            setTimeout(() => kissAnimation.classList.add('hidden'), 500);

            kissMarkContainer.classList.remove('hidden');
            kissMarkContainer.style.opacity = '1';
            kissMarkContainer.classList.add('mark-active');

            // Final burst
            for (let i = 0; i < 20; i++) {
                setTimeout(createHeart, i * 100);
            }
        }, 1200); // Matches lip-zoom duration
    });

    // Intervals
    createStars();
    createClouds();
    setInterval(createPetal, 500);
    setInterval(createHeart, 800);

    // Initial heart burst
    for (let i = 0; i < 10; i++) setTimeout(createHeart, i * 100);
});
