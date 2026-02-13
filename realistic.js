document.getElementById('trigger').addEventListener('click', function () {
    this.classList.add('hidden');
    playRealisticKiss();
});

function playRealisticKiss() {
    const intro = document.getElementById('intro');
    const kissScene = document.getElementById('kiss-scene');
    const finalStage = document.getElementById('final-stage');
    const lipsPhysical = document.querySelector('.lips-physical');

    // Initial Breath state
    lipsPhysical.classList.add('breathing');

    // Step 1: Fade out Intro (2s)
    setTimeout(() => {
        intro.classList.remove('active');
        kissScene.classList.add('active');
    }, 3000);

    // Step 2: Perform Kiss Action (after 2s in kiss scene)
    setTimeout(() => {
        lipsPhysical.classList.remove('breathing');
        lipsPhysical.classList.add('pressing-kiss');
    }, 5500);

    // Step 3: Transition to Mark (after kiss compression)
    setTimeout(() => {
        kissScene.classList.remove('active');
        finalStage.classList.add('active');

        // Appear sequence
        document.querySelector('.lipstick-print').classList.add('print-active');

        setTimeout(() => {
            document.querySelector('.romantic-text').classList.add('text-reveal');
            setTimeout(() => {
                document.querySelector('.hindi-text.large').classList.add('text-reveal');
            }, 500);
        }, 800);

        createGlowDust();
    }, 8500);
}

function createGlowDust() {
    const container = document.querySelector('.glow-dust');
    for (let i = 0; i < 40; i++) {
        const p = document.createElement('div');
        p.style.position = 'absolute';
        p.style.width = Math.random() * 3 + 'px';
        p.style.height = p.style.width;
        p.style.background = 'rgba(255, 255, 255, 0.6)';
        p.style.borderRadius = '50%';
        p.style.boxShadow = '0 0 5px white';

        const startX = Math.random() * 100;
        const startY = 40 + Math.random() * 40;
        p.style.left = startX + '%';
        p.style.top = startY + '%';

        container.appendChild(p);

        p.animate([
            { transform: 'translateY(0) scale(1)', opacity: 0 },
            { opacity: 0.8, offset: 0.2 },
            { transform: `translateY(${-100 - Math.random() * 100}px) scale(0)`, opacity: 0 }
        ], {
            duration: 2000 + Math.random() * 3000,
            iterations: Infinity,
            delay: Math.random() * 2000
        });
    }
}
