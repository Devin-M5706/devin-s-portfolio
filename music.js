// Chill ambient piano, generated live with the Web Audio API. It is original:
// sparse notes over slow seventh chords with a soft reverb, in the spirit of
// calm game soundtracks, with no recorded audio and nothing to license.
// Off by default. The choice is remembered across pages; browsers only allow
// sound after a click or key press, so a saved "on" resumes on the first one.
(function music() {
    const KEY = 'musicOn';
    const button = document.createElement('button');
    button.className = 'music-toggle';
    button.type = 'button';
    document.body.appendChild(button);

    let ctx = null, master = null, wet = null, timer = null, playing = false;

    // D major-ish: Dmaj7, Bm7, Gmaj7, A6 (MIDI note numbers)
    const chords = [
        [50, 57, 61, 66, 69, 73],
        [47, 54, 57, 62, 66, 69],
        [43, 50, 54, 59, 62, 66],
        [45, 52, 57, 61, 64, 66],
    ];
    const freq = (m) => 440 * Math.pow(2, (m - 69) / 12);

    function setup() {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain();
        master.gain.value = 0;
        const tone = ctx.createBiquadFilter();
        tone.type = 'lowpass';
        tone.frequency.value = 2200;
        master.connect(tone).connect(ctx.destination);

        // Simple generated reverb: decaying noise as the impulse response.
        const len = ctx.sampleRate * 3.5;
        const ir = ctx.createBuffer(2, len, ctx.sampleRate);
        for (let c = 0; c < 2; c++) {
            const d = ir.getChannelData(c);
            for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
        }
        const verb = ctx.createConvolver();
        verb.buffer = ir;
        wet = ctx.createGain();
        wet.gain.value = 0.55;
        wet.connect(verb).connect(master);
    }

    // A soft, piano-ish note: two detuned partials, quick attack, long decay.
    function note(m, when, vel, len) {
        const f = freq(m);
        const env = ctx.createGain();
        env.gain.setValueAtTime(0, when);
        env.gain.linearRampToValueAtTime(vel, when + 0.015);
        env.gain.exponentialRampToValueAtTime(0.0001, when + len);
        [[1, 'triangle', 1], [2, 'sine', 0.25], [1.002, 'sine', 0.4]].forEach(([mult, type, amp]) => {
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.type = type;
            o.frequency.value = f * mult;
            g.gain.value = amp;
            o.connect(g).connect(env);
            o.start(when);
            o.stop(when + len + 0.1);
        });
        env.connect(master);
        env.connect(wet);
    }

    let chordIndex = 0, nextChordAt = 0, nextNoteAt = 0;
    function schedule() {
        const now = ctx.currentTime;
        while (nextNoteAt < now + 1.5) {
            if (nextNoteAt >= nextChordAt) {
                const chord = chords[chordIndex];
                note(chord[0] - 12, nextChordAt, 0.12, 7);
                note(chord[1], nextChordAt + 0.05, 0.06, 6);
                chordIndex = (chordIndex + 1) % chords.length;
                nextChordAt += 9.6;
            }
            const chord = chords[(chordIndex + chords.length - 1) % chords.length];
            const pick = chord[2 + Math.floor(Math.random() * (chord.length - 2))] + (Math.random() < 0.3 ? 12 : 0);
            note(pick, nextNoteAt, 0.05 + Math.random() * 0.05, 3.5 + Math.random() * 2);
            nextNoteAt += [0.8, 1.2, 1.6, 2.4, 3.2][Math.floor(Math.random() * 5)];
        }
    }

    function start() {
        if (!ctx) setup();
        ctx.resume();
        const now = ctx.currentTime;
        if (!playing) {
            nextChordAt = now + 0.2;
            nextNoteAt = now + 1.4;
        }
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(master.gain.value, now);
        master.gain.linearRampToValueAtTime(0.35, now + 2);
        clearInterval(timer);
        timer = setInterval(schedule, 400);
        schedule();
        playing = true;
    }

    function stop() {
        if (!ctx) return;
        const now = ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(master.gain.value, now);
        master.gain.linearRampToValueAtTime(0, now + 0.6);
        clearInterval(timer);
        playing = false;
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
        on ? start() : stop();
    });

    // Saved as on: start with the first interaction anywhere on the page.
    if (on) {
        const resume = (e) => {
            if (e.target === button) return;
            start();
            window.removeEventListener('pointerdown', resume);
            window.removeEventListener('keydown', resume);
        };
        window.addEventListener('pointerdown', resume);
        window.addEventListener('keydown', resume);
    }
}());
