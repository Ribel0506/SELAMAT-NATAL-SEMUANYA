// ===== JAVASCRIPT CODE =====

// Deteksi apakah perangkat mobile
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
const isSmallScreen = window.innerWidth <= 480;

// Adjust untuk mobile
if (isMobile || isSmallScreen) {
    document.documentElement.style.fontSize = '14px';
}

// Ambil semua elemen
const envelope = document.getElementById('envelope');
const inputSection = document.getElementById('inputSection');
const nameInput = document.getElementById('nameInput');
const submitBtn = document.getElementById('submitBtn');
const letter = document.getElementById('letter');
const constellationName = document.getElementById('constellationName');
const messageText = document.getElementById('messageText');
const bgMusic = document.getElementById('bgMusic');
const starsCanvas = document.getElementById('starsCanvas');
const glitter = document.getElementById('glitter');
const backgroundSnow = document.getElementById('backgroundSnow');

// Setup canvas untuk bintang background
const ctx = starsCanvas.getContext('2d');
starsCanvas.width = window.innerWidth;
starsCanvas.height = window.innerHeight;

// Array untuk menyimpan bintang
let stars = [];

// Buat bintang background
function createStars() {
    stars = [];
    for (let i = 0; i < 200; i++) {
        stars.push({
            x: Math.random() * starsCanvas.width,
            y: Math.random() * starsCanvas.height,
            radius: Math.random() * 2,
            opacity: Math.random(),
            speed: Math.random() * 0.5
        });
    }
}

// Animasi bintang background
function animateStars() {
    ctx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);
    
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();
        
        // Efek berkedip
        star.opacity += star.speed * 0.01;
        if (star.opacity > 1 || star.opacity < 0) {
            star.speed *= -1;
        }
    });
    
    requestAnimationFrame(animateStars);
}

// Buat salju melayang di background
function createBackgroundSnow() {
    backgroundSnow.innerHTML = '';
    const snowflakes = ['❄️', '❅', '❆', '🌨️'];
    
    for (let i = 0; i < 30; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'bg-snowflake';
        snowflake.textContent = snowflakes[Math.floor(Math.random() * snowflakes.length)];
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.animationDuration = (Math.random() * 15 + 10) + 's';
        snowflake.style.animationDelay = Math.random() * 5 + 's';
        snowflake.style.fontSize = (Math.random() * 15 + 15) + 'px';
        backgroundSnow.appendChild(snowflake);
    }
}

// Buat glitter pada amplop
function createGlitter() {
    glitter.innerHTML = '';
    for (let i = 0; i < 60; i++) {
        const particle = document.createElement('div');
        particle.className = 'glitter-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 2 + 's';
        glitter.appendChild(particle);
    }
}

// Buat bintang jatuh pada amplop
function createEnvelopeFallingStars() {
    const container = document.getElementById('envelopeFallingStars');
    const stars = ['⭐', '✨', '💫', '🌟'];
    
    for (let i = 0; i < 8; i++) {
        const star = document.createElement('div');
        star.className = 'envelope-falling-star';
        star.textContent = stars[Math.floor(Math.random() * stars.length)];
        star.style.left = Math.random() * 100 + '%';
        star.style.animationDuration = (Math.random() * 4 + 3) + 's';
        star.style.animationDelay = (i * 0.8) + 's';
        container.appendChild(star);
    }
    
    // Terus tambahkan bintang jatuh
    setInterval(() => {
        const star = document.createElement('div');
        star.className = 'envelope-falling-star';
        star.textContent = stars[Math.floor(Math.random() * stars.length)];
        star.style.left = Math.random() * 100 + '%';
        star.style.animationDuration = (Math.random() * 4 + 3) + 's';
        container.appendChild(star);
        
        setTimeout(() => {
            star.remove();
        }, 5000);
    }, 1200);
}

// Buat lampu kelap-kelip pada amplop
function createEnvelopeTwinklingLights() {
    const container = document.getElementById('envelopeTwinklingLights');
    const lights = ['💡', '🔦', '✨', '💫'];
    
    const positions = [
        { top: '15%', left: '10%' },
        { top: '25%', right: '12%' },
        { top: '55%', left: '8%' },
        { top: '65%', right: '8%' },
        { top: '35%', left: '50%' },
        { top: '75%', left: '50%' }
    ];
    
    positions.forEach((pos, index) => {
        const light = document.createElement('div');
        light.className = 'twinkling-light';
        light.textContent = lights[index % lights.length];
        Object.assign(light.style, pos);
        light.style.animationDelay = (index * 0.3) + 's';
        container.appendChild(light);
    });
}

// Buat efek sparkle burst saat amplop diklik
function createSparkles() {
    const container = document.getElementById('envelopeSparkle');
    const sparkles = ['✨', '💫', '🌟', '⭐'];
    
    for (let i = 0; i < 12; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle-particle';
        sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
        sparkle.style.left = '50%';
        sparkle.style.top = '50%';
        
        const angle = (i / 12) * Math.PI * 2;
        const distance = 150;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        sparkle.style.setProperty('--tx', tx + 'px');
        sparkle.style.setProperty('--ty', ty + 'px');
        sparkle.style.animationDelay = (i * 0.1) + 's';
        
        container.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 2800);
    }
}

// Event klik amplop - Optimize untuk mobile
envelope.addEventListener('click', function(e) {
    if (isMobile) {
        e.preventDefault();
    }
    envelope.classList.add('opened');
    createSparkles(); // Tambahkan efek sparkle saat dibuka
    setTimeout(() => {
        inputSection.classList.add('active');
    }, 800);
});

// Touch optimization untuk mobile
if (isMobile || isSmallScreen) {
    document.addEventListener('touchmove', function(e) {
        // Allow scroll on letter content
        if (!e.target.closest('.letter-content')) {
            // e.preventDefault(); // Uncomment jika ingin disable scroll di background
        }
    }, false);
}

// Event submit nama
submitBtn.addEventListener('click', function() {
    const name = nameInput.value.trim();
    
    if (name === '') {
        alert('Silakan masukkan nama terlebih dahulu!');
        return;
    }
    
    // Sembunyikan input section
    inputSection.classList.remove('active');
    
    // Putar musik
    bgMusic.play().catch(err => console.log('Audio autoplay prevented'));
    
    // Tampilkan surat setelah delay
    setTimeout(() => {
        showLetter(name);
    }, 500);
});

// Fungsi untuk menampilkan surat
function showLetter(name) {
    letter.classList.add('show');
    
    // Buat nama dalam bentuk rasi bintang
    createConstellationName(name);
    
    // Buat efek salju
    createSnowflakes();
    
    // Buat efek bintang jatuh
    createFallingStars();
    
    // Tulis pesan dengan efek mengetik
    setTimeout(() => {
        typeMessage(name);
    }, 2500);
}

// Buat nama dengan efek rasi bintang
function createConstellationName(name) {
    constellationName.innerHTML = '';
    const letters = name.toUpperCase().split('');
    
    letters.forEach((letter, index) => {
        const span = document.createElement('span');
        span.className = 'constellation-letter';
        span.textContent = letter;
        span.style.animationDelay = (index * 0.2) + 's';
        constellationName.appendChild(span);
    });
}

// Efek mengetik untuk pesan
function typeMessage(name) {
    const messages = [
        `Selamat Natal, ${name}. Aku tahu tahun ini tidak mudah bagimu; tumpukan tugas, ujian yang melelahkan, dan malam-malam tanpa tidur. Di hari yang suci ini, istirahatlah sejenak. Kamu sudah berjuang sangat hebat di kampus. Semoga damai Natal memulihkan energimu untuk menjadi sarjana yang luar biasa.`,
        
        `Untuk ${name}, pejuang tangguh di balik buku-buku tebal. Semoga keajaiban Natal mencairkan segala lelahmu dan menggantinya dengan semangat baru untuk kuliahmu. Kamu lebih dekat ke impianmu daripada yang kamu bayangkan. Semangat terus!`,
        
        `${name}, di balik setiap air mata dan setiap malam begadang, ada kekuatan luar biasa yang tumbuh dalam dirimu. Natal ini, biarkan dirimu merasakan kedamaian. Perjalanan kuliahmu memang berat, tapi kamu tidak sendirian. Masa depan cemerlang sedang menunggumu.`,
        
        `Kepada ${name} yang luar biasa, aku melihat perjuanganmu. Setiap halaman yang kamu baca, setiap ujian yang kamu hadapi, membawa kamu selangkah lebih dekat pada mimpi. Di Natal ini, semoga kamu menemukan kekuatan baru untuk terus melangkah. Percayalah, kamu pasti bisa!`
    ];
    
    // Pilih pesan secara acak
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    let index = 0;
    messageText.classList.add('typing');
    
    function type() {
        if (index < randomMessage.length) {
            messageText.textContent += randomMessage.charAt(index);
            index++;
            setTimeout(type, 35); // Kecepatan mengetik
        } else {
            messageText.classList.remove('typing');
        }
    }
    
    type();
}

// Buat dekorasi bintang di sekitar nama
function createStarDecoration() {
    const starDecoration = document.getElementById('starDecoration');
    const starPositions = [
        { left: '5%', top: '5%' },
        { left: '15%', top: '2%' },
        { left: '25%', top: '3%' },
        { left: '38%', top: '1%' },
        { left: '50%', top: '0%' },
        { left: '62%', top: '1%' },
        { left: '75%', top: '3%' },
        { left: '85%', top: '2%' },
        { left: '95%', top: '5%' },
        { left: '8%', top: '18%' },
        { left: '92%', top: '18%' },
        { left: '12%', top: '28%' },
        { left: '88%', top: '28%' }
    ];
    
    starPositions.forEach((pos, index) => {
        const star = document.createElement('div');
        star.className = 'star';
        star.textContent = index % 3 === 0 ? '⭐' : (index % 3 === 1 ? '✨' : '🌟');
        star.style.left = pos.left;
        star.style.top = pos.top;
        star.style.animationDelay = (index * 0.2) + 's';
        starDecoration.appendChild(star);
    });
}

// Buat efek bintang jatuh
function createFallingStars() {
    const container = document.getElementById('fallingStarsContainer');
    
    setInterval(() => {
        const star = document.createElement('div');
        star.className = 'falling-star';
        star.textContent = '💫';
        star.style.left = Math.random() * 100 + '%';
        star.style.animationDuration = (Math.random() * 3 + 2) + 's';
        container.appendChild(star);
        
        setTimeout(() => {
            star.remove();
        }, 5000);
    }, 1500);
}

// Buat efek salju jatuh yang lebih banyak
function createSnowflakes() {
    const snowContainer = document.getElementById('snowContainer');
    const snowflakes = ['❄️', '❅', '❆', '🌨️'];
    
    // Buat salju awal
    for (let i = 0; i < 25; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.textContent = snowflakes[Math.floor(Math.random() * snowflakes.length)];
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.animationDuration = (Math.random() * 6 + 4) + 's';
        snowflake.style.animationDelay = Math.random() * 5 + 's';
        snowflake.style.fontSize = (Math.random() * 12 + 16) + 'px';
        snowContainer.appendChild(snowflake);
    }
    
    // Terus tambahkan salju baru
    setInterval(() => {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.textContent = snowflakes[Math.floor(Math.random() * snowflakes.length)];
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.animationDuration = (Math.random() * 6 + 4) + 's';
        snowflake.style.fontSize = (Math.random() * 12 + 16) + 'px';
        snowContainer.appendChild(snowflake);
        
        setTimeout(() => {
            snowflake.remove();
        }, 10000);
    }, 800);
}

// Event listener untuk Enter key pada input
nameInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        submitBtn.click();
    }
});

// Resize canvas saat window di-resize
window.addEventListener('resize', function() {
    starsCanvas.width = window.innerWidth;
    starsCanvas.height = window.innerHeight;
    createStars();
});

// Inisialisasi
createStars();
animateStars();
createGlitter();
createStarDecoration();
createBackgroundSnow();
createEnvelopeFallingStars();
createEnvelopeTwinklingLights();