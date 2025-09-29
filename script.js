// Contenedor del árbol de corazones
const heartTree = document.getElementById('heart-tree');

// Colores aleatorios para los corazones
const colors = ['#ff7e7e', '#ffb56b', '#ffec82', '#a0e4a0', '#9ed2ef', '#e3a0ff', '#ff6b9a', '#ff9f9a', '#ffc15d'];

// Genera los corazones de forma aleatoria
function generateHearts() {
    // Genera 500 corazones para un efecto denso
    for (let i = 0; i < 500; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';

        // Posiciona el corazón de forma aleatoria en el contenedor del árbol
        const x = Math.random() * 250 - 125; // Rango para un círculo
        const y = Math.random() * 250 - 125;

        // Limita la posición para que forme una figura de corazón
        if (Math.sqrt(x * x + y * y) > 125) continue;

        heart.style.left = `${x + 150}px`;
        heart.style.top = `${y + 150}px`;

        // Asigna un color aleatorio
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        heart.style.backgroundColor = randomColor;

        // Retraso para la animación
        heart.style.animationDelay = `${i * 0.01}s`;

        heartTree.appendChild(heart);
    }
}

// Llama a la función para generar los corazones cuando la página se carga
document.addEventListener('DOMContentLoaded', generateHearts);

// * Código para el contador de tiempo *

// La fecha y hora en que "comenzó el amor"
const startDate = new Date('2025-09-26T00:00:00');

function updateTimer() {
    const now = new Date();
    const diff = now.getTime() - startDate.getTime();

    // Calcula días, horas, minutos y segundos
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    // Muestra el resultado
    const timerElement = document.getElementById('timer');
    timerElement.textContent = `${days} días ${hours} horas ${minutes} minutos ${seconds} segundos`;
}

// Actualiza el contador cada segundo
setInterval(updateTimer, 1000);

// Llama a la función una vez al inicio para que no haya un retraso
updateTimer();
