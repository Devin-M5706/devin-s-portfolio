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

    // While music is on, moving between pages of this site swaps the page in
    // place instead of reloading it, so the player (and the song) keep going.
    // With music off, links behave normally.
    let shownPath = location.pathname;
    const loaded = new Set([...document.scripts].map((s) => s.src).filter(Boolean));

    function internalLink(e) {
        if (!on || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
        const a = e.target.closest && e.target.closest('a[href]');
        if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return null;
        const url = new URL(a.href, location.href);
        if (url.origin !== location.origin) return null;
        if (!/(\.html?|\/[^.]*)$/.test(url.pathname)) return null; // pages only, not images or files
        if (url.pathname === location.pathname && url.search === location.search) return null; // same-page anchors
        return url;
    }

    async function swapTo(url, push) {
        const asked = url;
        let html;
        try {
            const res = await fetch(url.href, { credentials: 'same-origin' });
            if (!res.ok || !(res.headers.get('content-type') || '').includes('text/html')) throw new Error();
            html = await res.text();
            url = new URL(res.url || url.href); // follows clean-URL redirects (writing.html -> /writing)
            if (url.hash === '' && asked.hash) url.hash = asked.hash;
        } catch {
            location.href = url.href;
            return;
        }
        const doc = new DOMParser().parseFromString(html, 'text/html');
        if (push) history.pushState({ swapped: true }, '', url.href);
        shownPath = url.pathname;
        document.title = doc.title;
        const desc = doc.querySelector('meta[name="description"]');
        const here = document.querySelector('meta[name="description"]');
        if (desc && here) here.setAttribute('content', desc.getAttribute('content'));

        // Replace everything in <body> except the music button and player.
        [...document.body.children].forEach((el) => {
            if (el !== button && el !== box) el.remove();
        });
        const scripts = [];
        [...doc.body.children].forEach((el) => {
            if (el.tagName === 'SCRIPT') { scripts.push(el); return; }
            document.body.insertBefore(document.importNode(el, true), button);
        });
        // Run the new page's scripts, except ones already loaded (like this one).
        for (const old of scripts) {
            const src = old.src ? new URL(old.getAttribute('src'), url.href).href : '';
            if (src && loaded.has(src) && !/\/(highfive|cube)\.js$/.test(src)) continue;
            if (/music\.js$/.test(src)) continue;
            await new Promise((resolve) => {
                const s = document.createElement('script');
                if (src) { s.src = src; s.onload = s.onerror = resolve; }
                else { s.textContent = old.textContent; }
                document.body.appendChild(s);
                if (!src) resolve();
            });
            if (src) loaded.add(src);
        }
        if (url.hash) {
            const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
            if (target) { target.scrollIntoView({ behavior: 'instant' }); return; }
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
    }

    document.addEventListener('click', (e) => {
        const url = internalLink(e);
        if (!url) return;
        e.preventDefault();
        swapTo(url, true);
    });

    window.addEventListener('popstate', () => {
        if (location.pathname === shownPath) return; // just a #anchor on the same page
        if (on) swapTo(new URL(location.href), false);
        else location.reload();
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
