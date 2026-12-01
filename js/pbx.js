/* battery story + component cards (tap + for details) */
(function () {
  var K = window.TeswayPDP;
  var bat = document.getElementById('pbtBox'), parts = document.getElementById('pptBox');
  if (!K || (!bat && !parts)) return;
  var svg = K.svg, img = ((K.p && K.p.img) || 'Images/hot/bike-dual') + '.webp';
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function onView(el, fn, t) {
    if (!('IntersectionObserver' in window)) return fn();
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      fn();
    }, { threshold: t || 0.35 });
    io.observe(el);
  }
  function count(b, ms, each) {
    var to = +b.dataset.to;
    if (calm) { b.textContent = to; if (each) each(to); return; }
    var t0 = performance.now();
    (function tick(now) {
      var k = Math.min(1, (now - t0) / ms), v = Math.round(to * (k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2));
      b.textContent = v;
      if (each) each(v);
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  }

  /* ---- battery ---- */
  if (bat) {
    var pts = [
      ['M8 11V7a4 4 0 1 1 8 0v4M6 11h12v9H6zM12 15v2', 'Removable in seconds', 'Turn the key, slide the pack out and charge it indoors.'],
      ['M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5', 'Charge anywhere', 'On or off the bike, 0 – 100% in about 6 hours.'],
      ['M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z', 'Sealed for weather', 'IPX6 battery and IP67 motor shrug off rain and spray.'],
      ['M20 12a8 8 0 1 1-2.3-5.6M20 4v4h-4', 'Built to last', 'Grade-A 21700 cells keep 80% capacity after 1,000 cycles.']
    ];
    var modes = [['Eco', 105], ['Tour', 82], ['Sport', 64], ['Boost', 48]];
    var cells = '';
    for (var c = 0; c < 10; c++) cells += '<i></i>';
    bat.innerHTML =
      '<div class="pbt__copy">' +
        '<p class="pbt__eye">Integrated battery</p>' +
        '<p class="pbt__big"><b>900</b><em>Wh</em></p>' +
        '<p class="pbt__lead">A down-tube pack sized for all-day rides, with the range to finish the loop and the smarts to tell you exactly how far is left.</p>' +
        '<ul class="pbt__pts">' + pts.map(function (p, i) {
          return '<li style="--k:' + i + '"><i>' + svg(p[0]) + '</i><div><strong>' + p[1] + '</strong><span>' + p[2] + '</span></div></li>';
        }).join('') + '</ul>' +
      '</div>' +
      '<div class="pbt__viz">' +
        '<div class="pbt__pack" aria-hidden="true"><div class="pbt__cells">' + cells + '</div><span class="pbt__cap"></span></div>' +
        '<p class="pbt__read"><b data-to="100">0</b><em>%</em><small>Full charge in 6 h · 42V 4A charger</small></p>' +
        '<div class="pbt__modes"><p>Range by assist mode</p><ul>' + modes.map(function (m, i) {
          return '<li style="--k:' + i + ';--v:' + (m[1] / modes[0][1]).toFixed(3) + '"><span>' + m[0] + '</span><i><s></s></i><b>' + m[1] + ' mi</b></li>';
        }).join('') + '</ul></div>' +
      '</div>';
    onView(bat, function () { bat.classList.add('is-in'); });
    onView(bat.querySelector('.pbt__viz'), function () {
      bat.classList.add('is-on');
      var lit = bat.querySelectorAll('.pbt__cells i');
      count(bat.querySelector('.pbt__read b'), 1800, function (v) {
        for (var j = 0; j < lit.length; j++) lit[j].classList.toggle('is-lit', v >= (j + 1) * 10);
      });
    }, 0.6);
  }

  /* ---- components ---- */
  if (parts) {
    /* [tag, title, line, crop x, crop y, zoom, notes, specs] */
    var list = [
      ['Drive', 'Ultra X mid-drive', '110 Nm, 120 Nm in BOOST', '56%', '62%', 2.4,
        ['A torque sensor reads every pedal stroke for natural assist.', 'BOOST adds 100 W on demand for steep climbs.'],
        [['Peak power', '750 W (850 W BOOST)'], ['Torque', '110 Nm'], ['Support', 'Up to 600%']]],
      ['Power', '900 Wh integrated pack', 'Removable and key-locked', '46%', '45%', 2,
        ['Hidden in the down tube, slides out in seconds.', 'Charges on or off the bike in about 6 hours.'],
        [['Capacity', '900 Wh'], ['Weight', '9.2 lbs'], ['Charger', '42V 4A']]],
      ['Cockpit', 'Touch top-tube display', 'Speed, range and GPS at a glance', '35%', '19%', 2.4,
        ['Bright touchscreen stays readable in direct sun.', '4G/GPS tracking and anti-theft alerts built in.'],
        [['Screen', 'Integrated touch'], ['Connectivity', '4G / GPS'], ['Modes', 'Eco to BOOST + AUTO']]],
      ['Ride', 'RockShox Psylo Gold fork', '150 mm of plush travel', '30%', '36%', 2.4,
        ['Soaks up roots and potholes without diving under braking.', 'Paired with a RockShox Deluxe Select+ rear shock.'],
        [['Travel', '150 mm'], ['Offset', '44 mm'], ['Rear shock', 'Deluxe Select+ 210x55']]],
      ['Shift', 'SRAM Eagle 70 Transmission', '12 speeds, 10 – 52T range', '66%', '66%', 2.8,
        ['Shifts cleanly under full motor load.', 'A wide 520% range covers steep climbs and fast flats.'],
        [['Speeds', '12'], ['Cassette', 'XS-1270 10-52T'], ['Chainring', '34T']]],
      ['Stop', 'SRAM DB8 Stealth brakes', 'Four-piston, 200 mm rotors', '33%', '17%', 2.8,
        ['Four-piston calipers stop a loaded bike with one finger.', '200 mm Centerline rotors stay cool on long descents.'],
        [['Type', 'Hydraulic 4-piston'], ['Rotors', '200 mm 6-bolt'], ['Front / rear', 'DB8 Stealth']]]
    ].slice(0, 3);
    var plus = svg('M12 5v14M5 12h14', 2);
    parts.innerHTML = list.map(function (d, i) {
      return '<li class="ppt__card" style="--i:' + i + '">' +
        '<div class="ppt__media"><img src="' + img + '" alt="' + d[1] + '" loading="lazy" decoding="async" style="--x:' + d[3] + ';--y:' + d[4] + ';--z:' + d[5] + '"></div>' +
        '<div class="ppt__info"><small>' + d[0] + '</small><h3>' + d[1] + '</h3><p>' + d[2] + '</p></div>' +
        '<div class="ppt__more" id="pptMore' + i + '" aria-hidden="true"><small>' + d[0] + '</small><h4>' + d[1] + '</h4>' +
          '<ul>' + d[6].map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>' +
          '<dl>' + d[7].map(function (s) { return '<div><dt>' + s[0] + '</dt><dd>' + s[1] + '</dd></div>'; }).join('') + '</dl></div>' +
        '<button class="ppt__plus" type="button" aria-expanded="false" aria-controls="pptMore' + i + '" aria-label="Show details: ' + d[1] + '">' + plus + '</button>' +
      '</li>';
    }).join('');

    var cards = parts.querySelectorAll('.ppt__card');
    function toggle(card, on) {
      card.classList.toggle('is-open', on);
      card.querySelector('.ppt__plus').setAttribute('aria-expanded', String(on));
      card.querySelector('.ppt__plus').setAttribute('aria-label', (on ? 'Hide details: ' : 'Show details: ') + card.querySelector('h3').textContent);
      card.querySelector('.ppt__more').setAttribute('aria-hidden', String(!on));
    }
    parts.addEventListener('click', function (e) {
      var b = e.target.closest('.ppt__plus');
      if (!b) return;
      var card = b.closest('.ppt__card'), on = !card.classList.contains('is-open');
      Array.prototype.forEach.call(cards, function (c) { if (c !== card && c.classList.contains('is-open')) toggle(c, false); });
      toggle(card, on);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      Array.prototype.forEach.call(cards, function (c) { if (c.classList.contains('is-open')) toggle(c, false); });
    });
    onView(parts, function () { parts.classList.add('is-on'); });
  }
})();
