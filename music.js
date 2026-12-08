// Background music through a small YouTube player. The track is a YouTube
// video, so YouTube plays it (and handles the licensing); the site never hosts
// the audio. YouTube's rules don't allow a hidden player, so it shows as a
// small box in the corner while music is on and goes away when it's muted.
// Off by default. The choice and the playback position are remembered across
// pages; browsers only allow sound after a click or key press, so a saved
// "on" resumes on the first one.
(function music() {
    const VIDEO = 'zZRfaa7v7gg';
    const START = 0; // from the beginning
    const KEY = 'musicOn';
    const TIME_KEY = 'musicTimeV2'; // renamed so old saved positions (from the 20:14 start) are ignored

    const button = document.createElement('button');
    button.className = 'music-toggle';
    button.type = 'button';
    document.body.appendChild(button);

    const box = document.createElement('div');
    box.className = 'music-player';
    box.hidden = true;
    const mount = document.createElement('div');
    box.appendChild(mount);
    document.body.appendChild(box);

    let player = null, ready = false, wantPlay = false, saver = null, apiLoading = null;

    function savedTime() {
        try {
            const t = Number(localStorage.getItem(TIME_KEY));
            return Number.isFinite(t) && t > 0 ? t : START;
        } catch { return START; }
    }

    function loadApi() {
        if (window.YT && window.YT.Player) return Promise.resolve();
        if (apiLoading) return apiLoading;
        apiLoading = new Promise((resolve) => {
            const prev = window.onYouTubeIframeAPIReady;
            window.onYouTubeIframeAPIReady = () => { if (prev) prev(); resolve(); };
            const s = document.createElement('script');
            s.src = 'https://www.youtube.com/iframe_api';
            document.head.appendChild(s);
        });
        return apiLoading;
    }

    function play() {
        box.hidden = false;
        wantPlay = true;
        if (player && ready) {
            player.playVideo();
            return;
        }
        if (player) return;
        loadApi().then(() => {
            player = new YT.Player(mount, {
                width: 256,
                height: 200,
                videoId: VIDEO,
                playerVars: { start: Math.floor(savedTime()), autoplay: 1, playsinline: 1, rel: 0 },
                events: {
                    onReady: (e) => {
                        ready = true;
                        e.target.setVolume(35);
                        if (wantPlay) e.target.playVideo();
                    },
                },
            });
        });
        clearInterval(saver);
        saver = setInterval(() => {
            if (player && ready && player.getCurrentTime) {
                try { localStorage.setItem(TIME_KEY, String(player.getCurrentTime())); } catch {}
            }
        }, 3000);
    }

    function stop() {
        wantPlay = false;
        if (player && ready) {
            try { localStorage.setItem(TIME_KEY, String(player.getCurrentTime())); } catch {}
            player.pauseVideo();
        }
        box.hidden = true;
    }

    function render(on) {
        button.textContent = on ? '♪ music on' : '♪ music off';
        button.setAttribute('aria-pressed', String(on));
        button.classList.toggle('is-on', on);
    }

    let on = false;
    try { on = localStorage.getItem(KEY) === '1'; } catch {}
    render(on);

    button.addEventListener('click', () => {
        on = !on;
        try { localStorage.setItem(KEY, on ? '1' : '0'); } catch {}
        render(on);
        on ? play() : stop();
    });

    // Saved as on: start with the first interaction anywhere on the page.
    if (on) {
        const resume = (e) => {
            if (e.target === button) return;
            play();
            window.removeEventListener('pointerdown', resume);
            window.removeEventListener('keydown', resume);
        };
        window.addEventListener('pointerdown', resume);
        window.addEventListener('keydown', resume);
    }
}());
