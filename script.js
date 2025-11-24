// Awal fungsi untuk Menu Mobile & Animasi Teks

document.addEventListener('DOMContentLoaded', () => {

    // 1. Menu Navigasi Mobile
    let menu = document.querySelector('#menu-btn');
    let navbar = document.querySelector('.navbar');

    menu.onclick = () => {
        menu.classList.toggle('fa-times');
        navbar.classList.toggle('active');
    }

    window.onscroll = () => {
        // Menonaktifkan menu/navbar saat scroll
        menu.classList.remove('fa-times');
        navbar.classList.remove('active');
    }

    // 2. Animasi Perubahan Warna Teks di Beranda (Color Cycle)
    const colorCycleElement = document.querySelector('.color-cycle');
    if (colorCycleElement) {
        const colors = [
            '#FF6B6B', // primary-color
            '#4ECDC4', // secondary-color
            '#FFC94A', // accent-color
            '#9B59B6'  // Ungu Tambahan
        ];
        let colorIndex = 0;

        function cycleColor() {
            colorCycleElement.style.color = colors[colorIndex];
            // Animasi transisi CSS sudah ditambahkan di style.css (transition: all .2s linear)
            colorIndex = (colorIndex + 1) % colors.length;
        }

        // Jalankan perubahan warna setiap 1500ms (1.5 detik)
        setInterval(cycleColor, 1500);
    }
});