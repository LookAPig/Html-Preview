/* ==== contact-data.js ==== */
window.TESWAY_CONTACT = {
  groups: [
    {
      title: 'For Customers',
      note: 'Riders & owners',
      cards: [
        { t: 'Customer Support', d: 'Product questions, setup help and troubleshooting.', mail: 'support@tesway.com', more: ['Learn more', '#info'] },
        { t: 'Orders & Shipping', d: 'Track a delivery, change an address or start a return.', mail: 'orders@tesway.com', more: ['Learn more', '#info'] },
        { t: 'Warranty & Service', d: 'Claims, spare parts and certified repair partners.', mail: 'service@tesway.com', more: ['Learn more', '#info'] },
        { t: 'Test Rides & Dealers', d: 'Find a dealer near you and book a test ride.', mail: 'dealers@tesway.com', more: ['Learn more', 'collection.html'] }
      ]
    },
    {
      title: 'For Business',
      note: 'Partners & press',
      cards: [
        { t: 'Business Cooperation', d: 'Distribution, retail and brand partnerships.', mail: 'partners@tesway.com', more: ['Learn more', 'about-us.html'] },
        { t: 'Commercial & Fleet', d: 'Delivery, rental and fleet programs at scale.', mail: 'fleet@tesway.com', more: ['Learn more', 'collection.html'] },
        { t: 'Press & Media', d: 'Review bikes, interviews and brand assets.', mail: 'press@tesway.com', more: ['Learn more', 'about-us.html'] },
        { t: 'Creators & Affiliates', d: 'Collabs, ambassadors and the affiliate program.', mail: 'creators@tesway.com', more: ['Learn more', 'about-us.html'] }
      ]
    }
  ],
  steps: [
    { t: 'Send your message', d: 'Pick the channel that fits and add your order or frame number so we skip the back-and-forth.', ic: '<path d="M4 6.5h16v11H4z"/><path d="m4.5 7 7.5 6 7.5-6"/>' },
    { t: 'We confirm in 24h', d: 'You get a case ID and a named specialist within one business day.', ic: '<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>' },
    { t: 'We solve it', d: 'Most cases are closed within three days, with updates at every step.', ic: '<path d="m5 12.5 4.5 4.5L19 7.5"/>' }
  ],
  tips: [
    ['What should I include in my message?', 'Your order number or frame serial, the bike model, a short description of the issue and, if possible, a photo or short video. It helps us answer on the first reply.'],
    ['How do I make a warranty claim?', 'Email Warranty & Service with your proof of purchase and photos of the part. Every TESWAY comes with a 2-year warranty and we ship replacement parts free of charge.'],
    ['Where is my order?', 'Use the tracking link in your shipping email, or write to Orders & Shipping with your order number. Most bikes arrive within 5 to 10 business days.'],
    ['Can I talk to someone by phone or chat?', 'Yes. Use the live chat button during support hours for the fastest answer. Outside those hours, email us and we reply the next business day.']
  ],
  hours: {
    tz: 'Asia/Shanghai',
    zone: 'GMT+8',
    names: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    days: [0, 1, 2, 3, 4],
    from: 9,
    to: 18
  }
};
