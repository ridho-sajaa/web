// ========== NAVIGASI ======
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobile-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  mobileMenu.classList.toggle("open");
});

// ============ WELCOME ======
const welcomeScreen = document.getElementById('welcome-screen');
const welcomeBtn = document.getElementById('welcome-btn');
const audio = document.getElementById('welcome-audio');

const EXPIRY = 1.5 * 60 * 60 * 1500; // 0 = selalu muncul
const STORAGE_KEY = 'welcome_shown';

function alreadySeen() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return false;
  const obj = JSON.parse(data);
  const now = Date.now();
  return now - obj.time < EXPIRY;
}

function markSeen() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ time: Date.now() }));
}

function playAndShowMain() {
  // mulai muter audio
  audio.play().catch(err => console.log('Audio gagal dimainkan:', err));

  // 🔥 Langsung inisialisasi AOS
  AOS.init({
    duration: 1300,
    once: true
  });

  // animasi fade keluar
  welcomeScreen.classList.add('hidden');

  // setelah animasi selesai, hapus dan refresh AOS
  setTimeout(() => {
    welcomeScreen.remove();
    AOS.refresh(); // 🔥 biar semua elemen discan ulang
  }, 80);

  markSeen();
}

// Kalau udah pernah dilihat, langsung skip
if (alreadySeen()) {
  welcomeScreen.remove();
  AOS.init({ duration: 1300, once: true });
} else {
  welcomeBtn.addEventListener('click', playAndShowMain);
}

// ============ CARD SOUND ============
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
  card.addEventListener('click', () => {
    const soundSrc = card.dataset.sound;
    if (!soundSrc) return;

    // Buat audio baru setiap kali diklik biar bisa overlap
    const sound = new Audio(soundSrc);
    sound.volume = 0.8; // volume bisa diatur 0–1
    sound.play().catch(err => console.log('Gagal play sound:', err));
  });
});