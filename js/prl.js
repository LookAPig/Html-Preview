/* key features: pinned horizontal rail, vertical scroll slides the cards left (progress --p from launch-scrub.js) */
(function () {
  var K = window.TeswayPDP, N = window.TESWAY_PDP_BUY, S = window.TeswayScrub;
  var track = document.getElementById('prlTrack');
  if (!K || !N || !N.fx || !S || !track) return;
  var p = K.p, sec = track.closest('.prl'), shift = 0, cards = [], lefts = [], widths = [];
  var pics = [K.shots[1], K.shots[2], { src: 'Images/hero-trail.jpg', alt: 'Riding the ' + p.name + ' off-road' }, K.shots[3]];
  var pad = function (i) { return (i < 9 ? '0' : '') + (i + 1); };
  track.innerHTML = '<header class="prl__intro"><p class="eyebrow">Why the ' + p.name + '</p>' +
      '<h2><span><span>Built to</span></span><span><em>go far</em></span></h2>' +
      '<p class="prl__sub">' + p.line + '</p><p class="prl__hint"><i></i>Keep scrolling</p></header>' +
    N.fx(p, K.x).map(function (f, i) { var s = pics[i % pics.length];
      return '<article class="prl__card"><div class="prl__pic"><img src="' + s.src + '" alt="' + s.alt + '" loading="lazy" decoding="async">' +
        '<p class="prl__stat"><b>' + f.stat[0] + '</b><small>' + f.stat[1] + '</small><span>' + f.stat[2] + '</span></p></div>' +
        '<p class="prl__no">' + pad(i) + '<span>' + f.name + '</span></p><h3>' + f.t + '</h3><p class="prl__txt">' + f.d + '</p></article>';
    }).join('') +
    '<a class="prl__card prl__cta" href="#specs"><span>See every spec</span>' + K.svg('M5 12h14M13 6l6 6-6 6', 2) + '</a>';
  track.insertAdjacentHTML('afterend', '<div class="prl__bar" aria-hidden="true"><i></i></div>');
  cards = [].slice.call(track.querySelectorAll('.prl__card'));

  /* per card: --q = centre offset from viewport centre (-1…1), --in = 0 → 1 while its left edge travels from the right edge to mid-screen */
  function frame(v) {
    var vw = innerWidth, x = v * shift;
    cards.forEach(function (c, i) {
      var l = lefts[i] - x, q = (l + widths[i] / 2 - vw / 2) / vw;
      var e = Math.min(1, Math.max(0, (vw - l) / (vw * .5)));
      c.style.setProperty('--q', Math.max(-1, Math.min(1, q)).toFixed(3));
      c.style.setProperty('--in', e.toFixed(3));
    });
  }
  function measure() {
    shift = Math.max(0, track.scrollWidth - innerWidth);
    sec.style.setProperty('--shift', shift);
    sec.style.height = (shift + S.vh() * 1.2) + 'px';
    lefts = cards.map(function (c) { return c.offsetLeft; });
    widths = cards.map(function (c) { return c.offsetWidth; });
    frame(parseFloat(sec.style.getPropertyValue('--p')) || 0);
  }
  S.on(sec, frame);
  S.resize(measure);
  measure();

  if (!('IntersectionObserver' in window)) { sec.classList.add('is-in'); return; }
  var io = new IntersectionObserver(function (es) {
    if (!es[0].isIntersecting) return;
    sec.classList.add('is-in');
    io.disconnect();
  }, { threshold: .35 });
  io.observe(track.firstElementChild);
})();
