// Falling hearts animation logic
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";
    document.body.appendChild(heart);
    setTimeout(() => {
        heart.remove();
    }, 5000);
}
setInterval(createHeart, 300);

// "No" button running away logic
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const proposalMsg = document.getElementById('proposalMsg');
const mainContainer = document.querySelector('.container');

noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', (e) => { e.preventDefault(); moveButton(); }); // Prevent touch click
noBtn.addEventListener('click', (e) => { e.preventDefault(); moveButton(); }); // Prevent click
noBtn.addEventListener('mousedown', (e) => { e.preventDefault(); moveButton(); }); // Prevent mousedown

function moveButton() {
    const margin = 20;
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    // Bounds check
    const maxX = window.innerWidth - btnWidth - margin;
    const maxY = window.innerHeight - btnHeight - margin;

    // Random position within bounds
    const x = Math.max(margin, Math.random() * maxX);
    const y = Math.max(margin, Math.random() * maxY);

    // Use fixed positioning to ensure it's relative to the viewport, 
    // regardless of parent container styles
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
}

// "Yes" button click logic
yesBtn.addEventListener('click', () => {
    // Hide buttons or container
    mainContainer.style.display = 'none'; // Or just hide buttons

    // Show proposal message
    proposalMsg.style.display = 'block';

    // Launch Confetti
    launchConfetti();

    // Add extra hearts rapidly
    let interval = setInterval(createHeart, 100);
    setTimeout(() => clearInterval(interval), 5000); // Stop rapid hearts after 5s

    // Add extra text or change GIF if needed
    // You could also play a sound here if desired, but user didn't ask explicitly.
});

function launchConfetti() {
    // Requires canvas-confetti library
    if (typeof confetti === 'function') {
        var duration = 3 * 1000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        var random = function (min, max) {
            return Math.random() * (max - min) + min;
        };

        var interval = setInterval(function () {
            var timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            var particleCount = 50 * (timeLeft / duration);
            // since particles fall down, start a bit higher than random
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
    }
}
