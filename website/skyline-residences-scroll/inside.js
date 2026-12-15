/* Scroll inside: the floor picker works as in the original. When the first flight (clip K1c, tower → lounge) ends,
   this layer takes over: scrolling walks lounge → kitchen → master suite → back outside (frames f/0129–0492,
   cut from clips K2b, K3, K4). In each room stop, drag sideways to look around (panoramas pano/ or panom/ on phones). At the end, "Choose another floor" goes back to the tower. */
(function () {
  var N = 493, FIRST = 129, img = [], done = 0;
  var SEG = [[0.8, 129, 129, ['01', 'The Lounge', 'Living · double-height glass']], [1.3, 130, 226], [0.8, 226, 226, ['02', 'The Kitchen', 'Island kitchen · dining']],
    [1.5, 227, 347], [0.8, 347, 347, ['03', 'The Master Suite', 'Bedroom · city view']], [1.7, 348, 492], [0.6, 492, 492, null]];
  var TOT = SEG.reduce(function (a, s) { return a + s[0]; }, 0);
  function src(i) { return 'f/' + String(i).padStart(4, '0') + '.jpg'; }
  function load(i) { if (img[i]) return; var m = new Image(); img[i] = m; m.decoding = 'async'; m.onload = function () { m.ok = 1; done++; }; m.src = src(i); }
  function preload() { [8, 4, 2, 1].forEach(function (s) { for (var i = FIRST; i < N; i += s) load(i); }); }

  var css = document.createElement('style');
  css.textContent = '#inx{position:fixed;inset:0;z-index:2147482000;background:#0c0a08;opacity:0;transition:opacity .6s;display:none}#inx.on{opacity:1}' +
    '#inx .sc{position:absolute;inset:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}#inx .sc::-webkit-scrollbar{display:none}#inx .tr{height:900vh}' +
    '#inx .bg{position:absolute;inset:-60px;background:url(f/0129.jpg) center/cover;filter:blur(40px) brightness(.5)}' +
    '#inx canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}@media (min-aspect-ratio:19/10){#inx canvas{object-fit:contain}}' +
    '#inx .bar{position:absolute;left:0;top:0;height:2px;background:#c9a96e;width:0;pointer-events:none}' +
    '#inx .card{position:absolute;left:50%;bottom:28px;translate:-50% 0;width:min(760px,calc(100vw - 28px));display:flex;align-items:center;gap:22px;padding:16px 26px;background:rgba(20,17,13,.82);border:1px solid rgba(201,169,110,.35);border-radius:6px;backdrop-filter:blur(8px);color:#f3ead8;transition:opacity .5s,transform .5s;pointer-events:none}' +
    '#inx .card.off{opacity:0;transform:translateY(10px)}#inx .n{font:400 44px/1 "Bodoni 72",Didot,"Bodoni MT",Georgia,serif;color:#c9a96e}' +
    '#inx h2{font:italic 400 26px/1.1 "Bodoni 72",Didot,"Bodoni MT",Georgia,serif;margin:0}#inx p{font:500 9px -apple-system,Arial,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:rgba(243,234,216,.65);margin:5px 0 0}' +
    '#inx .hint{position:absolute;left:50%;top:50%;translate:-50% -50%;text-align:center;color:#f3ead8;font:500 10px -apple-system,Arial,sans-serif;letter-spacing:.3em;text-transform:uppercase;transition:opacity .5s;pointer-events:none;text-shadow:0 1px 8px #000}' +
    '#inx .hint i{display:block;width:1px;height:46px;margin:12px auto 0;background:linear-gradient(#c9a96e,transparent)}' +
    '#inx .back{position:absolute;left:50%;bottom:34px;translate:-50% 0;border:0;border-radius:999px;background:#f3ead8;color:#14110d;padding:16px 30px;font:700 11px -apple-system,Arial,sans-serif;letter-spacing:.22em;text-transform:uppercase;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .5s}#inx .back.on{opacity:1;pointer-events:auto}' +
    '#inx .look{position:absolute;left:50%;top:74px;translate:-50% 0;padding:8px 16px;border-radius:999px;background:rgba(20,17,13,.7);border:1px solid rgba(201,169,110,.4);color:#f3ead8;font:600 10px -apple-system,Arial,sans-serif;letter-spacing:.22em;text-transform:uppercase;opacity:0;transition:opacity .5s;pointer-events:none}' +
    '@media (max-width:600px){#inx .card{bottom:74px;padding:12px 18px;gap:14px}#inx .n{font-size:30px}#inx h2{font-size:20px}#inx .back{bottom:80px}}';
  document.head.appendChild(css);
  var WA = 'https://wa.me/918121197099?text=' + encodeURIComponent('Hi, I want details of Skyline Residences');
  var SITE = '<div class="site">' +
    '<section class="hero"><p class="k">Skyline Residences · Mumbai</p><h1>Live above the city</h1><p class="l">Double-height living, an island kitchen and a master suite that opens to the skyline.</p><a class="cta" href="' + WA + '">Book a site visit</a></section>' +
    '<section><p class="k">The homes</p><h2>Three spaces you just walked through</h2><div class="g">' +
    [['0129', 'The Lounge', 'Double-height glass, light all day'], ['0226', 'The Kitchen', 'Island kitchen with open dining'], ['0347', 'The Master Suite', 'Wake up to the city view']].map(function (r) {
      return '<figure><img loading="lazy" src="f/' + r[0] + '.jpg" alt="' + r[1] + '"><figcaption><b>' + r[1] + '</b>' + r[2] + '</figcaption></figure>'; }).join('') + '</div></section>' +
    '<section><p class="k">Why Skyline</p><h2>Made for everyday comfort</h2><div class="f">' +
    [['Views', 'Tall glass on every floor, open to the city'], ['Space', 'Open plans that feel larger than the numbers'], ['Light', 'Rooms laid out to catch natural light'], ['Choice', 'Pick your floor in 3D before you visit']].map(function (r) { return '<div><b>' + r[0] + '</b><span>' + r[1] + '</span></div>'; }).join('') + '</div></section>' +
    '<section class="loc"><p class="k">Location</p><h2>Mumbai</h2><p class="l">Message us and we will send the exact location, floor plans and price details on WhatsApp.</p></section>' +
    '<section class="end"><h2>See it in person</h2><p class="l">Pick a time for a site visit or a 20-minute call.</p><a class="cta" href="' + WA + '">Book a site visit</a><button class="again" type="button">Back to the tower</button><p class="by">Website by LeadROI</p></section></div>';
  var css2 = document.createElement('style');
  css2.textContent = '#site{position:fixed;inset:0;z-index:2147483000;overflow-y:auto;overscroll-behavior:contain;transform:translateY(100%);transition:transform .8s cubic-bezier(.2,.7,.2,1);visibility:hidden}#site.on{transform:none;visibility:visible}' +
    '#sdn{position:fixed;left:50%;bottom:92px;translate:-50% 0;z-index:2147481400;color:#f3ead8;font:600 10px Arial,sans-serif;letter-spacing:.3em;text-transform:uppercase;text-shadow:0 1px 8px #000;pointer-events:none;text-align:center;opacity:.9;transition:opacity .4s}#sdn i{display:block;width:1px;height:30px;margin:8px auto 0;background:linear-gradient(#c9a96e,transparent)}' +
    '#site .site{position:relative;background:#f6f1e7;color:#1b1712;font:400 16px/1.6 -apple-system,Arial,sans-serif}' +
    '#site .site section{max-width:1080px;margin:0 auto;padding:90px 24px}#site .site .k{font:600 11px Arial,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#9a7232;margin:0 0 12px}' +
    '#site .site h1,#site .site h2{font:italic 400 clamp(34px,5vw,60px)/1.1 "Bodoni 72",Didot,Georgia,serif;margin:0 0 18px}#site .site h2{font-size:clamp(28px,4vw,44px)}' +
    '#site .site .l{max-width:560px;color:#5b5247;margin:0 0 26px}#site .site .hero{text-align:center}#site .site .hero .l{margin:0 auto 30px}' +
    '#site .site .cta{display:inline-block;background:#c9a96e;color:#14110d;text-decoration:none;font:700 12px Arial,sans-serif;letter-spacing:.2em;text-transform:uppercase;padding:17px 32px;border-radius:999px}' +
    '#site .site .g{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px}#site .site figure{margin:0;background:#fff;border-radius:6px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.08)}' +
    '#site .site figure img{width:100%;aspect-ratio:16/10;object-fit:cover;display:block}#site .site figcaption{padding:14px 16px;color:#5b5247;font-size:14px}#site .site figcaption b{display:block;color:#1b1712;font:italic 22px Georgia,serif}' +
    '#site .site .f{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:26px}#site .site .f b{display:block;font:italic 24px Georgia,serif;color:#9a7232}#site .site .f span{color:#5b5247;font-size:15px}' +
    '#site .site .loc{border-top:1px solid #e3d9c6}#site .site .end{text-align:center;background:#14110d;color:#f3ead8;max-width:none}#site .site .end .l{color:rgba(243,234,216,.7);margin:0 auto 28px}' +
    '#site .site .again{display:block;margin:22px auto 0;background:none;border:1px solid rgba(243,234,216,.4);color:#f3ead8;border-radius:999px;padding:13px 24px;font:600 11px Arial,sans-serif;letter-spacing:.2em;text-transform:uppercase;cursor:pointer}' +
    '#site .site .by{margin:40px 0 0;font-size:12px;color:rgba(243,234,216,.45)}';
  document.head.appendChild(css2);
  var site = document.createElement('div'); site.id = 'site'; site.innerHTML = SITE; document.body.appendChild(site);
  var sdn = document.createElement('div'); sdn.id = 'sdn'; sdn.innerHTML = 'Scroll to explore<i></i>'; document.body.appendChild(sdn);
  /* tower view: scrolling down (without choosing a floor) slides the regular website up; scrolling up at its top brings the tower back */
  function siteOn(v) { site.classList.toggle('on', v); sdn.style.opacity = v || open ? 0 : 0.9; if (v) site.scrollTop = 0; }
  function can() { var mx = sc.scrollHeight - sc.clientHeight; var atEnd = mx > 100 && sc.scrollTop >= mx - 4; if (!atEnd) endAt = 0; else if (!endAt) endAt = Date.now(); return open ? false : Date.now() - closedAt > 1500 && (document.body.dataset.casa !== '1' && document.body.dataset.flight !== '1'); }
  addEventListener('wheel', function (e) { if (!site.classList.contains('on') && !can()) return; if (!site.classList.contains('on')) { if (e.deltaY > 20) siteOn(true); } else if (e.deltaY < -20 && site.scrollTop <= 0) siteOn(false); }, { passive: true });
  var ty = null; addEventListener('touchstart', function (e) { ty = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchend', function (e) { if (ty == null || (!site.classList.contains('on') && !can())) { ty = null; return; } var dy = ty - e.changedTouches[0].clientY; ty = null;
    if (!site.classList.contains('on')) { if (dy > 60) siteOn(true); } else if (dy < -60 && site.scrollTop <= 0) siteOn(false); }, { passive: true });
  setInterval(function () { sdn.style.opacity = (!open && (document.body.dataset.casa !== '1' && document.body.dataset.flight !== '1') && !site.classList.contains('on')) ? 0.9 : 0; }, 300);
  site.querySelector('.again').onclick = function () { if (open) location.reload(); else siteOn(false); };
  var box = document.createElement('div'); box.id = 'inx';
  box.innerHTML = '<div class="bg"></div><canvas width="1280" height="720"></canvas><div class="bar"></div>' +
    '<div class="hint">Scroll to walk through<i></i></div><div class="card off"><span class="n"></span><div><h2></h2><p></p></div></div>' +
    '<div class="look">&#8596; Drag to look around</div><div class="sc"><div class="tr"></div></div><button class="back" type="button">Choose another floor</button>';
  document.body.appendChild(box);
  var look = box.querySelector('.look'), cv = box.querySelector('canvas'), cx = cv.getContext('2d'), sc = box.querySelector('.sc'), card = box.querySelector('.card'), back = box.querySelector('.back');
  var exitT = 0, closedAt = 0, endAt = 0, openedAt = 0, cur = FIRST, want = FIRST, last = null, shown, open = false;

  function near(i) { i = Math.round(i); for (var d = 0; d < N; d++) { if (img[i - d] && img[i - d].ok) return img[i - d]; if (img[i + d] && img[i + d].ok) return img[i + d]; } return null; }
  function target(p) { var t = p * TOT; for (var k = 0; k < SEG.length; k++) { var s = SEG[k]; if (t <= s[0]) return { f: s[1] + (s[2] - s[1]) * (t / s[0]), c: s[3], end: k === SEG.length - 1 }; t -= s[0]; } var l = SEG[SEG.length - 1]; return { f: l[2], c: l[3], end: true }; }
  function onScroll() {
    var max = sc.scrollHeight - sc.clientHeight, p = max > 0 ? Math.min(1, Math.max(0, sc.scrollTop / max)) : 0, t = target(p);
    want = t.f; box.querySelector('.bar').style.width = p * 100 + '%'; box.querySelector('.hint').style.opacity = p < 0.01 ? 1 : 0;
    back.classList.remove('on'); if (t.end && !exitT) exitT = setTimeout(exit, 900); if (!t.end && exitT) { clearTimeout(exitT); exitT = 0; }
    if (t.c !== shown) { shown = t.c; if (t.c) { card.querySelector('.n').textContent = t.c[0]; card.querySelector('h2').textContent = t.c[1]; card.querySelector('p').textContent = t.c[2]; card.classList.remove('off'); } else card.classList.add('off'); }
  }
  /* look around (same as the live Skyline residences): at a room stop, dragging sideways turns a real camera across that room's
     cylindrical panorama (~187°), drawn by a small WebGL shader copied from engine/reale-torre.js; scrolling turns back to the middle first */
  var PB = 'assets/reale/torre-golf-b/' + (innerWidth < 700 ? 'panom/' : 'pano/'), PAN = {}, STOP = { 129: 'salotto', 226: 'cucina', 347: 'camera' };
  var yaw = 0, yawT = 0, drag = null, lastT = 0, gc = document.createElement('canvas'), gl = null, prog, U = {}, curTex = null;
  gc.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:0;transition:opacity .25s';
  function glInit() { if (gl) return true; gl = gc.getContext('webgl', { antialias: false }); if (!gl) return false;
    function sh(t, c) { var o = gl.createShader(t); gl.shaderSource(o, c); gl.compileShader(o); return o; }
    prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 p; varying vec2 vUv; void main(){ vUv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }'));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, 'precision highp float; uniform sampler2D tex; uniform float yaw, tanV, asp, k, Hc; varying vec2 vUv;' +
      'void main(){ vec2 s = vUv * 2. - 1.; vec3 d = normalize(vec3(s.x * tanV * asp, s.y * tanV, 1.)); float th = atan(d.x, d.z) + yaw, y = d.y / length(d.xz);' +
      'gl_FragColor = vec4(texture2D(tex, vec2(0.5 + th / Hc, 0.5 - y / k)).rgb, 1.); }'));
    gl.linkProgram(prog); gl.useProgram(prog); var bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var lp = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
    ['tex', 'yaw', 'tanV', 'asp', 'k', 'Hc'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); }); return true; }
  function pano(k) { if (PAN[k]) return PAN[k]; var P = PAN[k] = { im: new Image(), meta: { fov: 52, k: 1.4, gradi: 187.2 } }; P.im.onload = function () { P.ok = 1; }; P.im.src = PB + k + '.jpg';
    fetch(PB + k + '.json').then(function (r) { return r.json(); }).then(function (m) { P.meta = m; }).catch(function () {}); return P; }
  function rad(d) { return d * Math.PI / 180; }
  function hv(P) { return 2 * Math.atan(Math.tan(rad((P.meta.fov || 70) / 2)) * innerWidth / innerHeight); }
  function lim(P) { var ym = Math.max(0, (rad(P.meta.gradi || 187.2) - hv(P)) / 2); return [P.meta.yawMin != null ? Math.min(ym, -rad(P.meta.yawMin)) : ym, P.meta.yawMax != null ? Math.min(ym, rad(P.meta.yawMax)) : ym]; }
  function drawPano(k) { var P = pano(k); if (!P.ok || !glInit()) return false;
    var W = Math.round(innerWidth * Math.min(2, devicePixelRatio || 1)), H = Math.round(innerHeight * Math.min(2, devicePixelRatio || 1)); if (gc.width !== W || gc.height !== H) { gc.width = W; gc.height = H; }
    if (!P.tex) { P.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, P.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, P.im);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); }
    gl.viewport(0, 0, W, H); gl.bindTexture(gl.TEXTURE_2D, P.tex); gl.uniform1i(U.tex, 0); gl.uniform1f(U.yaw, yaw); gl.uniform1f(U.tanV, Math.tan(rad((P.meta.fov || 70) / 2)));
    gl.uniform1f(U.asp, W / H); gl.uniform1f(U.k, P.meta.k || 2 * Math.tan(rad((P.meta.fov || 70) / 2))); gl.uniform1f(U.Hc, rad(P.meta.gradi || 187.2)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); return true; }
  function room() { var r = Math.round(cur); return Math.abs(cur - r) < 0.3 && Math.round(want) === r && Math.abs(want - r) < 0.3 ? STOP[r] : null; }
  function tick(now) { if (!open) return; now = now || performance.now(); var dt = Math.min(0.1, Math.max(0, (now - (lastT || now)) / 1000)); lastT = now;
    var k = room(), back = !k; if (back) yawT = 0;
    yaw += (yawT - yaw) * (1 - Math.exp(-dt / (back ? 0.16 : 0.3))); if (Math.abs(yawT - yaw) < 0.0005) yaw = yawT;
    var kk = k || STOP[Math.round(cur)], looking = kk && Math.abs(yaw) > 0.002;
    if (looking && drawPano(kk)) gc.style.opacity = 1; else gc.style.opacity = 0;
    if (!(back && Math.abs(yaw) > 0.004)) { cur += (want - cur) * 0.12; if (Math.abs(want - cur) < 0.05) cur = want; }   /* walk on only once the view is back in the middle */
    var im = near(cur); if (im && im !== last) { cx.drawImage(im, 0, 0, 1280, 720); last = im; }
    look.style.opacity = k && !drag && Math.abs(yaw) < 0.01 ? 1 : 0; requestAnimationFrame(tick); }
  function dStart(x, y) { var k = room(); if (k) { pano(k); drag = { x: x, y: y, y0: yawT, k: k, on: false }; } }
  function dMove(x, y, e) { if (!drag) return; var dx = x - drag.x, dy = y - drag.y; if (!drag.on) { if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) drag.on = true; else if (Math.abs(dy) > 8) { drag = null; return; } else return; }
    if (e && e.cancelable) e.preventDefault(); var P = pano(drag.k), l = lim(P); yawT = Math.max(-l[0], Math.min(l[1], drag.y0 - dx / innerWidth * hv(P))); }
  function dEnd() { drag = null; }
  sc.addEventListener('mousedown', function (e) { dStart(e.clientX, e.clientY); e.preventDefault(); });
  addEventListener('mousemove', function (e) { dMove(e.clientX, e.clientY); }); addEventListener('mouseup', dEnd);
  sc.addEventListener('touchstart', function (e) { dStart(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  sc.addEventListener('touchmove', function (e) { dMove(e.touches[0].clientX, e.touches[0].clientY, e); }, { passive: false }); sc.addEventListener('touchend', dEnd);
  sc.style.cursor = 'grab'; cv.after(gc);
  addEventListener('load', function () { setTimeout(function () { ['salotto', 'cucina', 'camera'].forEach(pano); }, 6000); });
  sc.addEventListener('scroll', onScroll, { passive: true });
  function show() {
    if (open) return; open = true; openedAt = Date.now(); siteOn(false); sdn.style.opacity = 0; preload(); sc.scrollTop = 0; cur = want = FIRST; yaw = yawT = 0; last = null; shown = undefined; onScroll();
    box.style.display = 'block'; sc.scrollTop = 0; cur = want = FIRST; onScroll(); requestAnimationFrame(function () { box.classList.add('on'); }); tick();
  }
  /* end of the walk: a proper exit, back to the tower view as at the start (no button) */
  function exit() { exitT = 0; if (!open) return; box.classList.remove('on'); delete document.body.dataset.flight;
    dispatchEvent(new KeyboardEvent('keydown', { key: 'r' }));
    setTimeout(function () { open = false; closedAt = Date.now(); box.style.display = 'none'; }, 600); }
  back.onclick = function () { box.classList.remove('on'); setTimeout(function () { location.reload(); }, 500); };
  /* the flight K1c: once it starts we are no longer on the tower; near its end the scroll walk takes over
     (the engine pauses the clip a hair before the end, so 'ended' does not always fire: watch the time too) */
  setInterval(function () { var v = document.querySelector('video[data-nome*="K1c"]'); if (!v || !v.duration) return;
    if (v.currentTime > 0.1 && !v.paused) document.body.dataset.flight = '1';
    if (!open && document.body.dataset.flight === '1' && v.currentTime >= v.duration - 0.25) show(); }, 100);
  /* the end of the first flight (K1c) into the lounge opens the scroll walk */
  document.addEventListener('ended', function (e) { var v = e.target; if (v && v.tagName === 'VIDEO' && /K1c/.test(v.dataset.nome || '')) show(); }, true);
  addEventListener('load', function () { setTimeout(function () { load(FIRST); for (var i = FIRST; i < N; i += 16) load(i); }, 4000); });
})();
