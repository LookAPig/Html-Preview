/* ==== contact-info.js ==== */
(function () {
  var d = window.TESWAY_CONTACT;
  var stepsEl = document.getElementById('ciSteps');
  var tipsEl = document.getElementById('ciTips');
  var hoursEl = document.getElementById('ciHours');
  var live = document.getElementById('cuLive');
  if (!d || !stepsEl || !tipsEl || !hoursEl) return;
  var H = d.hours;

  stepsEl.innerHTML = d.steps.map(function (s, i) {
    return '<li class="cinf__step"><span class="cinf__no"><span>0' + (i + 1) + '</span>' +
      '<svg viewBox="0 0 24 24" aria-hidden="true">' + s.ic + '</svg></span>' +
      '<h3>' + s.t + '</h3><p>' + s.d + '</p></li>';
  }).join('');

  tipsEl.innerHTML = d.tips.map(function (q, i) {
    return '<li class="faq__item">' +
      '<h3><button class="faq__q" type="button" aria-expanded="false" aria-controls="ci-a-' + i + '">' +
        '<span>' + q[0] + '</span><i class="faq__pm" aria-hidden="true"></i></button></h3>' +
      '<div class="faq__a" id="ci-a-' + i + '" role="region"><div><p>' + q[1] + '</p></div></div></li>';
  }).join('');

  var items = tipsEl.querySelectorAll('.faq__item');
  function toggle(el, open) {
    el.classList.toggle('is-open', open);
    el.querySelector('.faq__q').setAttribute('aria-expanded', String(open));
  }
  tipsEl.addEventListener('click', function (e) {
    var q = e.target.closest('.faq__q');
    if (!q) return;
    var el = q.closest('.faq__item');
    var open = !el.classList.contains('is-open');
    items.forEach(function (o) { toggle(o, o === el && open); });
  });
  toggle(items[0], true);

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function clock() {
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: H.tz, weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
    }).formatToParts(new Date());
    var o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    return { day: Math.max(0, H.names.indexOf(o.weekday)), min: Number(o.hour) * 60 + Number(o.minute) };
  }
  function status() {
    var t = clock();
    var open = H.days.indexOf(t.day) > -1 && t.min >= H.from * 60 && t.min < H.to * 60;
    var next = '';
    for (var k = 0; k < 8 && !open && !next; k++) {
      var day = (t.day + k) % 7;
      if (H.days.indexOf(day) > -1 && (k > 0 || t.min < H.from * 60)) {
        next = k === 0 ? 'today' : k === 1 ? 'tomorrow' : H.names[day];
      }
    }
    return { open: open, next: next, day: t.day };
  }

  var range = pad(H.from) + ':00 – ' + pad(H.to) + ':00';
  function paint() {
    var s = status();
    hoursEl.classList.toggle('is-on', s.open);
    hoursEl.innerHTML =
      '<p class="eyebrow eyebrow--dot">Support hours</p>' +
      '<p class="cinf__state"><i aria-hidden="true"></i>' + (s.open ? 'We’re <em>online</em>' : 'Back <em>' + s.next + '</em>') + '</p>' +
      '<p class="cinf__hint">' + (s.open
        ? 'A specialist is at the desk right now. Start a live chat for the fastest answer.'
        : 'Our team is offline. Leave a message and we reply within one business day.') + '</p>' +
      '<ul class="cinf__week" aria-label="Support days">' + H.names.map(function (n, i) {
        return '<li class="' + (H.days.indexOf(i) > -1 ? 'is-open' : '') + (i === s.day ? ' is-today' : '') + '">' + n.charAt(0) + '</li>';
      }).join('') + '</ul>' +
      '<p class="cinf__time">Mon – Fri · <b>' + range + '</b> (' + H.zone + ')</p>';
    if (!live) return;
    live.classList.toggle('is-on', s.open);
    live.querySelector('span').textContent = s.open ? 'Support online now' : 'Back ' + s.next;
  }
  paint();
  setInterval(paint, 60000);

  document.querySelectorAll('[data-chat]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var help = document.querySelector('.dock__help');
      if (!help) return;
      e.preventDefault();
      var dock = help.closest('.dock');
      if (dock.classList.contains('is-hide')) dock.querySelector('.dock__tab').click();
      if (help.getAttribute('aria-expanded') !== 'true') help.click();
    });
  });
})();
