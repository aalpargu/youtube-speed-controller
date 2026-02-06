// YouTube Speed Controller
// Tuş atamaları: A=1x, S=1.25x, D=1.5x, Z=1.75x, X=2x

(function() {
    'use strict';

    // Tuş-hız eşleştirmesi
    const speedMap = {
        'a': 1.0,
        's': 1.25,
        'd': 1.5,
        'z': 1.75,
        'x': 2.0
    };

    // Hız değiştiğinde ekranda gösterilecek bildirim
    function showSpeedNotification(speed) {
        // Varolan bildirimi kaldır
        const existingNotification = document.getElementById('yt-speed-notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Yeni bildirim oluştur
        const notification = document.createElement('div');
        notification.id = 'yt-speed-notification';
        notification.textContent = speed + 'x';
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 20px 40px;
            border-radius: 10px;
            font-size: 48px;
            font-weight: bold;
            z-index: 999999;
            pointer-events: none;
            animation: fadeOut 1s ease-in-out forwards;
        `;

        // Animasyon için CSS ekle
        if (!document.getElementById('yt-speed-styles')) {
            const style = document.createElement('style');
            style.id = 'yt-speed-styles';
            style.textContent = `
                @keyframes fadeOut {
                    0% { opacity: 1; }
                    70% { opacity: 1; }
                    100% { opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);

        // 1 saniye sonra bildirimi kaldır
        setTimeout(() => {
            notification.remove();
        }, 1000);
    }

    // Video elementini bul
    function getVideo() {
        return document.querySelector('video');
    }

    // Klavye olayını dinle
    document.addEventListener('keydown', function(event) {
        // Input alanlarında çalışmasın (yorum yazarken vs.)
        const activeElement = document.activeElement;
        const isTyping = activeElement.tagName === 'INPUT' || 
                        activeElement.tagName === 'TEXTAREA' || 
                        activeElement.isContentEditable;
        
        if (isTyping) {
            return;
        }

        const key = event.key.toLowerCase();
        
        if (speedMap.hasOwnProperty(key)) {
            const video = getVideo();
            if (video) {
                const speed = speedMap[key];
                video.playbackRate = speed;
                showSpeedNotification(speed);
                
                // Varsayılan davranışı engelle
                event.preventDefault();
                event.stopPropagation();
            }
        }
    }, true);

    console.log('YouTube Speed Controller yüklendi! Tuşlar: A=1x, S=1.25x, D=1.5x, Z=1.75x, X=2x');
})();
