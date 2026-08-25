/* =========================================
   KONFIGURASI PERSONALISASI
   Silakan edit teks di bawah ini sesuai keinginan!
   ========================================= */
const config = {
    namaPenerima: "dira",
    namaPengirim: "Nama Kamu",
    
    // Teks Halaman Awal
    teksIntro: "Ada sesuatu yang ingin aku sampaikan...",
    teksSubIntro: "Tapi aku butuh sedikit keberanian untuk mengatakannya.",
    
    // Teks Halaman Utama (Confession)
    teksConfession: "Sejujurnya, ada sesuatu yang sudah lama ingin aku sampaikan. Aku nggak tahu harus mulai dari mana, tapi setiap kali ngobrol sama kamu, rasanya selalu ada sesuatu yang berbeda. Aku mulai menyadari kalau kamu bukan cuma seseorang yang aku suka untuk diajak ngobrol... Aku mulai menyukai kamu lebih dari itu. ❤️",
    teksTanya: "Maukah kamu menjadi seseorang yang spesial buat aku?",
    
    // Pesan Jika Diterima
    judulDiterima: "YES! ❤️",
    pesanDiterima: "Aku benar-benar senang mendengarnya.<br><br>Terima kasih sudah memberikan kesempatan untuk aku. Semoga setelah hari ini, kita bisa membuat banyak cerita indah bersama. ✨",
    
    // Pesan Jika Ditolak
    judulDitolak: "Tidak apa-apa kok 😭❤️",
    pesanDitolak: "Terima kasih sudah jujur ya. Aku tetap senang bisa kenal dan dekat sama kamu."
};

/* =========================================
   LOGIKA WEBSITE (TIDAK PERLU DIEDIT)
   ========================================= */

// Inisialisasi DOM Elements
document.addEventListener("DOMContentLoaded", () => {
    // Set teks dari config
    document.getElementById('intro-title').innerHTML = config.teksIntro;
    document.getElementById('intro-subtitle').innerHTML = config.teksSubIntro;
    document.getElementById('nama-penerima').innerHTML = config.namaPenerima;
    document.getElementById('question-text').innerHTML = config.teksTanya;

    // Elements
    const introScreen = document.getElementById('intro-screen');
    const confessionScreen = document.getElementById('confession-screen');
    const resultScreen = document.getElementById('result-screen');
    const startBtn = document.getElementById('start-btn');
    const questionContainer = document.getElementById('question-container');
    const typingTextElement = document.getElementById('typing-text');
    const bgMusic = document.getElementById('bg-music');
    const musicToggle = document.getElementById('music-toggle');
    
    // Buttons Yes/No
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const btnBack = document.getElementById('btn-back');

    let isMusicPlaying = false;

    // Fungsi Toggle Musik
    function toggleMusic() {
        if (isMusicPlaying) {
            bgMusic.pause();
            musicToggle.innerHTML = "🔇";
        } else {
            bgMusic.play().catch(e => console.log("Autoplay dicegah browser"));
            musicToggle.innerHTML = "🎵";
        }
        isMusicPlaying = !isMusicPlaying;
    }

    musicToggle.addEventListener('click', toggleMusic);

    // Fungsi Pindah Halaman
    function switchScreen(from, to) {
        from.classList.remove('active');
        setTimeout(() => {
            from.classList.add('hidden');
            to.classList.remove('hidden');
            setTimeout(() => {
                to.classList.add('active');
            }, 50);
        }, 800); // Sinkron dengan CSS transisi
    }

    // Efek Mengetik (Typing Animation)
    function typeWriter(text, element, speed, callback) {
        let i = 0;
        element.innerHTML = "";
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else if (callback) {
                setTimeout(callback, 500);
            }
        }
        type();
    }

    // Memulai Confession
    startBtn.addEventListener('click', () => {
        // Coba play musik otomatis ketika user klik
        if (!isMusicPlaying) toggleMusic();
        
        switchScreen(introScreen, confessionScreen);
        
        // Mulai efek ngetik setelah transisi selesai
        setTimeout(() => {
            typeWriter(config.teksConfession, typingTextElement, 50, () => {
                questionContainer.classList.remove('hidden');
            });
        }, 1000);
    });

    // Animasi Confetti / Hati Jatuh untuk jawaban YES
    function throwConfetti() {
        for (let i = 0; i < 50; i++) {
            setTimeout(createHeart, i * 50);
        }
    }

    // Menangani Jawaban IYA
    btnYes.addEventListener('click', () => {
        document.getElementById('result-title').innerHTML = config.judulDiterima;
        document.getElementById('result-message').innerHTML = config.pesanDiterima;
        btnBack.classList.add('hidden');
        switchScreen(confessionScreen, resultScreen);
        throwConfetti();
        document.body.style.background = "linear-gradient(135deg, #ff758c 0%, #ff7eb3 100%)";
    });

    // Menangani Jawaban TIDAK
    btnNo.addEventListener('click', () => {
        document.getElementById('result-title').innerHTML = config.judulDitolak;
        document.getElementById('result-message').innerHTML = config.pesanDitolak;
        btnBack.classList.remove('hidden');
        switchScreen(confessionScreen, resultScreen);
        document.body.style.background = "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)"; // Warna biru sedih/tenang
    });

    // Tombol Kembali (Hanya muncul jika jawab Tidak)
    btnBack.addEventListener('click', () => {
        switchScreen(resultScreen, confessionScreen);
        document.body.style.background = "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)";
    });

    // Animasi Hati Beterbangan di Background
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerHTML = "❤️";
        
        // Random posisi dan ukuran
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (Math.random() * 20 + 10) + "px";
        
        // Random durasi jatuh
        const duration = Math.random() * 3 + 4; // antara 4 - 7 detik
        heart.style.animationDuration = duration + "s";
        
        document.getElementById('hearts-bg-container').appendChild(heart);
        
        // Hapus elemen setelah animasi selesai agar tidak memberatkan browser
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }

    // Buat hati setiap detik
    setInterval(createHeart, 800);
});