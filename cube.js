// Dithered Rubik's cube. A tiny canvas renderer, no libraries: 27 cubies are
// projected and drawn in grayscale into a low-resolution buffer, then every
// pixel goes through an 8x8 Bayer threshold and comes out either as a dot in
// the page's text color or as transparent. The buffer is scaled up with
// nearest-neighbor, so the dots stay crisp. The cube turns slowly and makes a
// random layer move every couple of seconds.
(function cube() {
    const canvas = document.getElementById('cube');
    if (!canvas || !canvas.getContext) return;

    const DOT = 1; // CSS pixels per dither dot
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Ink color comes from the canvas's CSS color (white on the teal theme).
    const ink = getComputedStyle(canvas).color.match(/\d+/g).map(Number);

    const bayer = [
        0, 32, 8, 40, 2, 34, 10, 42,
        48, 16, 56, 24, 50, 18, 58, 26,
        12, 44, 4, 36, 14, 46, 6, 38,
        60, 28, 52, 20, 62, 30, 54, 22,
        3, 35, 11, 43, 1, 33, 9, 41,
        51, 19, 59, 27, 49, 17, 57, 25,
        15, 47, 7, 39, 13, 45, 5, 37,
        63, 31, 55, 23, 61, 29, 53, 21,
    ].map((v) => (v + 0.5) / 64);

    // Sticker tones: in one-bit, each face color becomes its own dot density.
    // +x, -x, +y, -y, +z, -z
    const tones = [0.78, 0.5, 1.0, 0.85, 0.66, 0.36];
    const normals = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];

    // ---- small vector / matrix helpers (3x3 row-major) ----
    const mul = (a, b) => {
        const r = new Array(9);
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
            r[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j];
        }
        return r;
    };
    const apply = (m, v) => [
        m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
        m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
        m[6] * v[0] + m[7] * v[1] + m[8] * v[2],
    ];
    const rotX = (a) => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, c, -s, 0, s, c]; };
    const rotY = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, s, 0, 1, 0, -s, 0, c]; };
    const rotZ = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, -s, 0, s, c, 0, 0, 0, 1]; };
    const rotAxis = [rotX, rotY, rotZ];
    const I = [1, 0, 0, 0, 1, 0, 0, 0, 1];

    // ---- cube state: each cubie has a position and an orientation ----
    const cubies = [];
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
        const stickers = [];
        normals.forEach((n, f) => {
            if ((n[0] && n[0] === x) || (n[1] && n[1] === y) || (n[2] && n[2] === z)) stickers.push(f);
        });
        cubies.push({ pos: [x, y, z], rot: I.slice(), stickers });
    }

    // A move: axis (0..2), layer (-1..1), direction (+1/-1).
    let move = null, moveStart = 0, nextMoveAt = 0, lastMove = null;
    const MOVE_TIME = 650, MOVE_GAP = 1500;

    function pickMove() {
        let m;
        do {
            m = { axis: Math.floor(Math.random() * 3), layer: Math.floor(Math.random() * 3) - 1, dir: Math.random() < 0.5 ? 1 : -1 };
        } while (lastMove && m.axis === lastMove.axis && m.layer === lastMove.layer);
        return m;
    }

    function finishMove(m) {
        const R = rotAxis[m.axis](m.dir * Math.PI / 2);
        cubies.forEach((c) => {
            if (Math.round(c.pos[m.axis]) !== m.layer) return;
            c.pos = apply(R, c.pos).map(Math.round);
            c.rot = mul(R, c.rot).map((v) => Math.round(v));
        });
        lastMove = m;
    }

    // ---- rendering ----
    const buf = document.createElement('canvas');
    const bctx = buf.getContext('2d', { willReadFrequently: true });
    const ctx = canvas.getContext('2d');
    let W = 0, H = 0, out = null;

    function resize() {
        const rect = canvas.getBoundingClientRect();
        W = Math.max(60, Math.round(rect.width / DOT));
        H = Math.max(40, Math.round(rect.height / DOT));
        buf.width = canvas.width = W;
        buf.height = canvas.height = H;
        out = ctx.createImageData(W, H);
    }

    // Unit cube corners for a face with outward normal n, centered at c,
    // half-size h, pushed out by off.
    function faceQuad(n, c, h, off) {
        const ax = n[0] ? [0, 1, 0] : [1, 0, 0];
        const bx = n[2] ? [0, 1, 0] : (n[0] ? [0, 0, 1] : [0, 0, 1]);
        const base = [c[0] + n[0] * (0.5 + off), c[1] + n[1] * (0.5 + off), c[2] + n[2] * (0.5 + off)];
        return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [
            base[0] + (ax[0] * u + bx[0] * v) * h,
            base[1] + (ax[1] * u + bx[1] * v) * h,
            base[2] + (ax[2] * u + bx[2] * v) * h,
        ]);
    }

    const light = (() => { const l = [-0.6, 0.7, 0.45]; const d = Math.hypot(...l); return l.map((v) => v / d); })();

    function draw(t) {
        const spin = reduceMotion ? 0.7 : t * 0.00025;
        const view = mul(rotX(0.5), rotY(spin + 0.6));

        let progress = 0;
        if (move) progress = Math.min(1, (t - moveStart) / MOVE_TIME);
        const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        const turning = move ? rotAxis[move.axis](move.dir * eased * Math.PI / 2) : I;

        const cx = W / 2, cy = H * 0.42;
        const scale = Math.min(W, H) * 0.16;
        const camera = 9;
        const project = (p) => {
            const k = camera / (camera - p[2]);
            return [cx + p[0] * scale * k, cy - p[1] * scale * k, p[2]];
        };

        const quads = [];
        let order = 0;
        cubies.forEach((c) => {
            const inMove = move && Math.round(c.pos[move.axis]) === move.layer;
            const world = inMove ? mul(turning, c.rot) : c.rot;
            const toView = mul(view, inMove ? turning : I);
            const center = apply(toView, c.pos);
            normals.forEach((n, f) => {
                const vn = apply(view, apply(world, n));
                if (vn[2] <= 0.001) return; // facing away
                const shade = 0.42 + 0.58 * Math.max(0, vn[0] * light[0] + vn[1] * light[1] + vn[2] * light[2]);
                const local = (h, off) => faceQuad(n, [0, 0, 0], h, off).map((p) => {
                    const r = apply(view, apply(world, p));
                    return [r[0] + center[0], r[1] + center[1], r[2] + center[2]];
                });
                const body = local(0.5, 0).map(project);
                const z = center[2] + order++ * 1e-6; // whole cubies back to front, faces in order
                quads.push({ pts: body, z, fill: 0.05, stroke: 0.55 * shade + 0.2 });
                if (c.stickers.includes(f)) {
                    const st = local(0.41, 0.004).map(project);
                    quads.push({ pts: st, z: z + 5e-7, fill: tones[f] * shade, stroke: null });
                }
            });
        });
        quads.sort((a, b) => a.z - b.z);

        bctx.fillStyle = '#000';
        bctx.fillRect(0, 0, W, H);

        // Halftone floor: a soft pool of light under the cube.
        const fy = cy + scale * 2.6;
        const g = bctx.createRadialGradient(cx, fy, 0, cx, fy, scale * 4.2);
        g.addColorStop(0, 'rgba(255,255,255,0.3)');
        g.addColorStop(0.5, 'rgba(255,255,255,0.09)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        bctx.save();
        bctx.translate(cx, fy);
        bctx.scale(1, 0.32);
        bctx.translate(-cx, -fy);
        bctx.fillStyle = g;
        bctx.fillRect(0, 0, W, H * 4);
        bctx.restore();

        // Shadow under the cube.
        bctx.save();
        bctx.translate(cx, fy);
        bctx.scale(1, 0.3);
        bctx.beginPath();
        bctx.arc(0, 0, scale * 2.1, 0, Math.PI * 2);
        bctx.fillStyle = 'rgba(0,0,0,0.85)';
        bctx.fill();
        bctx.restore();

        bctx.lineWidth = 1;
        bctx.lineJoin = 'round';
        quads.forEach((q) => {
            bctx.beginPath();
            bctx.moveTo(q.pts[0][0], q.pts[0][1]);
            for (let i = 1; i < 4; i++) bctx.lineTo(q.pts[i][0], q.pts[i][1]);
            bctx.closePath();
            const v = Math.round(q.fill * 255);
            bctx.fillStyle = `rgb(${v},${v},${v})`;
            bctx.fill();
            if (q.stroke) {
                const s = Math.round(q.stroke * 255);
                bctx.strokeStyle = `rgb(${s},${s},${s})`;
                bctx.stroke();
            }
        });

        // Dither: luminance against the Bayer matrix, ink or transparent.
        const src = bctx.getImageData(0, 0, W, H).data;
        const dst = out.data;
        for (let y = 0; y < H; y++) {
            const row = (y & 7) * 8;
            for (let x = 0; x < W; x++) {
                const i = (y * W + x) * 4;
                const lum = src[i] / 255;
                const on = lum > bayer[row + (x & 7)];
                dst[i] = ink[0];
                dst[i + 1] = ink[1];
                dst[i + 2] = ink[2];
                dst[i + 3] = on ? 255 : 0;
            }
        }
        // A few fixed "stars" in the background, like dust in the light.
        stars.forEach(([sx, sy]) => {
            const x = Math.floor(sx * W), y = Math.floor(sy * H);
            const i = (y * W + x) * 4;
            if (src[i] < 10) dst[i + 3] = 150;
        });
        ctx.putImageData(out, 0, 0);
    }

    const stars = Array.from({ length: 26 }, () => [Math.random(), Math.random()]);

    let visible = true, last = 0;
    function frame(t) {
        if (!canvas.isConnected) { // page was swapped out (music keeps playing between pages)
            window.removeEventListener('resize', resize);
            return;
        }
        requestAnimationFrame(frame);
        if (!visible || t - last < 33) return; // ~30 fps is plenty
        last = t;
        if (!move && t >= nextMoveAt) {
            move = pickMove();
            moveStart = t;
        }
        if (move && t - moveStart >= MOVE_TIME) {
            finishMove(move);
            move = null;
            nextMoveAt = t + MOVE_GAP;
        }
        draw(t);
    }

    resize();
    window.addEventListener('resize', resize);

    if (reduceMotion) {
        // Scramble once so it still looks like a used cube, then draw a still frame.
        for (let i = 0; i < 12; i++) finishMove(pickMove());
        draw(0);
        window.addEventListener('resize', () => draw(0));
        return;
    }

    if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }).observe(canvas);
    }
    nextMoveAt = 800;
    requestAnimationFrame(frame);
}());
