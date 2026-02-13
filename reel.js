document.getElementById('startReel').addEventListener('click', function () {
    this.classList.add('hidden');
    startReelSequence();
});

function startReelSequence() {
    const scene1 = document.getElementById('scene1');
    const scene2 = document.getElementById('scene2');
    const scene3 = document.getElementById('scene3');
    const flash = document.getElementById('flash');
    const lipsWrapper = document.querySelector('.lips-breathing');

    // Scene 1: Opening (0-3s)
    scene1.classList.add('active');

    // Scene 2: Cinematic Lips (3-7s)
    setTimeout(() => {
        scene1.classList.remove('active');
        scene2.classList.add('active');
    }, 3000);

    // Zoom Kiss (7-10s)
    setTimeout(() => {
        lipsWrapper.classList.remove('lips-breathing');
        lipsWrapper.classList.add('zoom-kiss');
    }, 7500);

    // Flash and Switch to Scene 3 (10s)
    setTimeout(() => {
        flash.classList.add('flash-active');
        scene2.classList.remove('active');
        scene3.classList.add('active');

        // Show Kiss Mark and Text
        document.querySelector('.final-kiss-mark').classList.add('stain-appear');
        document.querySelector('.final-text').classList.add('text-reveal');
    }, 9800);

    // Auto Restart hint or Reset after 15s
    setTimeout(() => {
        const btn = document.getElementById('startReel');
        btn.innerText = "Replay Magic 🔁";
        btn.classList.remove('hidden');
    }, 15000);
}

// Sparkles for Scene 3
function createSparkles() {
    const container = document.querySelector('.sparkles-container');
    for (let i = 0; i < 30; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'absolute';
        sparkle.style.width = '2px';
        sparkle.style.height = '2px';
        sparkle.style.backgroundColor = 'white';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.borderRadius = '50%';
        sparkle.style.boxShadow = '0 0 5px white';
        sparkle.style.opacity = Math.random();

        sparkle.animate([
            { opacity: 0 },
            { opacity: 1 },
            { opacity: 0 }
        ], {
            duration: 1000 + Math.random() * 2000,
            iterations: Infinity
        });

        container.appendChild(sparkle);
    }
}

createSparkles();
