/* rider reviews: score panel + photo review list (filter, sort, pagination, lightbox) */
(function () {
  var K = window.TeswayPDP, N = window.TESWAY_PDP_BUY;
  var sum = document.getElementById('prwSum'), box = document.getElementById('prwBox');
  if (!K || !N || !sum || !box) return;
  var p = K.p, D = K.D, stars = K.stars, PER = 6;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var svg = function (d, w) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 1.8) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
  };
  var ico = {
    check: svg('M6 12.5l4 4 8-9', 2.6),
    like: svg('M7 10.5V20H4v-9.5zM7 10.5l3.6-6.3a1.6 1.6 0 0 1 3 .9V9h5.1a1.8 1.8 0 0 1 1.8 2.1l-1.1 6.4A2.5 2.5 0 0 1 17 19.5H7'),
    down: svg('M6 9l6 6 6-6', 2),
    close: svg('M6 6l12 12M18 6L6 18', 2)
  };
  var sub = document.getElementById('prwSub');
  if (sub) sub.textContent = p.reviews + ' verified riders on the ' + p.name + '.';

  /* ---- score panel ---- */
  sum.innerHTML =
    '<div class="prw__score"><b data-to="' + p.rate.toFixed(1) + '">0.0</b>' +
      '<span>' + stars(p.rate) + '<small>Based on ' + p.reviews + ' reviews</small></span></div>' +
    '<ul class="prw__dist">' + D.dist.map(function (v, i) {
      return '<li style="--k:' + i + '"><span>' + (5 - i) + '</span><i style="--w:' + v + '%"><i></i></i><small>' + v + '%</small></li>';
    }).join('') + '</ul>' +
    '<ul class="prw__facts">' + N.facts.map(function (f) {
      return '<li><b data-to="' + f[0] + '">0</b>' + (f[1] ? '<em>' + f[1] + '</em>' : '') + '<small>' + f[2] + '</small></li>';
    }).join('') + '</ul>' +
    '<a class="hbtn prw__write" href="#reviews">Write a review</a>';
  function count() {
    Array.prototype.forEach.call(sum.querySelectorAll('b[data-to]'), function (b) {
      var to = parseFloat(b.dataset.to), dp = (b.dataset.to.split('.')[1] || '').length;
      if (calm) { b.textContent = b.dataset.to; return; }
      var t0 = performance.now();
      (function tick(now) {
        var k = Math.min(1, (now - t0) / 1400), e = 1 - Math.pow(1 - k, 3);
        b.textContent = (to * e).toFixed(dp);
        if (k < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      sum.classList.add('is-on');
      count();
      io.disconnect();
    }, { threshold: 0.35 });
    io.observe(sum);
  } else { sum.classList.add('is-on'); count(); }

  /* ---- list state ---- */
  var all = N.rv.map(function (r, i) {
    var o = {}, k;
    for (k in r) o[k] = r[k];
    o.i = i;
    o.ts = Date.parse(r.d) || 0;
    return o;
  });
  var filters = [
    ['all', 'All', function () { return true; }],
    ['pic', 'With photos', function (r) { return r.img.length > 0; }],
    ['five', '5 stars', function (r) { return r.r === 5; }],
    ['low', '4 stars & below', function (r) { return r.r <= 4; }]
  ];
  var sorts = [
    ['pic', 'Pictures first', function (a, b) { return (b.img.length > 0) - (a.img.length > 0) || b.ts - a.ts; }],
    ['new', 'Newest', function (a, b) { return b.ts - a.ts; }],
    ['high', 'Highest rating', function (a, b) { return b.r - a.r || b.ts - a.ts; }],
    ['low', 'Lowest rating', function (a, b) { return a.r - b.r || b.ts - a.ts; }],
    ['help', 'Most helpful', function (a, b) { return b.h - a.h; }]
  ];
  var st = { f: 0, s: 0, page: 1 }, liked = {}, view = [], timer = 0;

  box.innerHTML =
    '<div class="prw__bar">' +
      '<div class="prw__chips" role="group" aria-label="Filter reviews">' + filters.map(function (f, i) {
        var n = all.filter(f[2]).length;
        return '<button class="blog__cat prw__chip" type="button" data-f="' + i + '" aria-pressed="false">' + f[1] + '<small>' + n + '</small></button>';
      }).join('') + '</div>' +
      '<label class="prw__sort"><span>Sort by</span><select id="prwSort">' + sorts.map(function (s, i) {
        return '<option value="' + i + '">' + s[1] + '</option>';
      }).join('') + '</select>' + ico.down + '</label>' +
    '</div>' +
    '<ol class="prw__list" id="prwList" aria-live="polite"></ol>' +
    '<nav class="prw__pager" id="prwPager" aria-label="Review pages"></nav>';
  var list = document.getElementById('prwList'), pager = document.getElementById('prwPager');
  var chips = Array.prototype.slice.call(box.querySelectorAll('.prw__chip'));

  function pics(r) {
    var n = r.img.length;
    if (!n) return '';
    return '<div class="rv__pics rv__pics--' + Math.min(n, 3) + '">' + r.img.slice(0, 3).map(function (src, k) {
      return '<button class="rv__pic" type="button" data-r="' + r.i + '" data-k="' + k + '" aria-label="View photo ' + (k + 1) + ' of ' + n + ' from ' + r.n + '">' +
        '<img src="' + src + '" alt="" loading="lazy" decoding="async">' +
        (k === 2 && n > 3 ? '<span class="rv__n">+' + (n - 3) + '</span>' : '') + '</button>';
    }).join('') + '</div>';
  }
  function card(r, k) {
    return '<li class="rvw' + (r.img.length ? '' : ' rvw--np') + '" style="--k:' + k + '"><article>' + pics(r) +
      '<div class="rv__who"><i class="rv__av' + (r.i % 3 === 0 ? ' is-volt' : '') + '">' + r.n.charAt(0) + '</i>' +
        '<div class="rv__meta"><b>' + r.n + '<em class="rv__ok">' + ico.check + 'Verified</em></b>' +
        '<span class="rv__rate">' + stars(r.r) + '<time>' + r.d + '</time></span></div></div>' +
      '<div class="rv__body"><h3><span>' + r.t + '</span></h3>' +
        '<div class="rv__text"><p>' + r.x + '</p></div>' +
        '<button class="rv__more" type="button" aria-expanded="false" hidden><span>Read more</span></button>' +
        '<div class="rv__foot"><p class="rv__tag"><i>' + r.use + '</i><span>' + r.c + '</span></p>' +
          '<button class="rv__like" type="button" data-r="' + r.i + '" aria-pressed="' + !!liked[r.i] + '">' + ico.like + '<span>Helpful</span><b>' + (r.h + (liked[r.i] ? 1 : 0)) + '</b></button></div>' +
      '</div></article></li>';
  }
  function windowed(pages, cur) {
    var out = [], i;
    for (i = 1; i <= pages; i++) if (i === 1 || i === pages || Math.abs(i - cur) <= 1) out.push(i);
    return out.reduce(function (a, n, k) { if (k && n - out[k - 1] > 1) a.push(0); a.push(n); return a; }, []);
  }
  function measure() {
    Array.prototype.forEach.call(list.querySelectorAll('.rv__text'), function (t) {
      var more = t.parentNode.querySelector('.rv__more');
      var long = t.firstChild.offsetHeight > parseFloat(getComputedStyle(t).lineHeight) * 3 + 2;
      t.classList.toggle('is-long', long);
      more.hidden = !long;
    });
  }
  function render() {
    var f = filters[st.f][2], s = sorts[st.s][2];
    view = all.filter(f).sort(s);
    var pages = Math.max(1, Math.ceil(view.length / PER));
    st.page = Math.min(st.page, pages);
    var from = (st.page - 1) * PER, items = view.slice(from, from + PER);
    list.innerHTML = items.length ? items.map(card).join('') : '<li class="prw__empty">No reviews match this filter yet.</li>';
    chips.forEach(function (c, i) {
      c.classList.toggle('is-on', i === st.f);
      c.setAttribute('aria-pressed', String(i === st.f));
    });
    pager.innerHTML = view.length
      ? '<p class="prw__range" aria-live="polite">Showing <b>' + (from + 1) + '–' + (from + items.length) + '</b> of ' + view.length + ' reviews</p>' +
        (pages > 1 ? '<div class="prw__pages"><button class="arw" type="button" data-go="' + (st.page - 1) + '" aria-label="Previous page"' + (st.page === 1 ? ' disabled' : '') + '><span>&#8592;</span></button>' +
          windowed(pages, st.page).map(function (n) {
            return n ? '<button class="blog__cat prw__pg' + (n === st.page ? ' is-on' : '') + '" type="button" data-go="' + n + '" aria-label="Page ' + n + '"' + (n === st.page ? ' aria-current="page"' : '') + '>' + n + '</button>' : '<span class="prw__gap" aria-hidden="true">…</span>';
          }).join('') +
          '<button class="arw" type="button" data-go="' + (st.page + 1) + '" aria-label="Next page"' + (st.page === pages ? ' disabled' : '') + '><span>&#8594;</span></button></div>' : '')
      : '';
    list.classList.remove('is-out');
    measure();
  }
  function toList() {
    var nav = document.getElementById('nav'), bar = document.getElementById('psub');
    var top = (nav ? nav.offsetHeight : 0) + (bar ? bar.offsetHeight : 0) + 24;
    var r = box.getBoundingClientRect();
    if (r.top >= top) return;
    var y = r.top + window.pageYOffset - top;
    if (window.TeswayScrollTo) window.TeswayScrollTo(y, true); else window.scrollTo({ top: y, behavior: 'smooth' });
  }
  function change(fn, scroll) {
    fn();
    clearTimeout(timer);
    if (calm) { render(); if (scroll) toList(); return; }
    list.classList.add('is-out');
    if (scroll) toList();
    timer = setTimeout(render, 220);
  }

  box.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : null;
    if (!t) return;
    var chip = t.closest('.prw__chip'), go = t.closest('[data-go]'), more = t.closest('.rv__more'),
      like = t.closest('.rv__like'), pic = t.closest('.rv__pic');
    if (chip && +chip.dataset.f !== st.f) change(function () { st.f = +chip.dataset.f; st.page = 1; });
    else if (go && !go.disabled) change(function () { st.page = +go.dataset.go; }, true);
    else if (more) {
      var tx = more.parentNode.querySelector('.rv__text'), open = !tx.classList.contains('is-open');
      tx.classList.toggle('is-open', open);
      tx.style.maxHeight = open ? tx.firstChild.offsetHeight + 'px' : '';
      more.setAttribute('aria-expanded', String(open));
      more.firstChild.textContent = open ? 'Show less' : 'Read more';
    } else if (like) {
      var id = +like.dataset.r, on = !liked[id], r = all[id];
      liked[id] = on;
      like.setAttribute('aria-pressed', String(on));
      like.querySelector('b').textContent = r.h + (on ? 1 : 0);
      like.classList.remove('is-pop');
      void like.offsetWidth;
      if (on) like.classList.add('is-pop');
    } else if (pic) openBox(all[+pic.dataset.r], +pic.dataset.k);
  });
  box.querySelector('#prwSort').addEventListener('change', function () {
    var v = +this.value;
    change(function () { st.s = v; st.page = 1; });
  });
  window.addEventListener('resize', function () {
    clearTimeout(measure.t);
    measure.t = setTimeout(function () {
      Array.prototype.forEach.call(list.querySelectorAll('.rv__text.is-open'), function (t) { t.style.maxHeight = t.firstChild.offsetHeight + 'px'; });
      measure();
    }, 150);
  });

  /* ---- photo lightbox (vmodal look) ---- */
  var lb = document.createElement('div');
  lb.className = 'vmodal rvl';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-hidden', 'true');
  lb.setAttribute('aria-label', 'Review photos');
  lb.innerHTML =
    '<div class="vmodal__panel"><div class="vmodal__top">' +
      '<div class="vmodal__txt"><p class="eyebrow eyebrow--dot"></p><strong></strong></div>' +
      '<div class="vmodal__nav"><button class="arw" type="button" data-dir="-1" aria-label="Previous photo"><span>&#8592;</span></button>' +
        '<span class="vmodal__count" aria-live="polite"></span>' +
        '<button class="arw" type="button" data-dir="1" aria-label="Next photo"><span>&#8594;</span></button></div>' +
      '<button class="vmodal__close" type="button" aria-label="Close photos">' + ico.close + '</button></div>' +
    '<div class="vmodal__media"><img alt=""></div></div>';
  document.body.appendChild(lb);
  var lbImg = lb.querySelector('img'), lbMedia = lb.querySelector('.vmodal__media'), lbTxt = lb.querySelector('.vmodal__txt'),
    lbCount = lb.querySelector('.vmodal__count'), lbArw = lb.querySelectorAll('.arw'), lbX = lb.querySelector('.vmodal__close');
  var cur = null, at = 0, back = null, swapT = 0;

  function lbSync() {
    lbCount.innerHTML = '<b>' + (at + 1) + '</b> / ' + cur.img.length;
    lbArw[0].disabled = at === 0;
    lbArw[1].disabled = at === cur.img.length - 1;
  }
  function openBox(r, k) {
    back = document.activeElement;
    cur = r;
    at = k;
    lb.querySelector('.vmodal__txt p').textContent = r.n + ' · ' + r.r + '/5';
    lb.querySelector('.vmodal__txt strong').textContent = r.t;
    lb.classList.toggle('has-list', r.img.length > 1);
    lbImg.src = r.img[k];
    lbMedia.classList.remove('is-out');
    lbSync();
    lb.setAttribute('aria-hidden', 'false');
    lb.classList.add('is-on');
    document.body.style.overflow = 'hidden';
    lbX.focus({ preventScroll: true });
  }
  function closeBox() {
    if (!lb.classList.contains('is-on')) return;
    lb.classList.remove('is-on');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    clearTimeout(swapT);
    if (back) back.focus({ preventScroll: true });
  }
  function step(dir) {
    var k = at + dir;
    if (!cur || k < 0 || k >= cur.img.length) return;
    at = k;
    lbSync();
    lbTxt.style.setProperty('--dir', dir);
    lbTxt.classList.remove('is-swap');
    void lbTxt.offsetWidth;
    lbTxt.classList.add('is-swap');
    lbMedia.classList.add('is-out');
    clearTimeout(swapT);
    swapT = setTimeout(function () { lbImg.src = cur.img[at]; lbMedia.classList.remove('is-out'); }, calm ? 0 : 220);
  }
  lbArw.forEach(function (b) { b.addEventListener('click', function () { step(+b.dataset.dir); }); });
  lbX.addEventListener('click', closeBox);
  lb.addEventListener('click', function (e) { if (e.target === lb) closeBox(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('is-on')) return;
    if (e.key === 'Escape') closeBox();
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); step(e.key === 'ArrowLeft' ? -1 : 1); }
  });

  render();
})();
