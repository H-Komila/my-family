  // 🎡 Carousel boshqaruvi
        const container = document.querySelector('.container');
        const pauseBtn = document.getElementById('pauseBtn');
        const resumeBtn = document.getElementById('resumeBtn');
        const reverseBtn = document.getElementById('reverseBtn');
        const audioBtn = document.getElementById('audioBtn');
        const music = document.getElementById('bgMusic');

        let reversed = false;
        let playing = false;

        pauseBtn.addEventListener('click', () => {
            container.style.animationPlayState = 'paused';
        });

        resumeBtn.addEventListener('click', () => {
            container.style.animationPlayState = 'running';
        });

        reverseBtn.addEventListener('click', () => {
            reversed = !reversed;
            container.style.animation = `gallery 20s linear infinite ${reversed ? 'reverse' : ''}`;
        });

        // 🎶 Audio boshqaruvi
        audioBtn.addEventListener('click', () => {
            if (!playing) {
                music.play();
                audioBtn.textContent = '⏸ Stop Music';
                playing = true;
            } else {
                music.pause();
                audioBtn.textContent = '🎵 Music';
                playing = false;
            }
        });