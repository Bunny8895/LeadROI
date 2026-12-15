/* "Get this for your project" → same booking pop-up as leadroi.in/website/3dscroll-wa-samples (plan, call time, 50/50, business) → WhatsApp 8121197099 */
(function () {
  var NUM = '918121197099', REF = 'D' + Math.random().toString(36).slice(2, 6).toUpperCase(), A = {}, biz = '';
  var css = document.createElement('style');
  css.textContent = '#ask{--g:#c9a96e;--c:#f3ead8;border:1px solid rgba(201,169,110,.45);border-radius:6px;padding:30px 26px 24px;width:min(460px,94vw);max-height:92dvh;overflow-y:auto;background:rgba(20,17,13,.96);color:var(--c);font:14px/1.45 -apple-system,"SF Pro Text","Helvetica Neue",Arial,sans-serif;box-shadow:0 30px 80px #000a}' +
    '#ask::backdrop{background:rgba(0,0,0,.6);backdrop-filter:blur(3px)}#ask h3{font:italic 400 1.7rem/1.1 "Bodoni 72",Didot,"Bodoni MT",Georgia,serif;margin:0 0 4px;padding-right:30px}' +
    '#ask .x{position:absolute;top:12px;right:14px;border:0;background:none;font-size:24px;cursor:pointer;color:var(--g)}' +
    '#ask .lab{font-size:10px;letter-spacing:.22em;text-transform:uppercase;color:var(--g);margin:20px 0 9px;display:block}#ask .lab.err{color:#e8846b}#ask .lab.err::after{content:" · please choose"}' +
    '#ask .opts{display:grid;gap:7px}#ask .plans{grid-template-columns:1fr 1fr}#ask .when{grid-template-columns:repeat(3,minmax(0,1fr))}#ask .when .now{grid-column:1/-1}' +
    '#ask .opts button{border:1px solid rgba(243,234,216,.18);background:transparent;color:var(--c);border-radius:4px;padding:11px 4px;font-family:inherit;font-size:12px;font-weight:500;letter-spacing:.04em;cursor:pointer;white-space:nowrap;transition:border-color .2s,background .2s}' +
    '#ask .opts button:hover{border-color:rgba(201,169,110,.6)}' +
    '#ask .plans button{display:flex;flex-direction:column;padding:16px 8px 12px;position:relative;white-space:normal;font-size:11px;letter-spacing:.18em;text-transform:uppercase}' +
    '#ask .plans b{font:400 1.6rem "Bodoni 72",Didot,"Bodoni MT",Georgia,serif;letter-spacing:0;text-transform:none;margin:4px 0 6px}#ask .plans span{letter-spacing:0;text-transform:none;font-size:11px;color:rgba(243,234,216,.55)}' +
    '#ask .plans small{position:absolute;top:-8px;left:50%;translate:-50% 0;white-space:nowrap;background:var(--g);color:#14110d;border-radius:2px;padding:2px 8px;font-size:9px;letter-spacing:.18em}' +
    '#ask .opts button.on{border-color:var(--g);background:rgba(201,169,110,.12);color:var(--c)}#ask .plans button.on b{color:var(--g)}' +
    '#ask .tick{display:flex;gap:10px;align-items:flex-start;border:1px solid rgba(243,234,216,.18);border-radius:4px;padding:12px;cursor:pointer;font-size:13px}#ask .tick input{width:18px;height:18px;accent-color:#c9a96e;flex:none;margin-top:1px}' +
    '#ask textarea{width:100%;box-sizing:border-box;background:transparent;color:var(--c);border:1px solid rgba(201,169,110,.6);border-radius:4px;padding:10px;font:inherit;resize:vertical}#ask textarea::placeholder{color:rgba(243,234,216,.4)}' +
    '#ask .go{display:flex;justify-content:center;align-items:center;gap:8px;margin-top:22px;background:var(--c);color:#14110d;text-decoration:none;font-size:11px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;border-radius:999px;padding:16px}#ask .go:hover{background:#fff}';

  document.head.appendChild(css);
  var d = document.createElement('dialog'); d.id = 'ask';
  d.innerHTML = '<button class="x" aria-label="Close">×</button><h3>Book 20-min Strategy Call</h3>' +
    '<p class="lab" data-g="plan">1. Choose your plan</p><div class="opts plans" data-k="plan">' +
    '<button type="button" data-v="Premium (₹49,876)"><small>★ RECOMMENDED</small>Premium<b>₹49,876</b><span>8 scenes · booking or payment · 3 change rounds</span></button>' +
    '<button type="button" data-v="3D Scroll (₹29,876)">3D Scroll<b>₹29,876</b><span>4 scenes · WhatsApp button · 2 change rounds</span></button></div>' +
    '<p class="lab" data-g="when">2. When can we call you?</p><div class="opts when" data-k="when"></div>' +
    '<p class="lab" data-g="ok">3. Payment</p><label class="tick"><input type="checkbox" id="agree"><span>I agree: 50% before work starts, 50% after the website goes live</span></label>' +
    '<div id="q4" hidden><label class="lab" data-g="biz" for="biz">4. What is your business?</label><textarea id="biz" rows="3" maxlength="300" placeholder="Tell us what you do and what you need"></textarea></div>' +
    '<a class="go" id="go" target="_blank" rel="noopener">Book 20-min Strategy Call</a>';
  document.body.appendChild(d);
  var q = function (s) { return d.querySelector(s); }, go = q('#go'), q4 = q('#q4');
  function wa() { return 'https://wa.me/' + NUM + '?text=' + encodeURIComponent('Hi LeadROI, I saw the Skyline Residences 3D demo and want to book a 20-min strategy call for a 3D website.' + (biz ? '\nMy business: ' + biz : '') + (A.plan ? '\nPlan: ' + A.plan : '') + (A.when ? '\nCall time: ' + A.when : '') + (A.ok ? '\nPayment: 50% before work, 50% after launch - Agreed' : '') + '\nRef: ' + REF); }
  function slots() {
    var t = new Date(Date.now() + 19800000), m = t.getUTCHours() * 60 + t.getUTCMinutes(), s = [];
    if (m >= 600 && m < 1125) s.push(['now', 'Talk now (within 15 minutes)', 'Now (within 15 minutes)']);
    if (m < 630) s.push(['', 'Today 11 AM']); if (m < 930) s.push(['', 'Today 4 PM']); if (m < 1110) s.push(['', 'Today 7 PM']);
    ['Tomorrow 11 AM', 'Tomorrow 4 PM', 'Tomorrow 7 PM'].slice(0, 3 - s.filter(function (x) { return !x[0]; }).length).forEach(function (x) { s.push(['', x]); });
    var day = function (n) { return new Date(t.getTime() + n * 864e5).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' }); };
    q('.when').innerHTML = s.map(function (x) { var v = x[2] || x[1]; return '<button type="button" class="' + x[0] + '" data-v="' + v + ', ' + day(v.indexOf('Tomorrow') === 0 ? 1 : 0) + '">' + x[1] + '</button>'; }).join('');
    delete A.when;
    d.querySelectorAll('.opts button').forEach(function (b) { b.onclick = function () { var g = b.parentNode; [].forEach.call(g.children, function (x) { x.classList.toggle('on', x === b); }); A[g.dataset.k] = b.dataset.v; q('[data-g="' + g.dataset.k + '"]').classList.remove('err'); go.href = wa(); }; });
  }
  q('.x').onclick = function () { d.close(); };
  q('#agree').onchange = function (e) { A.ok = e.target.checked; if (A.ok) q('[data-g="ok"]').classList.remove('err'); go.href = wa(); };
  q('#biz').oninput = function (e) { biz = e.target.value.trim(); if (biz.length > 2) q('[data-g="biz"]').classList.remove('err'); go.href = wa(); };
  go.addEventListener('click', function (e) {
    var miss = ['plan', 'when', 'ok'].filter(function (k) { return !A[k]; });
    if (miss.length) { e.preventDefault(); miss.forEach(function (k) { q('[data-g="' + k + '"]').classList.add('err'); }); return; }
    if (q4.hidden) { e.preventDefault(); q4.hidden = false; q('#biz').focus(); go.scrollIntoView({ block: 'end', behavior: 'smooth' }); return; }
    if (biz.length < 3) { e.preventDefault(); q('[data-g="biz"]').classList.add('err'); return; }
    go.href = wa();
  });
  /* catch every wa.me button on the page (the corner "Get this for your project") */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me"]');
    if (!a || d.contains(a)) return;
    e.preventDefault(); e.stopPropagation(); slots(); go.href = wa(); d.showModal();
  }, true);
})();
