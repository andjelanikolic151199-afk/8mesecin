// Niz sa putanjama do tvojih slika
const images = [
    'images/slika1.jpg', // Može biti .jpg ili .png, proveri ekstenzije slika
    'images/slika2.jpg',
    'images/slika3.jpg',
    'images/slika4.jpg',
    'images/slika5.jpg',
    'images/slika6.jpg',
    'images/slika7.jpg'
];

let currentIndex = 0;
const sliderElement = document.getElementById('slider');

// Funkcija koja menja sliku pozadine
function changeBackground() {
    // Postavljamo trenutnu sliku iz niza
    sliderElement.style.backgroundImage = `url('${images[currentIndex]}')`;
    
    // Idemo na sledeću sliku, a ako stignemo do kraja (slika 7), vraćamo se na nulu (slika 1)
    currentIndex = (currentIndex + 1) % images.length;
}

// Pokrećemo funkciju odmah čim se učita stranica
changeBackground();

// Smenjivanje slika na svake 4 sekunde (4000 milisekundi)
setInterval(changeBackground, 4000);
const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');
let scale = 1;
let growing = true;

function drawHeart(s) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(50, 45); // Centriramo srce
    ctx.scale(s, s);       // Skaliranje za pulsiranje
    
    ctx.fillStyle = '#ff6b6b'; // Pastelno crvena

    // 1. Kosi kvadrat (rotiran za 45 stepeni)
    ctx.beginPath();
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(0, 0, 40, 40);

    // 2. Dva kruga (za gornji deo srca)
    ctx.beginPath();
    ctx.arc(20, 0, 20, 0, Math.PI * 2);
    ctx.arc(0, 20, 20, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.restore();
}

function animate() {
    // Logika pulsiranja
    if (growing) { scale += 0.01; if (scale >= 1.2) growing = false; }
    else { scale -= 0.01; if (scale <= 1) growing = true; }

    drawHeart(scale);
    requestAnimationFrame(animate);
}

animate(); // Pokreće animaciju