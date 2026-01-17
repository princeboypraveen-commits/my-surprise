function openSurprise() {
    document.getElementById('cover').style.opacity = '0';
    setTimeout(() => {
        document.getElementById('cover').style.display = 'none';
        document.getElementById('main-content').classList.remove('hidden');
        typeWriter();
        
        // Confetti explosion
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#9d1c32', '#ff758c', '#fce4ec']
        });
    }, 1000);
}

const text = "Happy Birthday, My Love! ✨";
let i = 0;
function typeWriter() {
    if (i < text.length) {
        document.getElementById("typewriter").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 120);
    }
}

function scrollToSection(id) {
    const target = document.getElementById(id);
    if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
    }
}

function createHeart() {
    const container = document.getElementById('heart-container');
    if(!container) return;
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.className = 'heart';
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 20 + "px";
    heart.style.animationDuration = Math.random() * 2 + 4 + "s";
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
}
setInterval(createHeart, 600);