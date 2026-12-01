/* accessory configurator under core features: one tab per use, each swaps the bike photo and offers a kit.
   img is a full-bike placeholder until each setup has its own render; hot is the + position in % of the photo. */
(function () {
  var bike = 'Images/bike-dual.jpg';
  var opts = [
    {
      tab: 'Young Passenger', img: bike, alt: 'X1 Dual-Drive with a child seat', hot: [27, 38],
      icon: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM9.5 10.5h.01M14.5 10.5h.01M9.5 14.5c1.4 1.2 3.6 1.2 5 0M10.5 4.2c.4 1.3 2.6 1.3 3 0',
      stats: ['Ages 1–6', '5-point harness', 'Fits the rear rack'],
      product: {
        id: 'acc-child', name: 'Child seat kit', variant: 'Ages 1–6 · Up to 48 lbs', price: 149,
        text: 'A padded, high-back seat that clicks onto the rear rack. Kids sit snug while you ride, and it lifts off in seconds.',
        points: ['5-point harness with one-hand buckle', 'Adjustable footrests that grow with them', 'Spoke guards keep little feet safe']
      }
    },
    {
      tab: 'Passenger', img: bike, alt: 'X1 Dual-Drive set up for a passenger', hot: [29, 40],
      icon: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.5 19c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5M16 5.2a3 3 0 0 1 0 5.6M17.5 14.7c1.6.6 2.6 2 3 4.3',
      stats: ['400 lbs max payload', '176 lbs rear rack'],
      product: {
        id: 'acc-seat', name: 'Rear passenger kit', variant: 'Seat pad · Footpegs · Grab bar', price: 119,
        text: 'Turn the rear rack into a comfy second seat. A thick pad, fold-out pegs and a grab bar make two-up rides easy.',
        points: ['Weatherproof memory-foam pad', 'Fold-away aluminum footpegs', 'Rated for adult passengers']
      }
    },
    {
      tab: 'Default', img: bike, alt: 'X1 Dual-Drive with no accessories', hot: null,
      icon: 'M5.5 17.5a3 3 0 1 0 0-.01M18.5 17.5a3 3 0 1 0 0-.01M5.5 17.5 9 10h6l3.5 7.5M9 10l3 7.5 3-7.5M8 7h3',
      stats: ['400 lbs max payload', '105 mi range'],
      product: null
    },
    {
      tab: 'Grocery', img: bike, alt: 'X1 Dual-Drive with a front basket and panniers', hot: [72, 33],
      icon: 'M4 9h16l-1.5 10h-13zM8 9l3-5M16 9l-3-5M9 13v3M12 13v3M15 13v3',
      stats: ['66 lbs front basket', '2 × 24 L panniers'],
      product: {
        id: 'acc-basket', name: 'Grocery kit', variant: 'Front basket · 2 × panniers', price: 99,
        text: 'A steel front basket plus two waterproof panniers carry a full weekly shop without a backpack.',
        points: ['Basket mounts to the head tube, not the bars', 'Quick-release waterproof panniers', 'Reflective trim for evening runs']
      }
    },
    {
      tab: 'Commuting', img: bike, alt: 'X1 Dual-Drive set up for commuting', hot: [66, 22],
      icon: 'M4 8h16v11H4zM9 8V5.5h6V8M4 13h16M11 13v2h2v-2',
      stats: ['Laptop pannier', 'Phone mount', 'Fenders'],
      product: {
        id: 'acc-commute', name: 'Commuter kit', variant: 'Pannier · Phone mount · Fenders', price: 89,
        text: 'Everything for the daily ride to work: a padded laptop pannier, a locking phone mount and full fenders.',
        points: ['Fits laptops up to 16 inches', 'Vibration-damped phone mount', 'Full-length fenders stay quiet']
      }
    },
    {
      tab: 'Pet', img: bike, alt: 'X1 Dual-Drive with a pet carrier', hot: [28, 40],
      icon: 'M12 20c-3 0-5-1.5-5-3.5S9.5 12 12 12s5 2.5 5 4.5-2 3.5-5 3.5zM6.5 11a1.6 2 0 1 0 0-.01M17.5 11a1.6 2 0 1 0 0-.01M9.5 7a1.6 2 0 1 0 0-.01M14.5 7a1.6 2 0 1 0 0-.01',
      stats: ['Pets up to 22 lbs', 'Ventilated mesh', 'Leash clip'],
      product: {
        id: 'acc-pet', name: 'Pet carrier', variant: 'Up to 22 lbs · Ventilated', price: 129,
        text: 'A rack-mounted carrier with mesh walls and a soft floor, so small dogs and cats can come along for the ride.',
        points: ['Breathable mesh on three sides', 'Built-in safety leash clip', 'Folds flat when not in use']
      }
    },
    {
      tab: 'Adventure Ready', img: bike, alt: 'X1 Dual-Drive set up for adventure', hot: [30, 42],
      icon: 'M3 8h15v8H3zM18 10.5h2.5v3H18M6 11v2M9 11v2M12 11v2',
      stats: ['+60 mi range', '45 L top box'],
      product: {
        id: 'acc-adv', name: 'Adventure kit', variant: 'Top box · Spare battery', price: 199,
        text: 'A lockable 45 L top box and a mount for a second battery, for long weekends far from a charger.',
        points: ['Doubles your range with a spare pack', 'Lockable, waterproof top box', 'Rated for gravel and forest roads']
      }
    }
  ];

  window.TESWAY_PACC = { start: 2, options: opts, cta: { label: 'Choose Your Bike', href: '#top' } };

  window.TESWAY_CART_EXTRA = opts.filter(function (o) { return o.product; }).map(function (o) {
    var p = o.product;
    return { id: p.id, name: p.name, variant: p.variant, price: p.price, icon: '<path d="' + o.icon + '"/>' };
  });
})();
