// ==========================================
// PENGATURAN DATABASE & SISTEM UTAMA
// ==========================================

// Biarkan SCRIPT_URL menunjuk ke domain Anda sendiri
// Cloudflare _worker.js yang akan menangani sisanya
const SCRIPT_URL = window.location.origin + "/";
window.SCRIPT_URL = SCRIPT_URL; 

const SHEET_ID = "1Gu4DLC5o4qX4m5z-UCvrl6weQesaegewm-3dDmd15Ng";
window.SHEET_ID = SHEET_ID;

// ==========================================
// 🎯 RADAR AFFILIATE GLOBAL
// ==========================================
(function() {
    const urlParams = new URLSearchParams(window.location.search);
    const refCode = urlParams.get('ref');
    if (refCode) {
        localStorage.setItem('melimpah_affiliate', refCode.trim());
    }
})();