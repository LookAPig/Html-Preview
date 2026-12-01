/* accessory configurator: pick a use, the bike photo swaps, tap + (or the active tab) to add the kit */
(function () {
  var data = window.TESWAY_PACC, box = document.getElementById('paccBox');
  if (!data || !box) return;
  var opts = data.options, n = opts.length, cur = -1;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function svg(d, w) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 1.8) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
  }
  function money(v) {
    var view = window.TeswayCartView;
    return view ? view.money(v) : '$' + v.toLocaleString('en-US');
  }
  var plus = svg('M12 6v12M6 12h12', 2.2);

  box.innerHTML =
    '<div class="pacc__card">' +
      '<div class="pacc__tabs" role="tablist" aria-label="Accessory setups">' + opts.map(function (o, i) {
        return '<button class="pacc__tab" type="button" role="tab" id="paccTab' + i + '" data-i="' + i + '" aria-controls="paccStage" aria-selected="false" tabindex="-1">' +
          '<span>' + o.tab + '</span>' + svg(o.icon) + '</button>';
      }).join('') + '</div>' +
      '<div class="pacc__stage" id="paccStage" role="tabpanel">' +
        '<div class="pacc__pic">' + opts.map(function (o, i) {
          return '<img src="' + o.img + '" alt="' + o.alt + '" data-i="' + i + '" loading="lazy" decoding="async">';
        }).join('') +
          (data.rider ? '<img class="pacc__rider" src="' + data.rider.src + '" alt="' + data.rider.alt + '" loading="lazy" decoding="async">' : '') +
          '<button class="pacc__hot" type="button" data-open hidden>' + plus + '</button>' +
        '</div>' +
        '<button class="pacc__chip" type="button" data-open hidden></button>' +
      '</div>' +
    '</div>' +
    '<div class="pacc__foot">' +
      '<ul class="pacc__stats" aria-live="polite"></ul>' +
      '<a class="hbtn hbtn--line pacc__more" href="' + data.cta.href + '">' + data.cta.label + svg('M9 6l6 6-6 6', 2) + '</a>' +
    '</div>';

  var tabs = box.querySelector('.pacc__tabs'), tabBtns = box.querySelectorAll('.pacc__tab');
  var stage = box.querySelector('.pacc__stage'), imgs = box.querySelectorAll('.pacc__pic img[data-i]');
  var hot = box.querySelector('.pacc__hot'), chip = box.querySelector('.pacc__chip');
  var stats = box.querySelector('.pacc__stats');

  function replay(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  function go(i, user) {
    i = (i + n) % n;
    if (i === cur) return;
    var first = cur < 0, o = opts[i], p = o.product;
    cur = i;
    tabBtns.forEach(function (b, k) {
      b.classList.toggle('is-on', k === i);
      b.setAttribute('aria-selected', String(k === i));
      b.tabIndex = k === i ? 0 : -1;
    });
    stage.setAttribute('aria-labelledby', 'paccTab' + i);
    imgs.forEach(function (img, k) { img.classList.toggle('is-on', k === i); });
    hot.hidden = chip.hidden = !p;
    if (p) {
      hot.style.left = o.hot[0] + '%';
      hot.style.top = o.hot[1] + '%';
      hot.setAttribute('aria-label', 'Add ' + p.name + ' to cart');
      chip.setAttribute('aria-label', 'View ' + p.name + ', ' + money(p.price));
      chip.innerHTML = '<b>' + p.name + '</b><em>' + money(p.price) + '</em><i>' + plus + '</i>';
      if (!calm) { replay(hot, 'is-pop'); replay(chip, 'is-pop'); }
    }
    stats.innerHTML = o.stats.map(function (s) { return '<li>' + s + '</li>'; }).join('');
    if (user && !calm) replay(stage, 'is-swap');
    var b = tabBtns[i];
    if (tabs.scrollWidth > tabs.clientWidth) {
      tabs.scrollTo({ left: b.offsetLeft - (tabs.clientWidth - b.offsetWidth) / 2, behavior: calm || first ? 'auto' : 'smooth' });
    }
  }

  function open() {
    var o = opts[cur];
    if (o && o.product && window.TeswayPaccPop) window.TeswayPaccPop.open(o);
  }

  box.addEventListener('click', function (e) {
    var t = e.target.closest('.pacc__tab, [data-open]');
    if (!t) return;
    if (t.hasAttribute('data-open')) return open();
    var i = +t.dataset.i;
    if (i === cur) open(); else go(i, true);
  });

  tabs.addEventListener('keydown', function (e) {
    var map = { ArrowRight: cur + 1, ArrowDown: cur + 1, ArrowLeft: cur - 1, ArrowUp: cur - 1, Home: 0, End: n - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    go(map[e.key], true);
    tabBtns[cur].focus({ preventScroll: true });
  });

  go(data.start || 0);
})();
