<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Untuk Kamu ❤️</title>
    <link href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Poppins:wght@300;400;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="hearts-bg-container"></div>

    <button id="music-toggle" class="music-btn">🔇</button>
    
    <!-- PERHATIKAN: src="andika_rizki.mp3" (sudah saya sesuaikan) -->
    <audio id="bg-music" loop>
        <source src="Semua Lagu Cinta untukmu Saja - Calvilas  Lirik Lagu.mp3" type="audio/mpeg">
    </audio>

    <section id="intro-screen" class="screen active glass-card">
        <h1 id="intro-title" class="romantic-text"></h1>
        <p id="intro-subtitle"></p>
        <button id="start-btn" class="btn-primary">Buka Pesannya ❤️</button>
    </section>

    <section id="confession-screen" class="screen hidden glass-card">
        <div class="content-wrapper">
            <h2 class="romantic-text">Halo, <span id="nama-penerima"></span> ✨</h2>
            <p id="typing-text" class="typing-area"></p>
            <div id="question-container" class="hidden fade-in">
                <h3 id="question-text" class="romantic-text large-text"></h3>
                <div class="button-group">
                    <button id="btn-yes" class="btn-primary heartbeat">❤️ IYA, AKU MAU</button>
                    <button id="btn-no" class="btn-secondary">🥺 MAAF, TIDAK</button>
                </div>
            </div>
        </div>
    </section>

    <section id="result-screen" class="screen hidden glass-card fade-in">
        <h1 id="result-title" class="romantic-text large-text"></h1>
        <p id="result-message"></p>
        <button id="btn-back" class="btn-secondary hidden">Kembali</button>
    </section>

    <script src="script.js"></script>
</body>
</html>
