/* accessory configurator under core features: one tab per use, each swaps the bike photo and offers a kit.
   Bikes are built by tools/acc_build.py; the rider line-art sits on top of every bike. hot is the + position in % of the photo. */
(function () {
  var opts = [
    {
      tab: 'Default', img: 'Images/acc/bike-default.webp', alt: 'E-bike with rear rack, no accessories', hot: null,
      icon: 'M5.5 17.5a3 3 0 1 0 0-.01M18.5 17.5a3 3 0 1 0 0-.01M5.5 17.5 9 10h6l3.5 7.5M9 10l3 7.5 3-7.5M8 7h3',
      stats: ['500 lbs max payload', '176 lbs rear rack'],
      product: null
    },
    {
      tab: 'Pet', img: 'Images/acc/bike-pet.webp', alt: 'E-bike with a pet carrier on the rear rack', hot: [26, 50],
      icon: 'M12 20c-3 0-5-1.5-5-3.5S9.5 12 12 12s5 2.5 5 4.5-2 3.5-5 3.5zM6.5 11a1.6 2 0 1 0 0-.01M17.5 11a1.6 2 0 1 0 0-.01M9.5 7a1.6 2 0 1 0 0-.01M14.5 7a1.6 2 0 1 0 0-.01',
      stats: ['500 lbs max payload', '176 lbs rear rack', 'Pets up to 22 lbs'],
      product: {
        id: 'acc-pet', name: 'Pet carrier', variant: 'Up to 22 lbs · Ventilated', price: 129,
        text: 'A rack-mounted carrier with mesh walls and a soft floor, so small dogs and cats can come along for the ride.',
        points: ['Breathable mesh on three sides', 'Built-in safety leash clip', 'Folds flat when not in use']
      }
    }
  ];

  window.TESWAY_PACC = {
    start: 0, options: opts,
    rider: { src: 'Images/acc/rider.webp', alt: '' },
    cta: { label: 'Choose Your Bike', href: '#top' }
  };

  window.TESWAY_CART_EXTRA = opts.filter(function (o) { return o.product; }).map(function (o) {
    var p = o.product;
    return { id: p.id, name: p.name, variant: p.variant, price: p.price, icon: '<path d="' + o.icon + '"/>' };
  });
})();
