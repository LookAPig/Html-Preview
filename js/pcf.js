/* core features: tabbed photo / looping clip with copy, autoplay progress, swipe and keyboard */
(function () {
  var data = window.TESWAY_PCF, box = document.getElementById('pcfBox');
  if (!data || !box) return;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hover = window.matchMedia('(hover: hover)').matches;
  var n = data.length, cur = -1, inView = false, hovering = false, copyT = 0;

  function svg(d, w) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 1.8) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
  }
  var play = '<svg class="pcf__ip" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>';
  var pause = '<svg class="pcf__ia" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>';
  function pad(v) { return (v < 10 ? '0' : '') + v; }

  function media(f, i) {
    var m = f.media, video = m.type === 'video';
    return '<figure class="pcf__m' + (video ? ' is-video' : '') + '" data-i="' + i + '" aria-hidden="true">' +
      (video
        ? '<video muted loop playsinline preload="none" poster="' + m.poster + '" data-src="' + m.src + '" aria-label="' + f.title + '"></video>' +
          '<button class="pcf__vbtn" type="button" tabindex="-1" aria-label="Pause video">' + pause + play + '</button>' +
          '<span class="pcf__tag">' + play + 'Video</span>'
        : '<img src="' + m.src + '" alt="' + f.title + '"' + (m.pos ? ' style="object-position:' + m.pos + '"' : '') + (i ? ' loading="lazy"' : '') + ' decoding="async">') +
      '<figcaption class="pcf__stat"><b>' + f.stat[0] + '<em>' + f.stat[1] + '</em></b><small>' + f.stat[2] + '</small></figcaption></figure>';
  }
  function copy(f, i) {
    return '<p class="pcf__no" style="--k:0"><b>' + pad(i + 1) + '</b> / ' + pad(n) + '</p>' +
      '<h3 style="--k:1">' + f.title + '</h3><p class="pcf__txt" style="--k:2">' + f.text + '</p>' +
      '<ul class="pcf__pts">' + f.points.map(function (p, k) {
        return '<li style="--k:' + (k + 3) + '"><i>' + svg('M6 12.5l4 4 8-9', 2.4) + '</i>' + p + '</li>';
      }).join('') + '</ul>';
  }

  box.innerHTML =
    '<div class="pcf__tabs" role="tablist" aria-label="Core features">' + data.map(function (f, i) {
      return '<button class="blog__cat pvd__tab pcf__tab" type="button" role="tab" id="pcfTab' + i + '" data-t="' + i + '" aria-controls="pcfStage" aria-selected="false" tabindex="-1">' +
        svg(f.icon) + f.tab + '</button>';
    }).join('') + '</div>' +
    '<div class="pcf__body">' +
      '<div class="pcf__stage" id="pcfStage" role="tabpanel">' + data.map(media).join('') + '</div>' +
      '<div class="pcf__side"><div class="pcf__copy" aria-live="polite"></div>' +
        '<div class="pcf__ctrl"><div class="pcf__segs">' + data.map(function (f, i) {
          return '<button class="pcf__seg" type="button" data-t="' + i + '" aria-label="Show ' + f.tab + '"><span><i></i></span></button>';
        }).join('') + '</div>' +
        '<span class="pcf__arr"><button class="arw" type="button" data-dir="-1" aria-label="Previous feature"><span>&#8592;</span></button>' +
        '<button class="arw" type="button" data-dir="1" aria-label="Next feature"><span>&#8594;</span></button></span></div>' +
      '</div></div>';

  var tabs = box.querySelector('.pcf__tabs'), tabBtns = box.querySelectorAll('.pcf__tab');
  var stage = box.querySelector('.pcf__stage'), figs = box.querySelectorAll('.pcf__m');
  var copyEl = box.querySelector('.pcf__copy'), segs = box.querySelectorAll('.pcf__seg');
  if (calm) box.classList.add('is-manual');

  /* clips play only while their tab is showing and the module is on screen */
  function syncVideo() {
    figs.forEach(function (fig, i) {
      var v = fig.querySelector('video');
      if (!v) return;
      if (i === cur && inView && !fig.classList.contains('is-paused')) {
        if (!v.src) v.src = v.dataset.src;
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      } else v.pause();
    });
  }
  function syncPause() {
    box.classList.toggle('is-paused', !inView || hovering || document.hidden);
  }
  function setCopy(i, animate) {
    clearTimeout(copyT);
    function swap() {
      copyEl.innerHTML = copy(data[i], i);
      copyEl.classList.remove('is-out', 'is-in');
      if (animate && !calm) { void copyEl.offsetWidth; copyEl.classList.add('is-in'); }
    }
    if (!animate || calm) return swap();
    copyEl.classList.add('is-out');
    copyT = setTimeout(swap, 180);
  }

  function go(i, user) {
    i = (i + n) % n;
    if (user) box.classList.add('is-manual');
    if (i === cur) return;
    var first = cur < 0;
    cur = i;
    tabBtns.forEach(function (b, k) {
      b.classList.toggle('is-on', k === i);
      b.setAttribute('aria-selected', String(k === i));
      b.tabIndex = k === i ? 0 : -1;
    });
    stage.setAttribute('aria-labelledby', 'pcfTab' + i);
    figs.forEach(function (fig, k) {
      fig.classList.toggle('is-on', k === i);
      fig.classList.toggle('is-l', k < i);
      fig.setAttribute('aria-hidden', String(k !== i));
      var vb = fig.querySelector('.pcf__vbtn');
      if (vb) vb.tabIndex = k === i ? 0 : -1;
    });
    segs.forEach(function (s, k) {
      s.classList.toggle('is-on', k === i);
      s.classList.toggle('is-done', k < i);
      if (k === i) s.setAttribute('aria-current', 'true'); else s.removeAttribute('aria-current');
    });
    setCopy(i, !first);
    syncVideo();
    var b = tabBtns[i], left = b.offsetLeft - (tabs.clientWidth - b.offsetWidth) / 2;
    if (tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: left, behavior: calm || first ? 'auto' : 'smooth' });
  }

  box.addEventListener('click', function (e) {
    var t = e.target.closest('[data-t], [data-dir], .pcf__vbtn');
    if (!t) return;
    if (t.classList.contains('pcf__vbtn')) {
      var fig = t.closest('.pcf__m'), off = fig.classList.toggle('is-paused');
      t.setAttribute('aria-label', off ? 'Play video' : 'Pause video');
      box.classList.add('is-manual');
      return syncVideo();
    }
    go(t.dataset.dir ? cur + +t.dataset.dir : +t.dataset.t, true);
  });
  tabs.addEventListener('keydown', function (e) {
    var map = { ArrowRight: cur + 1, ArrowLeft: cur - 1, Home: 0, End: n - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    go(map[e.key], true);
    tabBtns[cur].focus({ preventScroll: true });
  });

  /* autoplay: the active segment's fill animation is the timer */
  box.querySelector('.pcf__segs').addEventListener('animationend', function (e) {
    if (e.animationName === 'pcf-fill' && !box.classList.contains('is-manual')) go(cur + 1);
  });
  if (hover) {
    box.addEventListener('mouseenter', function () { hovering = true; syncPause(); });
    box.addEventListener('mouseleave', function () { hovering = false; syncPause(); });
  }
  document.addEventListener('visibilitychange', syncPause);

  /* swipe the photo left or right on touch screens */
  var sx = 0, sy = 0, sid = null;
  stage.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' || e.target.closest('.pcf__vbtn')) return;
    sx = e.clientX; sy = e.clientY; sid = e.pointerId;
  });
  stage.addEventListener('pointerup', function (e) {
    if (e.pointerId !== sid) return;
    sid = null;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) go(cur + (dx < 0 ? 1 : -1), true);
  });
  stage.addEventListener('pointercancel', function () { sid = null; });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      inView = es[0].isIntersecting;
      syncPause();
      syncVideo();
    }, { threshold: 0.35 }).observe(box);
  } else inView = true;
  syncPause();
  go(0);
})();
