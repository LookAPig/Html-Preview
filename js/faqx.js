/* faq with categories: shared by product.html and collection.html */
window.TeswayFAQ = (function () {
  var defaults = [
    { k: 'ship', name: 'Shipping', q: [
      ['How long does delivery take?', 'Most orders ship within 48 hours from our local warehouse and arrive in 3–7 business days. You get a tracking link the moment your bike leaves us.'],
      ['Is shipping really free?', 'Yes. Every TESWAY ebike ships free to the contiguous US. Alaska, Hawaii and Canada ship at a flat rate shown at checkout.'],
      ['How much assembly is needed?', 'Your bike arrives 90% assembled. Fit the handlebar, front wheel and pedals in about 20 minutes with the included tools, or follow our video guide.'],
      ['Can I change my delivery address?', 'Contact us before your order ships and we will update it. We cannot deliver to PO boxes or freight forwarders.']
    ] },
    { k: 'battery', name: 'Battery & range', q: [
      ['How far can I ride on one charge?', 'Up to 160 km on our Dual-Drive and Cargo models in Eco mode. Real range depends on rider weight, terrain, wind and assist level.'],
      ['How long does the battery take to charge?', 'A full charge takes 5–6 hours with the standard charger, or about 3 hours with the 4A fast charger. The battery is removable, so you can charge it indoors.'],
      ['Can I ride in the rain?', 'Yes. The battery and electronics are IPX6 sealed against heavy rain and spray. Just avoid pressure washers and riding through deep water.']
    ] },
    { k: 'ride', name: 'Riding', q: [
      ['Which bike is right for me?', 'Take our two-minute Ride finder quiz, or compare models side by side. Our crew can also recommend a bike based on your commute and height.'],
      ['Do I need a license?', 'In most US states no license or registration is needed for Class 1–3 ebikes. Check your local rules before riding on public roads.']
    ] },
    { k: 'care', name: 'Warranty & returns', q: [
      ['What does the warranty cover?', 'Two years on the frame, motor, battery and electronics against manufacturing defects. Wear parts like tires, brake pads and chains are not covered.'],
      ['What is your return policy?', 'Ride it for 30 days. If it is not the one, send it back in its original box for a full refund. We even arrange the pickup.']
    ] },
    { k: 'pay', name: 'Payment', q: [
      ['Can I pay monthly?', 'Pay over 6, 12 or 24 months with Klarna or Affirm at checkout. Plans start from 0% APR for eligible customers.'],
      ['Which payment methods do you accept?', 'Visa, Mastercard, Amex, PayPal, Apple Pay, Google Pay, Shop Pay and Klarna. Every checkout is encrypted.']
    ] }
  ];

  function mount(data) {
    var cats = document.getElementById('pfqCats'), list = document.getElementById('pfqList');
    if (!data || !data.length || !cats || !list) return;
    var on = -1, timer = 0;
    cats.innerHTML = data.map(function (c, i) {
      return '<button class="blog__cat pfq__cat" type="button" role="tab" id="pfqTab' + i + '" aria-controls="pfqList" aria-selected="false" data-i="' + i + '">' +
        '<span>' + c.name + '</span><small>' + c.q.length + '</small></button>';
    }).join('');
    var tabs = Array.prototype.slice.call(cats.querySelectorAll('.pfq__cat'));

    function toggle(el, open) {
      el.classList.toggle('is-open', open);
      el.querySelector('.faq__q').setAttribute('aria-expanded', String(open));
    }
    function render() {
      var c = data[on];
      list.setAttribute('aria-labelledby', 'pfqTab' + on);
      list.innerHTML = c.q.map(function (q, i) {
        var id = 'pfq-' + c.k + '-' + i;
        return '<li class="faq__item" style="--k:' + i + '">' +
          '<h3><button class="faq__q" type="button" aria-expanded="false" aria-controls="' + id + '">' +
            '<span>' + q[0] + '</span><i class="faq__pm" aria-hidden="true"></i></button></h3>' +
          '<div class="faq__a" id="' + id + '" role="region"><div><p>' + q[1] + '</p></div></div></li>';
      }).join('');
      toggle(list.firstChild, true);
      list.classList.remove('is-out');
    }
    function go(i, focus) {
      i = (i + data.length) % data.length;
      if (i === on) return;
      var first = on < 0;
      on = i;
      tabs.forEach(function (t, k) {
        t.classList.toggle('is-on', k === i);
        t.setAttribute('aria-selected', String(k === i));
        t.tabIndex = k === i ? 0 : -1;
      });
      if (focus) tabs[i].focus();
      clearTimeout(timer);
      if (first) return render();
      list.classList.add('is-out');
      timer = setTimeout(render, 220);
    }

    cats.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('.pfq__cat') : null;
      if (t) go(+t.dataset.i);
    });
    cats.addEventListener('keydown', function (e) {
      var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      go(on + step, true);
    });
    list.addEventListener('click', function (e) {
      var q = e.target.closest ? e.target.closest('.faq__q') : null;
      if (!q) return;
      var el = q.closest('.faq__item'), open = !el.classList.contains('is-open');
      Array.prototype.forEach.call(list.children, function (o) { toggle(o, o === el && open); });
    });
    go(0);

    var chat = document.querySelector('.pfq [data-chat]');
    if (chat) chat.addEventListener('click', function (e) {
      var help = document.querySelector('.dock__help');
      if (!help) return;
      e.preventDefault();
      e.stopPropagation();
      var dock = help.closest('.dock');
      if (dock.classList.contains('is-hide')) dock.querySelector('.dock__tab').click();
      if (help.getAttribute('aria-expanded') !== 'true') help.click();
    });
  }

  if (document.querySelector('.pfq[data-faqx="auto"]')) mount(defaults);
  return { mount: mount, defaults: defaults };
})();
