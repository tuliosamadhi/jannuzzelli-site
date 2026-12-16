// TEMA · claro/escuro com botão de meia-lua. Serve o site (PT/EN) e o currículo.
// 1) Aplica o tema antes de pintar (escolha salva > tema do aparelho). 2) Injeta o botão.
// 3) Ao trocar: círculo de revelação a partir do botão (View Transitions) e evento "jnz:tema",
//    que o fundo de neurônios (narrativa.js) usa para soltar uma onda de pulsos.
// Sem JS o site abre no escuro (o padrão do CSS). Para remover: apagar este arquivo, tema.css e as duas linhas nos HTML.
(function () {
    'use strict';
    var KEY = 'jnz-tema', root = document.documentElement;
    var mqD = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    var mqR = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

    function saved() { try { var v = localStorage.getItem(KEY); return v === 'light' || v === 'dark' ? v : null; } catch (e) { return null; } }
    function system() { return mqD && mqD.matches ? 'dark' : 'light'; }
    function apply(t) { root.setAttribute('data-theme', t); root.style.colorScheme = t; }
    function current() { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }

    apply(saved() || system());

    // Sem escolha salva, acompanha o aparelho.
    if (mqD) {
        var follow = function () { if (!saved()) { apply(system()); document.dispatchEvent(new CustomEvent('jnz:tema', { detail: { theme: current() } })); } };
        if (mqD.addEventListener) mqD.addEventListener('change', follow); else if (mqD.addListener) mqD.addListener(follow);
    }

    var CSS = '' +
        '.jnz-tema{position:fixed;top:10px;right:10px;z-index:1200;width:38px;height:38px;padding:0;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;' +
        'border:1px solid rgba(255,255,255,.3);background:rgba(2,3,4,.72);color:#F2EFE6;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);' +
        'transition:border-color .25s ease,background .25s ease,transform .25s ease;font:inherit}' +
        'html[data-theme="light"] .jnz-tema{border-color:rgba(12,17,22,.28);background:rgba(255,255,255,.84);color:#0C1116}' +
        '.jnz-tema:hover{transform:scale(1.08);border-color:#E6D088}' +
        'html[data-theme="light"] .jnz-tema:hover{border-color:#7A5C0E}' +
        '.jnz-tema:focus-visible{outline:2px solid #00C2FF;outline-offset:3px}' +
        '.jnz-tema svg{display:block;transition:transform .7s cubic-bezier(.2,.8,.2,1)}' +
        'html[data-theme="light"] .jnz-tema svg{transform:rotate(180deg)}' +
        '.jnz-tema.in-bar{position:static;flex:none;margin-left:6px;border-color:var(--line,rgba(127,127,127,.4));background:var(--surface,transparent);color:var(--ink,currentColor);-webkit-backdrop-filter:none;backdrop-filter:none}' +
        '::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}' +
        '::view-transition-old(root){z-index:1}::view-transition-new(root){z-index:2}' +
        '@media (prefers-reduced-motion:reduce){.jnz-tema,.jnz-tema svg{transition:none}}' +
        '@media print{.jnz-tema{display:none!important}}';

    function build() {
        if (document.querySelector('.jnz-tema')) return;
        var pt = (root.lang || 'pt').toLowerCase().indexOf('pt') === 0;
        var label = pt ? 'Alternar entre tema claro e escuro' : 'Switch between light and dark theme';
        var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'jnz-tema';
        b.setAttribute('aria-label', label); b.setAttribute('title', label);
        b.setAttribute('aria-pressed', current() === 'dark' ? 'true' : 'false');
        b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">' +
            '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.6"/>' +
            '<path d="M12 3.5a8.5 8.5 0 0 0 0 17z" fill="currentColor"/></svg>';
        var bar = document.querySelector('header.bar');
        if (bar) { b.classList.add('in-bar'); bar.appendChild(b); } else document.body.appendChild(b);

        b.addEventListener('click', function () {
            var next = current() === 'light' ? 'dark' : 'light';
            var r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
            function commit() {
                apply(next);
                try { localStorage.setItem(KEY, next); } catch (e) { /* navegação privada: vale só nesta visita */ }
                b.setAttribute('aria-pressed', next === 'dark' ? 'true' : 'false');
                document.dispatchEvent(new CustomEvent('jnz:tema', { detail: { x: x, y: y, theme: next } }));
            }
            if (!document.startViewTransition || (mqR && mqR.matches)) { commit(); return; }
            var end = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
            var vt = document.startViewTransition(commit);
            vt.ready.then(function () {
                root.animate(
                    { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + end + 'px at ' + x + 'px ' + y + 'px)'] },
                    { duration: 900, easing: 'cubic-bezier(.2,.7,.2,1)', pseudoElement: '::view-transition-new(root)' }
                );
            }).catch(function () { /* sem transição: a troca já aconteceu */ });
        });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
