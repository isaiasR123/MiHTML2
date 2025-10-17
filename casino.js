
const symbols = ['7','7','7','7','7','7','🍒','🍋','🔔','⭐','🍀'];


const reelEls = [
  document.getElementById('reel1'),
  document.getElementById('reel2'),
  document.getElementById('reel3')
];
const spinBtn = document.getElementById('spinBtn');
const resetBtn = document.getElementById('resetBtn');
const mensaje = document.getElementById('mensaje');
const intentosEl = document.getElementById('intentos');
const mejorEl = document.getElementById('mejor');
const contenido = document.getElementById('contenido');
const irArcade = document.getElementById('irArcade');

let intentos = 0;
let mejor = parseInt(localStorage.getItem('mejorIntentos')) || 0;
if (mejorEl) mejorEl.innerText = mejor;

function randomSymbol() {
    return symbols[Math.floor(Math.random() * symbols.length)];
}

function spin() {
    spinBtn.disabled = true;
    if (mensaje) { mensaje.innerText = 'Girando...'; mensaje.style.color = '#ddd'; }

    const durations = [900, 1300, 1700];
    const intervals = [];

    reelEls.forEach((el, i) => {
        if (!el) return;
        let start = Date.now();
        intervals[i] = setInterval(() => {
            el.innerText = randomSymbol();
            el.style.transform = `translateY(${Math.sin((Date.now()-start)/80)*4}px)`;
        }, 80);

        setTimeout(() => {
            clearInterval(intervals[i]);
            el.innerText = randomSymbol();
            el.style.transform = 'translateY(0)';
            if (i === reelEls.length -1) setTimeout(evaluar, 200);
        }, durations[i]);
    });

    intentos++;
    if (intentosEl) intentosEl.innerText = intentos;
}

function evaluar() {
    const vals = reelEls.map(r => r ? r.innerText : '');
    const win = vals.every(v => v === '7');

    if(win){
        if (mensaje) { mensaje.innerText = '¡GANASTE! 777 — Página desbloqueada'; mensaje.style.color = '#39ff14'; }
        mostrarContenido();
        if(intentos < mejor || mejor === 0){
            mejor = intentos;
            try { localStorage.setItem('mejorIntentos', mejor); } catch(e){}
            if (mejorEl) mejorEl.innerText = mejor;
        }
    } else {
        if (mensaje) { mensaje.innerText = 'No salió 777. ¡Intentá de nuevo!'; mensaje.style.color = '#ffcc00'; }
    }
    if (spinBtn) spinBtn.disabled = false;
}

function mostrarContenido() {
    if (contenido) contenido.classList.add('contenido-visible');
    const main = document.getElementById('mainContent');
    if (main) main.classList.remove('locked');
    main.scrollIntoView({ behavior: 'smooth' });

    try { localStorage.setItem('arcadeUnlocked', '1'); } catch(e) {}
}

function resetGame(){
    intentos = 0;
    if (intentosEl) intentosEl.innerText = intentos;
    if (mensaje) mensaje.innerText = 'Listo. ¡Suerte!';
    if (contenido) contenido.classList.remove('contenido-visible');
}

if (spinBtn) spinBtn.addEventListener('click', spin);
if (resetBtn) resetBtn.addEventListener('click', resetGame);
if (irArcade) irArcade.addEventListener('click', () => {
    window.location.href = 'index.html';
});

document.addEventListener('DOMContentLoaded', () => {
    try {
        if (localStorage.getItem('arcadeUnlocked') === '1') {
            const main = document.getElementById('mainContent');
            if (main) main.classList.remove('locked');
        }
    } catch (e) {}
});
