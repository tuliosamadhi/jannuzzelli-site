// NARRATIVA · comportamento das seções novas e do fundo.
// 1) revelação ao rolar (uma vez); 2) "marque o que acontece aí"; 3) fundo de neurônios pintado por região.
// Sem JS tudo aparece estático. Com movimento reduzido o fundo é um quadro parado.
(function () {
    'use strict';
    var doc = document, root = doc.documentElement;
    var mq = function (q) { return !!(window.matchMedia && window.matchMedia(q).matches); };
    var reduce = mq('(prefers-reduced-motion: reduce)');
    var fine = mq('(pointer: fine)');

    /* ---------- 1. Revelação ao rolar ---------- */
    if (!reduce && 'IntersectionObserver' in window) {
        var els = doc.querySelectorAll('.nv-rv');
        if (els.length) {
            root.classList.add('nv-js');
            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (e) {
                    if (e.isIntersecting) { e.target.classList.add('nv-in'); io.unobserve(e.target); }
                });
            }, { threshold: 0.18 });
            els.forEach(function (el) { io.observe(el); });
        }
    }

    /* ---------- 2. Marcar as dores ---------- */
    var scenes = [].slice.call(doc.querySelectorAll('.nv-scene'));
    var verdict = doc.querySelector('.nv-verdict');
    function refresh() {
        if (!verdict) return;
        var n = scenes.filter(function (s) { return s.classList.contains('on'); }).length;
        verdict.querySelector('.nv-verdict-t').textContent = n
            ? verdict.getAttribute('data-some').replace('{n}', n)
            : verdict.getAttribute('data-zero');
        verdict.classList.toggle('has', n > 0);
    }
    function guardaDores() {
        window.__jnzDores = scenes.filter(function (s) { return s.classList.contains('on'); }).map(function (s) { var h = s.querySelector('h3'); return h ? h.textContent.trim() : ''; }).filter(Boolean).join(' | ');
    }
    scenes.forEach(function (s) {
        var b = s.querySelector('.nv-rec');
        if (!b) return;
        b.addEventListener('click', function () {
            var on = !s.classList.contains('on');
            s.classList.toggle('on', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
            b.querySelector('.nv-rec-t').textContent = b.getAttribute(on ? 'data-on' : 'data-off');
            if (on) {
                var r = b.getBoundingClientRect();
                doc.dispatchEvent(new CustomEvent('nv:pulse', { detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 } }));
            }
            refresh();
            guardaDores();
        });
    });

    /* ---------- 3. Fundo: rede de neurônios, pintada por região ---------- */
    var cv = doc.createElement('canvas');
    var ctx = cv.getContext && cv.getContext('2d');
    if (!ctx) return;
    cv.id = 'nv-fundo';
    cv.setAttribute('aria-hidden', 'true');
    doc.body.insertBefore(cv, doc.body.firstChild);
    root.classList.add('nv-fx');

    // Cada elemento com data-nv-tone pinta a sua faixa da tela com o perfil abaixo; o resto usa "base".
    // Duas tabelas, uma por tema (html[data-theme]). "hot" é a cor da brasa (dor marcada).
    var NOITE = { bg: [2, 3, 4], node: [120, 190, 215], line: [0, 196, 255], pulse: [0, 196, 255], spark: [230, 208, 136], hot: [255, 122, 70], la: 0.17, na: 0.6 };
    var OURO = { bg: [2, 3, 4], node: [190, 170, 110], line: [230, 208, 136], pulse: [230, 208, 136], spark: [255, 236, 170], hot: [255, 122, 70], la: 0.16, na: 0.6 };
    var TONES = {
        light: {
            noite: NOITE,
            base: { bg: [241, 238, 233], node: [70, 78, 86], line: [96, 104, 112], pulse: [0, 110, 150], spark: [0, 194, 255], hot: [200, 60, 15], la: 0.2, na: 0.5 },
            dor:   { bg: [240, 236, 231], node: [70, 78, 86], line: [96, 104, 112], pulse: [208, 66, 18], spark: [236, 130, 50], hot: [200, 60, 15], la: 0.22, na: 0.55 },
            mapa:  { bg: [238, 239, 236], node: [60, 70, 78], line: [86, 96, 104], pulse: [176, 126, 8], spark: [232, 184, 64], hot: [200, 60, 15], la: 0.2, na: 0.55 },
            ctx:   { bg: [231, 238, 242], node: [40, 70, 90], line: [64, 94, 114], pulse: [8, 130, 182], spark: [0, 194, 255], hot: [200, 60, 15], la: 0.2, na: 0.55 },
            ace:   { bg: [239, 238, 231], node: [84, 74, 50], line: [116, 104, 72], pulse: [160, 118, 16], spark: [230, 208, 136], hot: [200, 60, 15], la: 0.22, na: 0.55 },
            ouro: OURO
        },
        dark: {
            noite: NOITE,
            base: NOITE,
            dor:  { bg: [6, 3, 3], node: [200, 130, 105], line: [255, 122, 70], pulse: [255, 122, 70], spark: [255, 176, 110], hot: [255, 122, 70], la: 0.15, na: 0.55 },
            mapa: OURO,
            ctx:  { bg: [2, 3, 4], node: [120, 190, 215], line: [0, 196, 255], pulse: [0, 196, 255], spark: [190, 238, 255], hot: [255, 122, 70], la: 0.17, na: 0.6 },
            ace:  { bg: [3, 3, 2], node: [190, 170, 110], line: [230, 208, 136], pulse: [230, 208, 136], spark: [255, 236, 170], hot: [255, 122, 70], la: 0.16, na: 0.6 },
            ouro: OURO
        }
    };
    function themeName() { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }
    function tone(name) { var t = TONES[themeName()]; return t[name] || t.base; }
    function rgba(c, a) { return 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + a.toFixed(3) + ')'; }
    function isDark(T) { return (T.bg[0] * 0.3 + T.bg[1] * 0.59 + T.bg[2] * 0.11) < 90; }

    var secs = [].slice.call(doc.querySelectorAll('[data-nv-tone]'));
    // Faixas visíveis, de cima para baixo: cada seção marcada pinta a sua; as lacunas usam "base".
    function regions() {
        var list = [], out = [], i, r, y = 0, base = tone('base');
        for (i = 0; i < secs.length; i++) {
            r = secs[i].getBoundingClientRect();
            if (r.bottom <= 0 || r.top >= H) continue;
            list.push({ y0: Math.max(0, r.top), y1: Math.min(H, r.bottom), t: tone(secs[i].getAttribute('data-nv-tone')) });
        }
        list.sort(function (a, b) { return a.y0 - b.y0; });
        for (i = 0; i < list.length; i++) {
            var s = list[i], y0 = Math.max(s.y0, y);
            if (s.y0 > y + 0.5) out.push({ y0: y, y1: s.y0, t: base });
            if (s.y1 > y0) { out.push({ y0: y0, y1: s.y1, t: s.t }); y = s.y1; }
        }
        if (y < H) out.push({ y0: y, y1: H, t: base });
        return out;
    }

    // Simulação
    var W, H, dpr, N, D, nodes = [], px = [], py = [], adj = [], pulses = [], rings = [], sparks = [], waves = [];
    var scrollY = window.pageYOffset || 0, vel = 0, spawnT = 0, running = false, last = 0, slow = 0, shrunk = false;

    function size() {
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        W = window.innerWidth; H = window.innerHeight;
        cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var area = W * H;
        N = Math.round(Math.max(26, Math.min(88, area / 17000)));
        if (shrunk) N = Math.round(N * 0.65);
        D = Math.max(110, Math.min(190, Math.sqrt(area / N) * 1.25));
        nodes = [];
        for (var i = 0; i < N; i++) {
            nodes.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 13, vy: (Math.random() - 0.5) * 13, z: 0.45 + Math.random() * 0.55, glow: 0 });
            adj[i] = [];
        }
        pulses.length = 0; rings.length = 0; sparks.length = 0; waves.length = 0;
    }
    function mod(a, m) { return ((a % m) + m) % m; }
    // Depois da primeira tela o fundo fica calmo: a rede continua la, e so se mexe (e solta pulsos) durante a rolagem.
    function calma() { return scrollY > H * 0.85; }

    function layout(dt, mv) {
        var i, j, n;
        if (mv == null) mv = 1;
        for (i = 0; i < N; i++) {
            n = nodes[i];
            n.x = mod(n.x + n.vx * dt * mv, W); n.y = mod(n.y + n.vy * dt * mv, H);
            n.glow = Math.max(0, n.glow - dt * 1.3);
            px[i] = n.x; py[i] = mod(n.y - scrollY * 0.05 * n.z, H);
            adj[i].length = 0;
        }
        var d2 = D * D;
        for (i = 0; i < N; i++) for (j = i + 1; j < N; j++) {
            var dx = px[i] - px[j], dy = py[i] - py[j];
            if (dx * dx + dy * dy < d2) { adj[i].push(j); adj[j].push(i); }
        }
    }
    // hot = pulso em brasa (dor marcada); a cor sai do perfil da região onde ele é desenhado.
    function spawn(a, hot, hops) {
        if (pulses.length >= 12 || !adj[a] || !adj[a].length) return;
        var b = adj[a][(Math.random() * adj[a].length) | 0];
        pulses.push({ a: a, b: b, t: 0, hops: hops == null ? 1 + ((Math.random() * 3) | 0) : hops, speed: 110 + Math.random() * 70, hot: !!hot });
    }
    function burst(i, hot) {
        nodes[i].glow = 1;
        rings.push({ x: px[i], y: py[i], age: 0, hot: !!hot });
        for (var k = 0; k < 5; k++) {
            var ang = Math.random() * 6.283, sp = 40 + Math.random() * 60;
            sparks.push({ x: px[i], y: py[i], vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, age: 0, hot: !!hot });
        }
    }
    function nearest(x, y, maxd) {
        var best = -1, bd = maxd * maxd;
        for (var i = 0; i < N; i++) { var dx = px[i] - x, dy = py[i] - y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = i; } }
        return best;
    }

    function step(dt) {
        var act = calma() ? Math.min(1, Math.abs(vel) / 250) : 1;
        layout(dt, act);
        spawnT -= dt * (1 + Math.min(Math.abs(vel) / 900, 2.2));
        if (spawnT <= 0) { if (act > 0.25) spawn((Math.random() * N) | 0); spawnT = (W < 700 ? 1.0 : 0.62) * (0.6 + Math.random() * 0.8); }
        var i, p;
        for (i = pulses.length - 1; i >= 0; i--) {
            p = pulses[i];
            var dx = px[p.b] - px[p.a], dy = py[p.b] - py[p.a], len = Math.sqrt(dx * dx + dy * dy) || 1;
            if (len > D * 1.35) { pulses.splice(i, 1); continue; }
            p.t += p.speed * dt / len;
            if (p.t >= 1) {
                burst(p.b, p.hot);
                var cand = adj[p.b].filter(function (c) { return c !== p.a; });
                if (p.hops > 0 && cand.length) { p.a = p.b; p.b = cand[(Math.random() * cand.length) | 0]; p.t = 0; p.hops--; }
                else pulses.splice(i, 1);
            }
        }
        for (i = rings.length - 1; i >= 0; i--) { rings[i].age += dt; if (rings[i].age > 0.85) rings.splice(i, 1); }
        for (i = sparks.length - 1; i >= 0; i--) {
            var s = sparks[i]; s.age += dt; s.x += s.vx * dt; s.y += s.vy * dt; s.vx *= 0.94; s.vy *= 0.94;
            if (s.age > 0.6) sparks.splice(i, 1);
        }
        // Onda da troca de tema: o anel cresce a partir do botão e acende os neurônios por onde passa.
        for (i = waves.length - 1; i >= 0; i--) {
            var w = waves[i]; w.age += dt;
            var rad = w.age * 1500;
            for (var k = 0; k < N; k++) {
                var ddx = px[k] - w.x, ddy = py[k] - w.y, dd = Math.sqrt(ddx * ddx + ddy * ddy);
                if (dd < rad && dd > rad - 70 && nodes[k].glow < 0.8) nodes[k].glow = 0.85;
            }
            if (w.age > 1.5) waves.splice(i, 1);
        }
        vel *= Math.exp(-dt * 4);
    }

    function drawRegion(y0, y1, T) {
        var i, j, dark = isDark(T), g2, col;
        ctx.save();
        ctx.beginPath(); ctx.rect(0, y0, W, y1 - y0); ctx.clip();
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = rgba(T.bg, 1);
        ctx.fillRect(0, y0, W, y1 - y0);
        ctx.lineWidth = 1;
        for (i = 0; i < N; i++) for (j = 0; j < adj[i].length; j++) {
            var k = adj[i][j]; if (k < i) continue;
            if ((py[i] < y0 - D && py[k] < y0 - D) || (py[i] > y1 + D && py[k] > y1 + D)) continue;
            var dx = px[i] - px[k], dy = py[i] - py[k], d = Math.sqrt(dx * dx + dy * dy);
            ctx.strokeStyle = rgba(T.line, T.la * (1 - d / D));
            ctx.beginPath(); ctx.moveTo(px[i], py[i]); ctx.lineTo(px[k], py[k]); ctx.stroke();
        }
        for (i = 0; i < N; i++) {
            var n = nodes[i];
            ctx.fillStyle = rgba(T.node, T.na * n.z);
            ctx.beginPath(); ctx.arc(px[i], py[i], 1.3 + n.z * 1.4, 0, 6.283); ctx.fill();
        }
        if (dark) ctx.globalCompositeOperation = 'lighter';
        for (i = 0; i < N; i++) {
            if (nodes[i].glow <= 0.02) continue;
            var gl = nodes[i].glow, r = 6 + 20 * gl;
            g2 = ctx.createRadialGradient(px[i], py[i], 0, px[i], py[i], r);
            g2.addColorStop(0, rgba(T.pulse, 0.55 * gl)); g2.addColorStop(1, rgba(T.pulse, 0));
            ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(px[i], py[i], r, 0, 6.283); ctx.fill();
        }
        for (i = 0; i < rings.length; i++) {
            var rg = rings[i], u = rg.age / 0.85; col = rg.hot ? T.hot : T.pulse;
            if (u < 0) continue;
            ctx.strokeStyle = rgba(col, 0.6 * (1 - u)); ctx.lineWidth = 1.3;
            ctx.beginPath(); ctx.arc(rg.x, rg.y, 3 + 34 * (1 - Math.pow(1 - u, 3)), 0, 6.283); ctx.stroke();
        }
        for (i = 0; i < waves.length; i++) {
            var wv = waves[i], wu = wv.age / 1.5;
            ctx.strokeStyle = rgba(T.pulse, 0.5 * (1 - wu)); ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(wv.x, wv.y, wv.age * 1500, 0, 6.283); ctx.stroke();
        }
        for (i = 0; i < pulses.length; i++) {
            var p = pulses[i], col2 = p.hot ? T.hot : T.pulse;
            var hx = px[p.a] + (px[p.b] - px[p.a]) * p.t, hy = py[p.a] + (py[p.b] - py[p.a]) * p.t;
            if (hy < y0 - 20 || hy > y1 + 20) continue;
            var tx = px[p.a] + (px[p.b] - px[p.a]) * Math.max(0, p.t - 0.2), ty = py[p.a] + (py[p.b] - py[p.a]) * Math.max(0, p.t - 0.2);
            ctx.strokeStyle = rgba(col2, 0.55); ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(hx, hy); ctx.stroke();
            g2 = ctx.createRadialGradient(hx, hy, 0, hx, hy, 13);
            g2.addColorStop(0, rgba(col2, 0.95)); g2.addColorStop(0.35, rgba(col2, 0.4)); g2.addColorStop(1, rgba(col2, 0));
            ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(hx, hy, 13, 0, 6.283); ctx.fill();
        }
        for (i = 0; i < sparks.length; i++) {
            var sp = sparks[i];
            ctx.fillStyle = rgba(sp.hot ? T.hot : T.spark, 0.85 * (1 - sp.age / 0.6));
            ctx.beginPath(); ctx.arc(sp.x, sp.y, 1.4, 0, 6.283); ctx.fill();
        }
        ctx.restore();
    }
    function draw() {
        var rs = regions();
        for (var i = 0; i < rs.length; i++) drawRegion(rs[i].y0, rs[i].y1, rs[i].t);
    }

    function frame(ts) {
        if (!running) return;
        var dt = Math.min(0.05, (ts - last) / 1000 || 0.016); last = ts;
        if (dt > 0.028) { if (++slow > 50 && !shrunk) { shrunk = true; size(); } } else if (slow > 0) slow--;
        step(dt); draw();
        if (calma() && Math.abs(vel) < 8 && !pulses.length && !rings.length && !sparks.length && !waves.length) {
            var vivo = false;
            for (var q = 0; q < N; q++) if (nodes[q].glow > 0.02) { vivo = true; break; }
            if (!vivo) { running = false; return; }
        }
        window.requestAnimationFrame(frame);
    }
    function start() { if (running || reduce) return; running = true; last = performance.now(); window.requestAnimationFrame(frame); }
    function stop() { running = false; }

    function staticFrame() {
        layout(0); nodes[(N / 3) | 0].glow = 0.7; nodes[(N / 2) | 0].glow = 0.5; draw();
    }
    function warm() {
        layout(0.016);
        for (var s = 0; s < 4; s++) spawn((Math.random() * N) | 0);
        for (var k = 0; k < 70; k++) step(0.03);
    }

    var tick = false;
    window.addEventListener('scroll', function () {
        var y = window.pageYOffset || 0; vel += (y - scrollY) / 0.016 * 0.1; scrollY = y;
        if (!reduce && !running && !doc.hidden) start();
        if (!reduce || tick) return; tick = true;
        window.requestAnimationFrame(function () { tick = false; staticFrame(); });
    }, { passive: true });

    var rt;
    window.addEventListener('resize', function () {
        clearTimeout(rt);
        rt = setTimeout(function () { size(); if (reduce) staticFrame(); else { warm(); start(); } }, 160);
    });
    doc.addEventListener('visibilitychange', function () { if (doc.hidden) stop(); else start(); });

    if (!reduce && fine) {
        var lastMove = 0;
        window.addEventListener('pointermove', function (e) {
            if (calma()) return;
            var now = e.timeStamp; if (now - lastMove < 420) return; lastMove = now;
            var i = nearest(e.clientX, e.clientY, 170);
            if (i >= 0) { nodes[i].glow = Math.max(nodes[i].glow, 0.6); spawn(i, false, 2); }
        }, { passive: true });
    }
    doc.addEventListener('nv:pulse', function (e) {
        if (reduce) return;
        start();
        var d = e.detail || {}, i = nearest(d.x, d.y, 1e9);
        if (i < 0) return;
        burst(i, true); rings.push({ x: px[i], y: py[i], age: -0.12, hot: true });
        for (var k = 0; k < 3; k++) spawn(i, true, 3);
    });
    // Troca de tema (tema.js): onda de pulsos a partir do botão; com movimento reduzido só redesenha.
    doc.addEventListener('jnz:tema', function (e) {
        if (reduce) { staticFrame(); return; }
        var d = e.detail || {};
        if (typeof d.x !== 'number') return;
        waves.push({ x: d.x, y: d.y, age: 0 });
        start();
        var i = nearest(d.x, d.y, 1e9);
        if (i >= 0) { burst(i, false); for (var k = 0; k < 6; k++) spawn(i, false, 3); }
    });

    size();
    if (reduce) staticFrame(); else { warm(); start(); }
})();
