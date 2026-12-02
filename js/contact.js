/* ==== contact.js ==== */
(function () {
  var d = window.TESWAY_CONTACT;
  var box = document.getElementById('ccGroups');
  if (!d || !box) return;

  var mail = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></svg>';
  var copy = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5v-2a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2"/></svg>' +
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  var more = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 4 4 4-4 4M8 4l4 4-4 4"/></svg>';

  box.innerHTML = d.groups.map(function (g) {
    return '<div class="cc__grp"><h3 class="cc__gt reveal">' + g.title + '<small>' + g.note + '</small></h3>' +
      '<ul class="cc__grid">' + g.cards.map(function (c, i) {
        return '<li class="reveal" data-delay="' + Math.min(i % 2 + 1, 3) + '"><article class="cc__card">' +
          '<h4 class="cc__t">' + c.t + '</h4><p class="cc__d">' + c.d + '</p>' +
          '<div class="cc__mail"><span class="cc__ico">' + mail + '</span>' +
            '<a class="cc__addr" href="mailto:' + c.mail + '">' + c.mail + '</a>' +
            '<button class="cc__copy" type="button" data-mail="' + c.mail + '" aria-label="Copy ' + c.mail + '">' + copy + '</button></div>' +
          '<a class="cc__more" href="' + c.more[1] + '">' + c.more[0] + more + '</a></article></li>';
      }).join('') + '</ul></div>';
  }).join('');

  var toast = document.createElement('p');
  toast.className = 'cc__toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);
  var tToast = 0;
  var tBtn = 0;
  var lastBtn = null;

  function say(msg) {
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(tToast);
    tToast = setTimeout(function () { toast.classList.remove('is-on'); }, 2000);
  }
  function legacy(text) {
    return new Promise(function (ok, no) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      var done = false;
      try { done = document.execCommand('copy'); } catch (err) { done = false; }
      document.body.removeChild(ta);
      if (done) ok(); else no();
    });
  }
  function write(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacy(text); });
    }
    return legacy(text);
  }

  box.addEventListener('click', function (e) {
    var btn = e.target.closest('.cc__copy');
    if (!btn) return;
    var text = btn.getAttribute('data-mail');
    write(text).then(function () {
      if (lastBtn && lastBtn !== btn) lastBtn.classList.remove('is-copied');
      lastBtn = btn;
      btn.classList.add('is-copied');
      clearTimeout(tBtn);
      tBtn = setTimeout(function () { btn.classList.remove('is-copied'); }, 1800);
      say('Copied ' + text);
    }, function () { say('Copy failed, please select the address'); });
  });

  var fine = window.matchMedia('(hover: hover)');
  box.addEventListener('pointermove', function (e) {
    if (!fine.matches) return;
    var card = e.target.closest('.cc__card');
    if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left).toFixed(0) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top).toFixed(0) + 'px');
  });

  var banner = document.getElementById('cuBanner');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var ticking = false;
  function parallax() {
    ticking = false;
    var y = Math.min(window.scrollY * 0.12, 24);
    banner.style.setProperty('--cu-py', y.toFixed(1) + 'px');
  }
  if (banner) window.addEventListener('scroll', function () {
    if (ticking || calm.matches) return;
    ticking = true;
    requestAnimationFrame(parallax);
  }, { passive: true });
})();
