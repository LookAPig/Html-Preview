/* size & fit: height picker, rider diagram and range bars under the specs */
(function () {
  var K = window.TeswayPDP, DD = window.TeswayDD, box = document.getElementById('pszBox');
  if (!K || !DD || !box) return;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var legOf = { S: [68, 78], M: [76, 86], L: [84, 94], One: [72, 92] };

  function heightOf(id) {
    var m = String(K.D.sizes[id] || '').match(/(\d+)\s*[–-]\s*(\d+)/);
    return m ? [+m[1], +m[2]] : [155, 195];
  }
  var sizes = K.x.sizes.map(function (id) {
    return { id: id, name: id, h: heightOf(id), leg: legOf[id] || [72, 86] };
  });
  function bounds(key) {
    var lo = Infinity, hi = -Infinity;
    sizes.forEach(function (s) { lo = Math.min(lo, s[key][0]); hi = Math.max(hi, s[key][1]); });
    var pad = (hi - lo) * 0.12 || 4;
    return [lo - pad, hi + pad];
  }
  var hBox = bounds('h'), legBox = bounds('leg');
  function place(range, b) {
    var span = b[1] - b[0];
    return '--a:' + ((range[0] - b[0]) / span * 100).toFixed(2) + '%;--w:' + ((range[1] - range[0]) / span * 100).toFixed(2) + '%';
  }
  function ends(r) { return '<small data-cm="' + r[0] + '"></small><small data-cm="' + r[1] + '"></small>'; }

  var rider =
    '<svg class="psz__rider" viewBox="0 0 120 340" aria-hidden="true"><g fill="#D5D5D5">' +
    '<circle cx="60" cy="34" r="26"/>' +
    '<path d="M36 74c1-14 47-14 48 0l6 58c20 4 30 16 30 16l-18 14-14-14v58l18 96h-22l-14-84-12 84H34l18-96V148l-14 14-18-14s12-12 32-16z"/>' +
    '</g></svg>';

  box.innerHTML =
    '<figure class="psz__stage">' + rider +
      '<img src="' + K.p.img + '.webp" alt="' + K.p.name + ' frame">' +
      '<i class="psz__seam"><b>Rider inseam</b></i></figure>' +
    '<div class="psz__panel">' +
      '<div class="psz__pick"><p>Let’s get you fit</p><p class="psz__lab">Your height</p>' +
        '<div class="psz__ctl"><div class="psz__h" id="pszH"></div><div class="psz__u" id="pszU"></div></div></div>' +
      '<p class="psz__note" id="pszNote" aria-live="polite">Select your height to see which frame fits.</p>' +
      '<p class="psz__key"><span><i></i>Rider height</span><span><i></i>Inseam range</span></p>' +
      '<ul class="psz__rows"><i class="psz__hl" aria-hidden="true"></i>' + sizes.map(function (s) {
        return '<li data-size="' + s.id + '"><b>' + s.name + '</b><span class="psz__tracks">' +
          '<i class="psz__bar psz__bar--h" style="' + place(s.h, hBox) + '">' + ends(s.h) + '</i>' +
          '<i class="psz__bar psz__bar--l" style="' + place(s.leg, legBox) + '">' + ends(s.leg) + '</i></span></li>';
      }).join('') + '</ul></div>';

  var note = document.getElementById('pszNote'), seam = box.querySelector('.psz__seam');
  var rows = box.querySelectorAll('.psz__rows li'), hl = box.querySelector('.psz__hl');
  var unitNow = 'cm', cm = 0, on = -1;

  function fmt(v) { return unitNow === 'in' ? Math.round(v / 2.54) : Math.round(v); }
  function num(v) { return fmt(v) + unitNow; }
  function heights() {
    var inch = unitNow === 'in', out = [{ v: '', l: 'Select' }];
    for (var i = inch ? 57 : 145; i <= (inch ? 83 : 210); i++) {
      out.push({ v: String(inch ? Math.round(i * 2.54) : i), l: String(i) });
    }
    return out;
  }
  function nearest(list) {
    var best = '', d = Infinity;
    if (!cm) return best;
    list.forEach(function (o) {
      if (o.v && Math.abs(+o.v - cm) < d) { d = Math.abs(+o.v - cm); best = o.v; }
    });
    return best;
  }

  /* range ends roll to their new value, so cm to in reads as a conversion, not a jump */
  function roll(el, to, animate) {
    cancelAnimationFrame(el._raf);
    var from = el._v;
    el._v = to;
    if (!animate || calm || from == null || from === to) { el.textContent = to + unitNow; return; }
    var t0 = performance.now();
    (function step(now) {
      var k = Math.min(1, (now - t0) / 560), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (to - from) * e) + unitNow;
      if (k < 1) el._raf = requestAnimationFrame(step);
    })(t0);
  }
  function labels(animate) {
    box.querySelectorAll('.psz__bar small').forEach(function (el) { roll(el, fmt(+el.dataset.cm), animate); });
  }
  function replay(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  function evaluate() {
    if (!cm) return { hits: [], text: 'Select your height to see which frame fits.' };
    var hits = sizes.filter(function (s) { return cm >= s.h[0] && cm <= s.h[1]; });
    hits.sort(function (a, b) { return Math.abs(cm - (a.h[0] + a.h[1]) / 2) - Math.abs(cm - (b.h[0] + b.h[1]) / 2); });
    if (!hits.length) {
      var lo = sizes[0].h[0], hi = sizes[sizes.length - 1].h[1];
      return { hits: hits, bad: true, text: cm < lo
        ? 'This frame starts at ' + num(lo) + '. Nothing smaller is made for this bike.'
        : 'This frame tops out at ' + num(hi) + '. Message us and we will help you fit.' };
    }
    var best = hits[0], other = hits[1];
    if (!other) return { hits: hits, text: best.name + ' fits riders from ' + num(best.h[0]) + ' to ' + num(best.h[1]) + '.' };
    var pair = [best, other].sort(function (a, b) { return a.h[0] - b.h[0]; });
    return { hits: hits, text: 'You sit between ' + pair[0].name + ' and ' + pair[1].name + '. ' + best.name + ' is the closer fit.' };
  }

  /* one highlight block slides to the fitting row instead of rows toggling on and off */
  function moveHl(snap) {
    if (on < 0) { hl.style.opacity = '0'; return; }
    var row = rows[on], hidden = hl.style.opacity !== '1';
    if (snap || hidden) hl.style.transition = 'none';
    hl.style.height = row.offsetHeight + 'px';
    hl.style.transform = 'translateY(' + row.offsetTop + 'px)';
    void hl.offsetWidth;
    hl.style.transition = '';
    hl.style.opacity = '1';
  }
  function apply(flash) {
    var r = evaluate();
    on = r.hits[0] ? sizes.indexOf(r.hits[0]) : -1;
    rows.forEach(function (li, i) { li.classList.toggle('is-on', i === on); });
    moveHl(false);
    note.textContent = r.text;
    note.classList.toggle('is-bad', !!r.bad);
    if (!calm) replay(note, 'is-swap');
    if (flash && on >= 0 && !calm) replay(seam, 'is-flash');
  }

  var hDD = DD(document.getElementById('pszH'), {
    label: 'Your height', options: heights(), value: '',
    onChange: function (v) { cm = +v || 0; apply(true); }
  });
  DD(document.getElementById('pszU'), {
    label: 'Unit', options: [{ v: 'cm', l: 'cm' }, { v: 'in', l: 'in' }], value: 'cm',
    onChange: function (v) {
      unitNow = v;
      var list = heights();
      hDD.set(list, nearest(list));
      labels(true);
      apply(false);
    }
  });
  window.addEventListener('resize', function () { moveHl(true); });
  labels(false);
})();
