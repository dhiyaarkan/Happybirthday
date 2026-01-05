const messages = [
    "Selamat ulang tahun, Sayangku cintaku. Semoga hari ini seindah senyumanmu ❤️",
    "Aku bersyukur setiap hari karena Tuhan mengizinkan buat bersamamu. Happy birthday sayang! 🎂",
    "Doa terbaik selalu kupanjatkan untukmu, ada doa untuk kebahagiaanmu. Selamat ulang tahun, manisku 💕",
    "Ditengah dunia yang kerasa senyummu membuat dunia terasa lebih lembut. Selamat ulang tahun, cinta 💖",
    "Semoga semua mimpi-mimpimu bisa terwujud satu persatu. Aku selalu di sampingmu dan always support you.",
    "Kamu adalah alasan hatiku selalu pulang. Happy birthday, my everything ✨",
    "Terima kasih sudah membuat hidupku lebih berwarna. Happy birthday sayang ❤️",
    "Semesta merayakanmu hari ini, dan aku yang paling bahagia." 
];

function showRandomMessage() {
    const messageBox = document.getElementById("message");
    const randomIndex = Math.floor(Math.random() * messages.length);
    messageBox.textContent = messages[randomIndex];
}
