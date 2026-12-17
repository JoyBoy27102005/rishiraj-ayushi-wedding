export const WEDDING_DATA = {
  couple: {
    groom: 'Rishiraj',
    bride: 'Ayushi',
    monogramLeft: 'R',
    monogramRight: 'A',
    eyebrow: 'Together with our families',
    title: 'The Wedding of Rishiraj & Ayushi',
  },
  dateTime: {
    iso: '2027-02-13T16:00:00+05:30',
    displayDate: 'Saturday, 13 February 2027',
    displayTime: '4:00 PM IST onwards',
    displayFull: 'Saturday, 13 February 2027 · 4:00 PM IST',
    weekendSpan: '12–14 February 2027 · Ahmedabad',
    footerLabel: 'February 2027',
  },
  family: {
    welcomeLabel: 'Warmly invited by',
    hosts: ['Jagrutiben Kanubhai Solanki', 'Kanubhai Ishwarbhai Solanki'],
    familyName: 'The Solanki Family',
    openingQuote: '“Two families, one joyful beginning.”',
    closingQuote: '“We’ll remember the vows, the dancing, and the people who shared it all with us.”',
  },
  links: {
    publicInvitationUrl:
      (import.meta as unknown as { env?: Record<string, string | undefined> }).env
        ?.VITE_PUBLIC_INVITATION_URL || 'https://rishiraj-ayushi-wedding.vercel.app/invitation',
    weddingDirections: 'https://maps.app.goo.gl/j6hYtDn6MV63Jokv5',
    calendarIcs: '/rishiraj-ayushi-wedding.ics',
    itineraryImage: '/assets/rishiraj-ayushi-weekend-itinerary.jpg',
    invitationPdf: '/assets/rishiraj-ayushi-wedding-invitation.pdf',
    rsvpGoogleForm:
      'https://docs.google.com/forms/d/e/1FAIpQLSdx7D6gIMRpG_dgDk7Obh9ZLBLuCGc1zVj4yTuskn68P0Qdug/viewform?usp=publish-editor',
  },
  itinerary: {
    title: 'Wedding weekend itinerary',
    description: 'Save the dates, times and venues for all six celebrations.',
    alt: 'Rishiraj and Ayushi’s six-event itinerary for 12–14 February 2027 in Ahmedabad',
  },
  rsvp: {
    eyebrow: 'RSVP',
    heading: 'We’d love to celebrate with you.',
    ctaLabel: 'RSVP on Google Forms',
    signoffLine1: 'It would mean so much to have you with us.',
    signoffLine2: 'With love, Rishiraj & Ayushi',
  },
  film: {
    desktopVideo: '/assets/film/palace-film.mp4',
    mobileVideo: '/assets/film/palace-film-m.mp4',
    desktopOpening: '/assets/film/palace-film-opening.webp',
    mobileOpening: '/assets/film/palace-film-m-opening.webp',
    desktopPoster: '/assets/film/palace-film-poster.webp',
    mobilePoster: '/assets/film/palace-film-m-poster.webp',
    cues: {
      titleStart: 6.7,
      titleEnd: 8.55,
      holdStart: 8.55,
      holdEnd: 8.9,
    },
  },
  backdrops: {
    blueHour: '/assets/backdrops/opening-palace-at-blue-hour.webp',
    blueHour960: '/assets/backdrops/opening-palace-at-blue-hour-960.webp',
    familyInvitation: '/assets/backdrops/rsvp-background.webp',
    rsvpLanterns: '/assets/backdrops/countdown-background.webp',
    galleryHome: '/assets/backdrops/gallery-home-background.webp',
    galleryEngagement: '/assets/backdrops/gallery-engagement-background.webp',
  },
} as const;
