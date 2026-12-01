/* tech specs: key stats always visible, full table folds open */
(function () {
  var K = window.TeswayPDP, root = document.getElementById('specs');
  var box = document.getElementById('psxBox');
  if (!K || !root || !box) return;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var round = 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z';

  var stats = [
    [105, 'mi', 'Range'], [110, 'N·m', 'Motor torque'], [750, 'W', 'Peak power'],
    [900, 'Wh', 'Battery'], [6, 'h', 'Charge time'], [56, 'lbs', 'Weight (M)']
  ];
  /* [title, icon path, rows] */
  var groups = [
    ['General info', round + 'M12 11v5M12 8h.01', [
      ['Weight', '56 lbs (M) w/o pedals, tubes installed'], ['Total weight limit', '300 lbs'], ['Rider height', '5\'3" – 6\'1"'],
      ['Speed', 'Class 1 (Convertible to Class 3)'], ['Water resistance', 'Bike IPX6 · Motor IP67'], ['Range', 'Up to 105 miles'],
      ['Ideal use', 'Mountain biking, urban riding']]],
    ['eBike system', 'M13 3 4 14h7l-1 7 9-11h-7z', [
      ['Motor', 'TESWAY Ultra X'], ['Motor torque', '110 Nm (120 Nm in BOOST mode)'], ['Motor power', '750 W peak (850 W peak in BOOST mode)'],
      ['Support level percentage', '450% (600% in BOOST mode)'], ['Display', 'Integrated top tube display with touch screen'],
      ['Battery', '900 Wh integrated battery'], ['Battery weight', '9.2 lbs'], ['Charging time from 0% to 100%', '6 hours'],
      ['Charger', '42V 4A charger'], ['Smart features', 'Jump tracking, overrun, wheel lift control, 4G/GPS, anti-theft, touchscreen, BOOST mode and AUTO assist mode']]],
    ['Frameset', 'M5.5 17.5a3.5 3.5 0 1 0 0-.01M18.5 17.5a3.5 3.5 0 1 0 0-.01M5.5 17.5 9 9h6l3.5 8.5M9 9l3 8.5 3-8.5M8 6h3', [
      ['Frame', '6061 aluminum'], ['Fork', 'RockShox Psylo Gold 150mm (44mm offset)'], ['Shock', 'RockShox Deluxe Select+ (210x55)'],
      ['Rear spacing', '12x148mm'], ['Fork spacing', '15x110mm'], ['Frame style', 'Step-over']]],
    ['Drivetrain', 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1', [
      ['Rear derailleur', 'SRAM Eagle 70 Transmission (12-SPD)'], ['Shifter', 'SRAM Eagle 70 Transmission'], ['Chain', 'SRAM Eagle 70 Transmission'],
      ['Chainring', 'SRAM 34T'], ['Chainring BCD', '104'], ['Crankset', '6061 aluminum, ISIS splined, 160mm'],
      ['Chain guide', '32-24T compatible'], ['Pedals', '9/16" alloy platform'], ['Cassette', 'SRAM XS-1270 T-Type 10-52T']]],
    ['Brakes', round + 'M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 5.5v1M12 17.5v1M5.5 12h1M17.5 12h1', [
      ['Front brake', 'SRAM DB8 Stealth'], ['Rear brake', 'SRAM DB8 Stealth'],
      ['Front brake rotor', 'SRAM Centerline 200mm 6-bolt'], ['Rear brake rotor', 'SRAM Centerline 200mm 6-bolt']]],
    ['Wheelset', round + 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 3v6M12 15v6M3 12h6M15 12h6', [
      ['Front wheel', '29", double-wall aluminum, tubeless compatible, 32 hole'], ['Rear wheel', '29", double-wall aluminum, tubeless compatible, 32 hole'],
      ['Tires', 'Front: Maxxis Minion DHF 29x2.5" EXO (tubeless ready); Rear: Maxxis Minion DHR II 29x2.4" EXO (tubeless ready)'],
      ['Front tire', 'Maxxis Minion DHF 29x2.5" EXO (tubeless ready)'], ['Rear tire', 'Maxxis Minion DHR II 29x2.4" EXO (tubeless ready)']]],
    ['Cockpit', 'M3 8c3 0 4 3 9 3s6-3 9-3M12 11v9M9 20h6', [
      ['Saddle', 'Selle Royal SRX'], ['Seatpost', '31.6mm XFusion Manic dropper seatpost, S/M: 150mm, L/XL: 170mm'],
      ['Seatpost clamp', '34.9mm'], ['Stem', '50mm length, 35mm clamp'],
      ['Handlebars', 'Aluminum, 35mm clamp, S/M: 780mm width, 20mm rise, L/XL: 800mm width, 30mm rise, 5° upsweep, 7° backsweep'],
      ['Headset', 'ZS56 upper/lower'], ['Grips', 'TESWAY lock-on grips']]]
  ];
  var total = groups.reduce(function (n, g) { return n + g[2].length; }, 0);

  function groupHtml(g, i) {
    return '<div class="psx__group" style="--g:' + i + '"><h3><i>' + K.svg(g[1]) + '</i>' + g[0] + '<small>' + g[2].length + ' specs</small></h3><dl>' +
      g[2].map(function (r, k) { return '<div style="--k:' + k + '"><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl></div>';
  }

  box.innerHTML =
    '<ul class="psx__stats">' + stats.map(function (s, i) {
      return '<li style="--k:' + i + '"><b data-to="' + s[0] + '">0</b><em>' + s[1] + '</em><small>' + s[2] + '</small></li>';
    }).join('') + '</ul>' +
    '<div class="psx__fold" id="psxFold">' +
      '<div class="psx__body" id="psxBody" aria-hidden="true">' + groups.map(groupHtml).join('') + '</div>' +
      '<button class="psx__toggle" type="button" aria-expanded="false" aria-controls="psxBody">' +
        '<span class="psx__label"><b>View full specs</b><small>' + total + ' items · ' + groups.length + ' groups, from motor to brakes</small></span>' +
        '<i class="psx__ico">' + K.svg('M12 5v14M5 12h14', 2) + '</i></button>' +
    '</div>';

  var fold = document.getElementById('psxFold'), body = document.getElementById('psxBody');
  var btn = fold.querySelector('.psx__toggle'), label = btn.querySelector('b');

  function setOpen(on) {
    var from = body.offsetHeight, t0 = btn.getBoundingClientRect().top;
    box.classList.toggle('is-open', on);
    btn.setAttribute('aria-expanded', String(on));
    body.setAttribute('aria-hidden', String(!on));
    label.textContent = on ? 'Hide full specs' : 'View full specs';
    body.style.height = '';
    if (calm) { if (!on && t0 >= 0 && t0 < window.innerHeight) hold(t0); return; }
    body.style.transition = 'none';
    var to = body.offsetHeight;
    body.style.height = from + 'px';
    void body.offsetHeight;
    body.style.transition = '';
    body.style.height = to + 'px';
    if (!on) pin(t0);
  }
  body.addEventListener('transitionend', function (e) {
    if (e.target === body && e.propertyName === 'height') body.style.height = '';
  });
  /* while folding, scroll in lockstep so the toggle stays where it was tapped instead of the page jumping */
  function hold(t0) {
    var d = btn.getBoundingClientRect().top - t0;
    if (!d) return;
    var y = window.pageYOffset + d;
    if (window.TeswayScrollTo) window.TeswayScrollTo(y, false); else window.scrollTo({ top: y, behavior: 'instant' });
  }
  function pin(t0) {
    var html = document.documentElement, end = performance.now() + 760;
    var seen = t0 >= 0 && t0 < window.innerHeight;
    html.style.overflowAnchor = 'none';
    (function step(now) {
      if (seen) hold(t0);
      if (now < end) requestAnimationFrame(step); else html.style.overflowAnchor = '';
    })(performance.now());
  }  btn.addEventListener('click', function () { setOpen(!box.classList.contains('is-open')); });

  /* count the key stats up once they scroll into view */
  function count() {
    Array.prototype.forEach.call(box.querySelectorAll('.psx__stats b'), function (b) {
      var to = parseFloat(b.dataset.to), dp = (b.dataset.to.split('.')[1] || '').length;
      if (calm || !to) { b.textContent = b.dataset.to; return; }
      var t0 = performance.now();
      (function tick(now) {
        var k = Math.min(1, (now - t0) / 1300), e = 1 - Math.pow(1 - k, 3);
        b.textContent = (to * e).toFixed(dp);
        if (k < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      box.classList.add('is-seen');
      count();
      io.disconnect();
    }, { threshold: 0.4 });
    io.observe(box);
  } else { box.classList.add('is-seen'); count(); }
})();
