/* ============================================================
   WEDDING CONFIGURATION — edit wedding details here.
   ------------------------------------------------------------
   Every piece of text marked with data-cfg="…" in index.html is
   filled in from this object when the page loads, so this file is
   the single source of truth. (index.html carries the same text
   as a no-JavaScript fallback.)

   NOTE: Open Graph / WhatsApp tags in the <head> of index.html
   cannot be set by JavaScript (link-preview crawlers don't run
   scripts). If you change the domain, title or description,
   also update the <head> of index.html — see README.md.
   ============================================================ */
window.WEDDING_CONFIG = {

  siteUrl: 'https://indukrishna-nithin.vercel.app/',

  couple: {
    /* name     → used everywhere on the site
       fullName → used only in the Our Families section */
    bride: { name: 'Indukrishna', fullName: 'Indukrishna I. S.' },
    groom: { name: 'Nithin', fullName: 'Nithin T. N.' }
  },

  wedding: {
    dateLong:  'Thursday, 21 January 2027',
    dateShort: '21 January 2027',
    dateDots:  '21 · 01 · 2027',
    reception: '10:30 AM',
    muhurtham: '11:45 AM – 12:10 PM',
    note:      'There will be no reception on the previous day.',
    /* Countdown target — ISO 8601 with the India offset (Asia/Kolkata, UTC+05:30) */
    countdownTarget: '2027-01-21T11:45:00+05:30'
  },

  venue: {
    name:         'Al Saj Convention Centre',
    addressLines: ['Nemom, Karakkamandapam', 'Thiruvananthapuram, Kerala'],
    mapUrl:       'https://www.google.com/maps/search/?api=1&query=Al+Saj+Convention+Centre+Nemom&query_place_id=ChIJhSyV8uK7BTsRhabYfH4D2ws'
  },

  families: {
    bride: {
      relation: 'Daughter of',
      parents: [
        { name: 'Smt. Indira Kumari E.', role: ['Senior Superintendent (Retd.)', 'Office of the Controller of Technical Examinations,', 'Kaimanam P.O., TVPM'] },
        { name: 'Sri. Sathiesh Kumar K. B.', role: ['Chief Technical Officer,', 'RGCB, Poojappura'] }
      ],
      address: ['Mangalam, Therannoor', 'Perumpazhuthoor P.O.', 'Neyyattinkara – 695126']
    },
    groom: {
      relation: 'Son of',
      parents: [ { name: 'Sri. Thankamany C.' }, { name: 'Smt. Nalini K.' } ],
      address: ['Maduthattuvila', 'Keezhkolla, Vattavila P.O.', 'Amaravila']
    }
  },

  contact: { phone: '+919447816870' },

  closing: { compliments: 'Aswajith, Anujith & Atulya' },

  /* Photos. Leave '' until the file exists: that card stays hidden.
     After adding a file, put its path here, e.g. 'assets/couple/bride.webp'.
     The Wedding Gallery section appears once any gallery photo is set. */
  media: {
    ourMoments: 'assets/couple/our-moments.webp',
    bride:    '',   // assets/couple/bride.webp
    groom:    '',   // assets/couple/groom.webp
    couple01: '',   // assets/couple/couple-01.webp
    couple02: '',   // assets/couple/couple-02.webp
    couple03: '',   // assets/couple/couple-03.webp
    venue:    ''    // assets/venue/venue.webp
  },

  /* Optional sections */
  sections: { colourCode: false },

  rsvp: {
    /* Paste the NEW couple's Google Apps Script Web App URL here (ends in /exec).
       Leave empty ('') and the form is shown as "not open yet"
       and will NOT pretend to accept responses. See README.md. */
    endpoint: 'https://script.google.com/macros/s/AKfycbwgrNlGwQvnJVF93zuQjzL9EFYbCy8Fotz1z4A3OepvaYcfb0x1FV0kCxWVbED5lNBnXQ/exec',
    maxGuests: 10
  },

  music: {
    /* Place the supplied track at this path. If the file is missing,
       the music button simply stays hidden. */
    src: 'assets/audio/wedding-song.mp3',
    volume: 0.45,          // 0–1 background level
    fadeInSeconds: 1,  
    fadeOutSeconds: 1.8,
    loop: true,            // gentle loop: fades out, short pause, fades back in from 0:00
    loopGapSeconds: 1.5
  }
};
