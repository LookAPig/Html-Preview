/* product videos: assembly guides + creator reviews (click to play, never autoplay) */
(function () {
  var box = document.getElementById('pvdBox');
  if (!box) return;
  var SRC = 'Images/hero.mp4';
  var ico = window.TESWAY_PF = window.TESWAY_PF || {
    youtube: { label: 'YouTube', svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4.5" fill="currentColor"/><path d="M10 9.2v5.6l4.8-2.8z" fill="#FFF"/></svg>' },
    tiktok: { label: 'TikTok', svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14.5 3h2.7c.3 2 1.6 3.4 3.8 3.6v2.8c-1.4 0-2.7-.4-3.8-1.1v6.3a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v2.9a2.8 2.8 0 1 0 2 2.6z"/></svg>' },
    instagram: { label: 'Instagram', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/></svg>' },
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };

  /* ---- data ---- */
  var FULL = {
    name: 'Full assembly', tag: 'Assembly', title: 'Full bike assembly: from the box to your first ride', dur: '12:40',
    poster: 'Images/story-delivery.jpg',
    desc: 'Your bike ships 90% assembled. Follow along step by step and be riding in about 20 minutes, with only the tools in the box.',
    chapters: [['00:00', 'Unbox and check the parts'], ['02:10', 'Handlebar and display'], ['05:40', 'Front wheel and fender'], ['08:50', 'Pedals and seat'], ['11:20', 'Tire pressure and first ride']]
  };
  var FIX = [
    ['Pedals: left and right thread explained', 'Images/hero-desktop.jpg', '02:35'],
    ['Motor and hub wheel installation', 'Images/hero-trail.jpg', '06:48'],
    ['Front wheel and thru-axle: remove and refit', 'Images/scenes/scene-fishing.jpg', '04:12'],
    ['Handlebar, stem and display setup', 'Images/story-camp.jpg', '04:20'],
    ['Battery: remove, install and first charge', 'Images/hero-family.jpg', '03:15'],
    ['Brake pads and lever adjustment', 'Images/story-family.jpg', '05:02']
  ].map(function (v) { return { name: 'After-sales installs', tag: 'After-sales', title: v[0], poster: v[1], dur: v[2], by: 'TESWAY Support', note: 'How-to guide' }; });
  var KOL = [
    ['Electric Bike Report', 'youtube', 'Long-term review: 1,000 miles on the TESWAY X1', 'Images/hero-trail.jpg', '18:42', '384K'],
    ['Trail Dad Mike', 'youtube', 'Unboxing and build: how long did it really take?', 'Images/story-delivery.jpg', '14:20', '162K'],
    ['Rides with Rae', 'tiktok', 'POV: my weekday commute on the TESWAY X1', 'Images/story-camp.jpg', '00:58', '2.4M'],
    ['Gear Ranch', 'instagram', 'Farm chores, but make it electric: X1 Cargo', 'Images/scenes/scene-farm.jpg', '03:40', '312K'],
    ['Urban Volt', 'youtube', 'City commute showdown: e-bike vs car vs subway', 'Images/hero-desktop.jpg', '14:46', '133K'],
    ['E-Bike Escape', 'tiktok', 'Climbing a 30 degree gravel wall on two motors', 'Images/scenes/scene-hunting.jpg', '00:52', '910K']
  ].map(function (v) { return { name: v[0], pf: v[1], tag: ico[v[1]].label, svg: ico[v[1]].svg, title: v[2], poster: v[3], dur: v[4], by: v[0], note: v[5] + ' views' }; });

  var tabs = [
    { id: 'install', label: 'Assembly guides', list: [FULL].concat(FIX) },
    { id: 'kol', label: 'Creator reviews', list: KOL }
  ];
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cur = -1, timer = 0;

  /* ---- markup ---- */
  function card(v, i, k) {
    return '<button class="cr__card pvd__card" type="button" data-i="' + i + '" style="--k:' + k + '" aria-label="Play: ' + v.title + '">' +
      '<span class="cr__thumb"><img src="' + v.poster + '" alt="" loading="lazy" decoding="async">' +
        '<span class="cr__tag">' + (v.svg || '') + v.tag + '</span>' +
        '<span class="cr__play">' + ico.play + '</span><span class="cr__dur">' + v.dur + '</span></span>' +
      '<span class="cr__info"><strong>' + v.title + '</strong><small><b>' + v.by + '</b> · ' + v.note + '</small></span></button>';
  }
  function sub(n, title, count) {
    return '<h3 class="pvd__sub"><span>' + n + '</span>' + title + '<small>' + count + '</small></h3>';
  }
  function installHtml() {
    var chap = FULL.chapters.map(function (c) { return '<li><time>' + c[0] + '</time><span>' + c[1] + '</span></li>'; }).join('');
    return sub('01', 'Whole-bike assembly', '1 video') +
      '<div class="pvd__feat">' +
        '<button class="cr__card pvd__big" type="button" data-i="0" style="--k:0" aria-label="Play: ' + FULL.title + '">' +
          '<span class="cr__thumb"><img src="' + FULL.poster + '" alt="" loading="lazy" decoding="async">' +
            '<span class="cr__tag">' + FULL.tag + '</span><span class="cr__play">' + ico.play + '</span><span class="cr__dur">' + FULL.dur + '</span></span></button>' +
        '<div class="pvd__txt"><p class="eyebrow eyebrow--dot">Step by step</p><h4>' + FULL.title + '</h4><p>' + FULL.desc + '</p>' +
          '<ol class="pvd__chap" aria-label="Chapters">' + chap + '</ol>' +
          '<button class="hbtn pvd__watch" type="button" data-i="0">Play the guide</button></div>' +
      '</div>' +
      sub('02', 'Common after-sales installs', FIX.length + ' videos') +
      '<div class="pvd__grid">' + FIX.map(function (v, k) { return card(v, k + 1, k); }).join('') + '</div>';
  }
  function kolHtml() {
    return sub('01', 'Creator reviews', KOL.length + ' videos') +
      '<div class="pvd__grid">' + KOL.map(function (v, k) { return card(v, k, k); }).join('') + '</div>';
  }

  box.innerHTML =
    '<div class="pvd__tabs" role="tablist" aria-label="Video type">' + tabs.map(function (t, i) {
      return '<button class="blog__cat pvd__tab" type="button" role="tab" aria-controls="pvdPanel" data-t="' + i + '" aria-selected="false">' + t.label + '<small>' + t.list.length + '</small></button>';
    }).join('') + '</div>' +
    '<div class="pvd__panel" id="pvdPanel" role="tabpanel" aria-live="polite"></div>';
  var panel = document.getElementById('pvdPanel');
  var btns = Array.prototype.slice.call(box.querySelectorAll('.pvd__tab'));

  function render(i) {
    cur = i;
    panel.innerHTML = i === 0 ? installHtml() : kolHtml();
    panel.classList.remove('is-out');
    if (!calm) { panel.classList.remove('is-in'); void panel.offsetWidth; panel.classList.add('is-in'); }
  }
  function pick(i) {
    if (i === cur) return;
    btns.forEach(function (b, k) {
      b.classList.toggle('is-on', k === i);
      b.setAttribute('aria-selected', String(k === i));
    });
    clearTimeout(timer);
    if (cur < 0 || calm) { render(i); return; }
    cur = i;
    panel.classList.add('is-out');
    timer = setTimeout(function () { render(i); }, 260);
  }

  box.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : null;
    if (!t) return;
    var tab = t.closest('.pvd__tab'), go = t.closest('[data-i]');
    if (tab) return pick(+tab.dataset.t);
    if (!go || !window.TeswayPlayer) return;
    var list = tabs[cur].list.map(function (v) {
      return { name: v.name, pf: v.pf, title: v.title, poster: v.poster, src: SRC };
    });
    window.TeswayPlayer.open({ list: list, at: +go.dataset.i });
  });

  pick(0);
})();
