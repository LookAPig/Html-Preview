/* accessory quick-add: bottom sheet on phones, centered card on wide screens; adds the kit to the cart */
(function () {
  var body = document.body, root = null, item = null, qty = 1, back = null, doneT = 0;

  function svg(d, w) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 1.8) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
  }
  var ico = {
    x: svg('M6 6l12 12M18 6 6 18'),
    minus: svg('M6 12h12', 2),
    plus: svg('M12 6v12M6 12h12', 2),
    check: svg('M6 12.5l4 4 8-9', 2.4),
    cart: svg('M3.8 5.2h2l2 9.4h10l1.7-6.6H8.4M10 17.6h.01M16.4 17.6h.01', 2)
  };
  function money(v) {
    var view = window.TeswayCartView;
    return view ? view.money(v) : '$' + v.toLocaleString('en-US');
  }
  function $(s) { return root.querySelector(s); }

  function build() {
    root = document.createElement('div');
    root.className = 'pacp';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-labelledby', 'pacpTitle');
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = '<div class="pacp__scrim" data-close></div><div class="pacp__panel">' +
      '<button class="pacp__x" type="button" data-close aria-label="Close">' + ico.x + '</button>' +
      '<div class="pacp__body"></div></div>';
    body.appendChild(root);
    root.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
  }

  function render() {
    var p = item.product;
    $('.pacp__body').innerHTML =
      '<div class="pacp__scroll">' +
        '<figure class="pacp__pic"><img src="' + item.img + '" alt="' + item.alt + '" decoding="async"></figure>' +
        '<div class="pacp__info"><p class="pacp__eye">' + item.tab + ' setup</p>' +
          '<h3 id="pacpTitle">' + p.name + '</h3><p class="pacp__var">' + p.variant + '</p>' +
          '<p class="pacp__price">' + money(p.price) + '</p><p class="pacp__txt">' + p.text + '</p>' +
          '<ul class="pacp__pts">' + p.points.map(function (t) { return '<li><i>' + ico.check + '</i>' + t + '</li>'; }).join('') + '</ul>' +
        '</div>' +
      '</div>' +
      '<div class="pacp__foot">' +
        '<div class="pacp__qty" role="group" aria-label="Quantity">' +
          '<button type="button" data-q="-1" aria-label="Decrease">' + ico.minus + '</button>' +
          '<output aria-live="polite"></output>' +
          '<button type="button" data-q="1" aria-label="Increase">' + ico.plus + '</button>' +
        '</div>' +
        '<button class="hbtn pacp__add" type="button" data-add>' + ico.cart + '<span>Add to cart</span><b></b></button>' +
      '</div>';
    sync();
  }

  function sync() {
    $('.pacp__qty output').textContent = qty;
    $('[data-q="-1"]').disabled = qty <= 1;
    $('.pacp__add b').textContent = money(item.product.price * qty);
  }

  function add() {
    var btn = $('.pacp__add');
    if (btn.classList.contains('is-done')) return;
    if (window.TeswayCart) window.TeswayCart.add(item.product.id, qty);
    btn.classList.add('is-done');
    btn.querySelector('span').textContent = 'Added';
    doneT = setTimeout(function () {
      close();
      if (window.TeswayCart) setTimeout(window.TeswayCart.open, 320);
    }, 650);
  }

  function onClick(e) {
    var t = e.target.closest('[data-close], [data-q], [data-add]');
    if (!t) return;
    if (t.hasAttribute('data-close')) close();
    else if (t.hasAttribute('data-q')) { qty = Math.max(1, Math.min(9, qty + +t.dataset.q)); sync(); }
    else add();
  }

  function onKey(e) {
    if (!root.classList.contains('is-on')) return;
    if (e.key === 'Escape') return close();
    if (e.key !== 'Tab') return;
    var f = root.querySelectorAll('.pacp__panel button:not([disabled])');
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function open(o) {
    if (!o || !o.product) return;
    if (!root) build();
    clearTimeout(doneT);
    item = o;
    qty = 1;
    render();
    back = document.activeElement;
    root.setAttribute('aria-hidden', 'false');
    root.classList.add('is-on');
    body.style.overflow = 'hidden';
    setTimeout(function () { $('.pacp__x').focus({ preventScroll: true }); }, 60);
  }

  function close() {
    if (!root || !root.classList.contains('is-on')) return;
    clearTimeout(doneT);
    root.classList.remove('is-on');
    root.setAttribute('aria-hidden', 'true');
    body.style.overflow = '';
    if (back) back.focus({ preventScroll: true });
  }

  window.TeswayPaccPop = { open: open, close: close };
})();
