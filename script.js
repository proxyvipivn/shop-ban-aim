// Chờ màn hình chào mừng xong rồi hiện thanh tải
setTimeout(() => {
    document.getElementById('welcomeScreen').classList.add('hidden');
    document.getElementById('loadingScreen').classList.remove('hidden');
    startLoading();
}, 5000);

// Chạy thanh tải từ 0% đến 100%
function startLoading() {
    let percent = 0;
    const loadPercent = document.getElementById('loadPercent');
    const loadProgress = document.getElementById('loadProgress');
    
    const interval = setInterval(() => {
        percent++;
        loadPercent.textContent = percent + '%';
        loadProgress.style.width = percent + '%';
        
        if(percent >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                document.getElementById('loadingScreen').classList.add('hidden');
                document.getElementById('mainShop').classList.remove('hidden');
                playMusic(); // Bật nhạc khi vào shop
            }, 800);
        }
    }, 40);
}

// Phát nhạc nền
function playMusic() {
    const music = document.getElementById('bgMusic');
    music.volume = 0.3; // Âm lượng vừa nghe không to quá
    music.play().catch(err => {
        // Nếu trình duyệt chặn tự động phát, bật khi người dùng chạm màn hình
        document.addEventListener('touchstart', () => {
            music.play();
        }, {once: true});
    });
}

// Chuyển đổi nội dung khi nhấn nút menu
function showMenu(id) {
    // Ẩn tất cả nội dung
    document.querySelectorAll('.content-section').forEach(sec => {
        sec.classList.add('hidden');
    });
    // Hiện nội dung được chọn
    document.getElementById(id).classList.remove('hidden');
}