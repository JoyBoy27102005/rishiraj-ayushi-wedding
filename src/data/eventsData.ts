export interface WeddingEvent {
  id: string;
  themeClass: string;
  title: string;
  shortDateTime: string;
  fullDateTime: string;
  isoDateTime: string;
  timeSuffix?: string;
  summary: string;
  heroImage: string;
  heroImage960: string;
  traditionTitle: string;
  whatHappens: string;
  whyItMatters: string;
  quotes: [string, string];
  venue: {
    name: string;
    address?: string;
    mapsUrl: string;
    qrSvg: string;
    qrAlt: string;
  };
}

export interface VenuePin {
  id: 'home' | 'wedding' | 'reception' | 'garba';
  label: string;
  venueName: string;
  address?: string;
  mapsUrl: string;
  xPercent: number;
  yPercent: number;
  spriteOffsetPercent: number;
}

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: 'ganesh-pooja',
    themeClass: 'theme-ganesh-pooja',
    title: 'Ganesh Pooja',
    shortDateTime: 'Fri, 12 Feb · 8:00 AM IST',
    fullDateTime: 'Friday, 12 February 2027 · 8:00 AM IST',
    isoDateTime: '2027-02-12T08:00:00+05:30',
    summary: 'Join us at home as we ask Lord Ganesh for blessings to begin the wedding celebrations.',
    heroImage: '/assets/events/event-ganesh-pooja.webp',
    heroImage960: '/assets/events/event-ganesh-pooja-960.webp',
    traditionTitle: 'The first blessing',
    whatHappens:
      'The wedding celebrations begin with prayers to Lord Ganesh. A lit diya, flowers and offerings are often part of the pooja as family gathers to pray together.',
    whyItMatters:
      'Lord Ganesh is traditionally invoked at auspicious beginnings as the remover of obstacles. This quiet gathering is a way to ask for blessings for the celebrations ahead and for the couple’s life together.',
    quotes: [
      '“May the first light of this wedding fall on a clear path ahead.”',
      '“Before the music begins, we take a moment to give thanks.”',
    ],
    venue: {
      name: '7th Devalaya Bunglows',
      address: 'Near Old Nagarpalika Office, Chandkheda, Ahmedabad 382424',
      mapsUrl: 'https://maps.app.goo.gl/BFkHxsKFs2TqZyaV8',
      qrSvg: '/assets/maps/map-home.svg',
      qrAlt: 'Google Maps QR code for 7th Devalaya Bunglows',
    },
  },
  {
    id: 'mameru',
    themeClass: 'theme-mameru',
    title: 'Mameru',
    shortDateTime: 'Fri, 12 Feb · 4:00 PM IST',
    fullDateTime: 'Friday, 12 February 2027 · 4:00 PM IST',
    isoDateTime: '2027-02-12T16:00:00+05:30',
    summary: 'Our families gather for the Gujarati tradition of gifts and blessings from the maternal family.',
    heroImage: '/assets/events/event-mameru.webp',
    heroImage960: '/assets/events/event-mameru-960.webp',
    traditionTitle: 'Blessings from the maternal family',
    whatHappens:
      'In this Gujarati custom, the mama, or maternal uncle, and his family bring gifts and blessings. Clothing and sweets are traditional choices, and the gifts vary by family.',
    whyItMatters:
      'The ceremony gives the maternal family a special moment in the wedding. The gifts are a visible expression of the care they bring into the couple’s new chapter.',
    quotes: [
      '“The gifts may be wrapped, but the blessings arrive out in the open.”',
      '“What we carry forward from today is the care our families have shown us.”',
    ],
    venue: {
      name: '7th Devalaya Bunglows',
      address: 'Near Old Nagarpalika Office, Chandkheda, Ahmedabad 382424',
      mapsUrl: 'https://maps.app.goo.gl/BFkHxsKFs2TqZyaV8',
      qrSvg: '/assets/maps/map-home.svg',
      qrAlt: 'Google Maps QR code for 7th Devalaya Bunglows',
    },
  },
  {
    id: 'garba',
    themeClass: 'theme-garba',
    title: 'Garba',
    shortDateTime: 'Fri, 12 Feb · 8:00 PM IST',
    fullDateTime: 'Friday, 12 February 2027 · 8:00 PM IST',
    isoDateTime: '2027-02-12T20:00:00+05:30',
    summary: 'Come dance garba with us and pick up a pair of dandiya sticks.',
    heroImage: '/assets/events/event-garba.webp',
    heroImage960: '/assets/events/event-garba-960.webp',
    traditionTitle: 'Everyone has a place in the circle',
    whatHappens:
      'Garba brings dancers into a circle, with steps and claps set to the music. Dandiya raas adds decorated sticks that dancers tap in rhythm. Follow someone nearby if the steps are new to you.',
    whyItMatters:
      'Garba is a living tradition from Gujarat. At the wedding, the dance gives friends and relatives of different generations a way to celebrate together, whether they join the circle or cheer from the side.',
    quotes: [
      '“When the first clap lands, there’s always room for one more in the circle.”',
      '“A good Garba night is measured in the songs you stay for.”',
    ],
    venue: {
      name: 'Mangalmurti',
      address: 'SH 71, Motera, Ahmedabad, Gujarat 382421',
      mapsUrl: 'https://maps.app.goo.gl/JpQqqeen846RGFVV6',
      qrSvg: '/assets/maps/map-garba.svg',
      qrAlt: 'Google Maps QR code for Mangalmurti',
    },
  },
  {
    id: 'haldi',
    themeClass: 'theme-haldi',
    title: 'Haldi',
    shortDateTime: 'Sat, 13 Feb · 9:00 AM IST',
    fullDateTime: 'Saturday, 13 February 2027 · 9:00 AM IST',
    isoDateTime: '2027-02-13T09:00:00+05:30',
    summary: 'Join us at home for a morning of turmeric, marigolds and blessings for the couple.',
    heroImage: '/assets/events/event-haldi.webp',
    heroImage960: '/assets/events/event-haldi-960.webp',
    traditionTitle: 'A morning in marigold yellow',
    whatHappens:
      'During Haldi, often called Pithi in Gujarati weddings, loved ones dab turmeric paste on the bride or groom. It’s an informal moment before the ceremony, with family close and plenty of chances to laugh.',
    whyItMatters:
      'Applying Haldi is a way for loved ones to offer good wishes in person. It brings the wedding close enough to touch, one bright yellow mark at a time.',
    quotes: [
      '“The yellow will wash away. The laughter will stay in the photographs.”',
      '“A little turmeric on our cheeks, and a whole room wishing us well.”',
    ],
    venue: {
      name: '7th Devalaya Bunglows',
      address: 'Near Old Nagarpalika Office, Chandkheda, Ahmedabad 382424',
      mapsUrl: 'https://maps.app.goo.gl/BFkHxsKFs2TqZyaV8',
      qrSvg: '/assets/maps/map-home.svg',
      qrAlt: 'Google Maps QR code for 7th Devalaya Bunglows',
    },
  },
  {
    id: 'the-wedding',
    themeClass: 'theme-the-wedding',
    title: 'The Wedding',
    shortDateTime: 'Sat, 13 Feb · 4:00 PM IST onwards',
    fullDateTime: 'Saturday, 13 February 2027 · 4:00 PM IST',
    timeSuffix: 'onwards',
    isoDateTime: '2027-02-13T16:00:00+05:30',
    summary: 'Be with us at Raghav Farm as we take our vows under the mandap.',
    heroImage: '/assets/events/event-the-wedding.webp',
    heroImage960: '/assets/events/event-the-wedding-960.webp',
    traditionTitle: 'The promises under the mandap',
    whatHappens:
      'Rishiraj and Ayushi will take their vows under the mandap, the wedding canopy. In Gujarati Hindu weddings, prayers and steps around the sacred fire are traditional ways for the couple to make their commitment.',
    whyItMatters:
      'The ceremony is the moment the couple makes promises about the life they’ll share. The family and friends gathered around them get to witness those promises and offer their blessings.',
    quotes: [
      '“The vows take a few minutes. Keeping them is the life we begin today.”',
      '“Today we take our first steps as a married couple, surrounded by the people who helped us find our way here.”',
    ],
    venue: {
      name: 'Raghav Farm',
      address: 'Chandkheda, Ahmedabad',
      mapsUrl: 'https://maps.app.goo.gl/j6hYtDn6MV63Jokv5',
      qrSvg: '/assets/maps/map-wedding.svg',
      qrAlt: 'Google Maps QR code for Raghav Farm',
    },
  },
  {
    id: 'the-reception',
    themeClass: 'theme-the-reception',
    title: 'The Reception',
    shortDateTime: 'Sun, 14 Feb · 7:00 PM IST',
    fullDateTime: 'Sunday, 14 February 2027 · 7:00 PM IST',
    isoDateTime: '2027-02-14T19:00:00+05:30',
    summary: 'Celebrate with us over dinner and dancing at SCS Party Plot.',
    heroImage: '/assets/events/event-the-reception.webp',
    heroImage960: '/assets/events/event-the-reception-960.webp',
    traditionTitle: 'An evening to share',
    whatHappens:
      'Join the newlyweds for dinner and dancing at SCS Party Plot. It’s a chance to catch up, meet the other side of the family and offer your wishes to Rishiraj and Ayushi in person.',
    whyItMatters:
      'After the wedding ceremony, the reception gives everyone time to celebrate together. A shared meal and a dance floor make it easy for old friends and new relatives to get to know one another.',
    quotes: [
      '“Come for dinner, stay for a dance, and tell us a story we haven’t heard yet.”',
      '“The evening belongs to everyone who came to celebrate with us.”',
    ],
    venue: {
      name: 'SCS Party Plot',
      mapsUrl: 'https://maps.app.goo.gl/9ng3Gxne8QgmeLek9',
      qrSvg: '/assets/maps/map-reception.svg',
      qrAlt: 'Google Maps QR code for SCS Party Plot',
    },
  },
];

export const VENUE_PINS: VenuePin[] = [
  {
    id: 'home',
    label: 'Home',
    venueName: '7th Devalaya Bunglows',
    address: 'Near Old Nagarpalika Office, Chandkheda, Ahmedabad 382424',
    mapsUrl: 'https://maps.app.goo.gl/BFkHxsKFs2TqZyaV8',
    xPercent: 18.0,
    yPercent: 75.0,
    spriteOffsetPercent: 0,
  },
  {
    id: 'wedding',
    label: 'Wedding',
    venueName: 'Raghav Farm',
    address: 'Chandkheda, Ahmedabad',
    mapsUrl: 'https://maps.app.goo.gl/j6hYtDn6MV63Jokv5',
    xPercent: 20.6,
    yPercent: 26.0,
    spriteOffsetPercent: 33.333333,
  },
  {
    id: 'reception',
    label: 'Reception',
    venueName: 'SCS Party Plot',
    mapsUrl: 'https://maps.app.goo.gl/9ng3Gxne8QgmeLek9',
    xPercent: 42.6,
    yPercent: 63.9,
    spriteOffsetPercent: 66.666666,
  },
  {
    id: 'garba',
    label: 'Garba',
    venueName: 'Mangalmurti',
    address: 'SH 71, Motera, Ahmedabad, Gujarat 382421',
    mapsUrl: 'https://maps.app.goo.gl/JpQqqeen846RGFVV6',
    xPercent: 82.0,
    yPercent: 64.1,
    spriteOffsetPercent: 100,
  },
];
