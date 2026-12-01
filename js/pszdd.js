/* custom dropdown: button + listbox, keyboard, typeahead, animated open and value swap */
window.TeswayDD = (function () {
  var all = [], uid = 0;
  var chev = '<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5 6 6.5 11 1.5"/></svg>';

  document.addEventListener('pointerdown', function (e) {
    all.forEach(function (d) { if (!d.root.contains(e.target)) d.close(); });
  });

  return function (root, cfg) {
    var id = 'dd' + (++uid);
    var opts = [], value = '', cur = -1, shown = null, buf = '', bufT = 0;

    root.classList.add('dd');
    root.innerHTML =
      '<button class="dd__btn" type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="' + id + '" aria-label="' + cfg.label + '">' +
        '<span class="dd__val"></span>' + chev + '</button>' +
      '<ul class="dd__list" id="' + id + '" role="listbox" aria-label="' + cfg.label + '"></ul>';
    var btn = root.querySelector('.dd__btn'), val = root.querySelector('.dd__val'), list = root.querySelector('.dd__list');

    function indexOf(v) {
      for (var i = 0; i < opts.length; i++) if (opts[i].v === v) return i;
      return -1;
    }
    function paint(animate) {
      var i = indexOf(value), text = i < 0 ? '' : opts[i].l;
      if (text === shown) return;
      shown = text;
      val.textContent = text;
      val.classList.toggle('is-empty', !value);
      if (!animate) return;
      val.classList.remove('is-swap');
      void val.offsetWidth;
      val.classList.add('is-swap');
    }
    function render() {
      list.innerHTML = opts.map(function (o, i) {
        return '<li role="option" id="' + id + '-' + i + '" data-i="' + i + '" aria-selected="' + (o.v === value) + '">' + o.l + '</li>';
      }).join('');
    }
    function mark(i, scroll) {
      var items = list.children;
      if (cur >= 0 && items[cur]) items[cur].classList.remove('is-act');
      cur = i;
      if (i < 0 || !items[i]) return btn.removeAttribute('aria-activedescendant');
      items[i].classList.add('is-act');
      btn.setAttribute('aria-activedescendant', items[i].id);
      if (!scroll) return;
      var top = items[i].offsetTop, bottom = top + items[i].offsetHeight;
      if (scroll === 'center') list.scrollTop = top - (list.clientHeight - items[i].offsetHeight) / 2;
      else if (top < list.scrollTop) list.scrollTop = top - 4;
      else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight + 4;
    }
    function open() {
      if (root.classList.contains('is-open')) return;
      api.closeOthers();
      root.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      mark(Math.max(0, indexOf(value)), 'center');
    }
    function close() {
      if (!root.classList.contains('is-open')) return;
      root.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      mark(-1);
    }
    function choose(i) {
      close();
      if (i < 0 || opts[i].v === value) return;
      value = opts[i].v;
      list.querySelectorAll('[aria-selected="true"]').forEach(function (li) { li.setAttribute('aria-selected', 'false'); });
      list.children[i].setAttribute('aria-selected', 'true');
      paint(true);
      cfg.onChange(value);
    }

    btn.addEventListener('click', function () {
      if (root.classList.contains('is-open')) close(); else open();
    });
    list.addEventListener('pointerdown', function (e) { e.preventDefault(); });
    list.addEventListener('click', function (e) {
      var li = e.target.closest('li');
      if (li) choose(+li.dataset.i);
    });
    list.addEventListener('pointermove', function (e) {
      var li = e.target.closest('li');
      if (li && +li.dataset.i !== cur) mark(+li.dataset.i);
    });
    btn.addEventListener('keydown', function (e) {
      var k = e.key, on = root.classList.contains('is-open'), last = opts.length - 1;
      if (k === 'ArrowDown' || k === 'ArrowUp') {
        e.preventDefault();
        if (!on) return open();
        mark(Math.min(last, Math.max(0, cur + (k === 'ArrowDown' ? 1 : -1))), 'near');
      } else if (k === 'Home' || k === 'End') {
        if (!on) return;
        e.preventDefault();
        mark(k === 'Home' ? 0 : last, 'near');
      } else if (k === 'Enter' || k === ' ') {
        e.preventDefault();
        if (on) choose(cur); else open();
      } else if (k === 'Escape') {
        if (on) { e.preventDefault(); close(); }
      } else if (k === 'Tab') {
        close();
      } else if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        buf += k.toLowerCase();
        clearTimeout(bufT);
        bufT = setTimeout(function () { buf = ''; }, 700);
        for (var i = 0; i < opts.length; i++) {
          if (String(opts[i].l).toLowerCase().indexOf(buf) === 0) {
            if (!on) open();
            mark(i, 'center');
            break;
          }
        }
      }
    });

    var api = {
      root: root,
      close: close,
      get: function () { return value; },
      closeOthers: function () { all.forEach(function (d) { if (d !== api) d.close(); }); },
      set: function (next, v) {
        opts = next;
        value = v;
        cur = -1;
        render();
        paint(shown !== null);
      }
    };
    all.push(api);
    api.set(cfg.options, cfg.value);
    return api;
  };
})();
