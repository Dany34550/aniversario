const startBtn = document.getElementById('startBtn');
const questions = document.getElementById('questions');
const submitBtn = document.getElementById('submitBtn');
const messageDiv = document.getElementById('message');
const finalMessage = document.getElementById('finalMessage');
const gallery = document.getElementById('gallery');
const bgMusic = document.getElementById('bgMusic');

// Criar corações flutuantes
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.animationDuration = (4 + Math.random() * 4) + 's';
    document.body.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 6000);
}
setInterval(createHeart, 300);

startBtn.addEventListener('click', () => {
    startBtn.classList.add('hidden');
    questions.classList.remove('hidden');
    bgMusic.play();
});

submitBtn.addEventListener('click', () => {
    const q1 = document.getElementById('q1').value;
    const q2 = document.getElementById('q2').value;
    const q3 = document.getElementById('q3').value;

    let message = `Amor, cada momento que passamos juntos, como "${q1}", me faz perceber o quanto você é incrível. `;

    if(q2.toLowerCase().includes("viajar")) {
        message += `Sonhar com "${q2}" me faz querer planejar cada viagem ao seu lado. `;
    } else {
        message += `Sonhar com "${q2}" me enche de alegria e esperança para o nosso futuro. `;
    }

    message += `Ver que hoje você se sente "${q3}" me faz te amar ainda mais. Te amo infinitamente! 💖`;

    finalMessage.textContent = message;
    questions.classList.add('hidden');
    messageDiv.classList.remove('hidden');
    gallery.classList.remove('hidden');
});
