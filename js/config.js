/* Everything you are likely to edit lives in this file: wording, payment and the first-visit tour. */
window.SITE = {

  /* Paste the Apps Script Web app URL here (it ends in /exec).
     Leave it empty to preview the site with fake demo data. */
  apiUrl: 'https://script.google.com/a/macros/mindworkscounselling.com/s/AKfycbw5jnw7UMjeyUg1P2wB0qwerno9CJadxbYf2wWvmox5Bqm0qXyLn2FXpkaDdIrXktYmSw/exec',

  brand: 'Mindworks Counselling',

  /* Show the location's short name under each open date in the calendar. */
  showLocationOnDates: true,

  /* Locations are not set here. Type them in the admin Availability tab and they show on this page exactly as typed. */

  /* Payment shown after booking: UPI (QR image and button) and bank transfer. If qr-mindworks.png is missing, a QR is generated
     from the link. To add a second organisation later, add another key here and the same key in the booking script's practices. */
  defaultPractice: 'mindworks',
  requireLoc: false,   // false: one booking link shows every location. true: a link must name its location (?loc=...)
  payments: {
    mindworks: {
      caption: 'Mindworks Counselling Services \u00B7 mindworkscounselling@ybl',
      qrImage: 'qr-mindworks.png',
      link: 'upi://pay?pa=mindworkscounselling@ybl&pn=MINDWORKS%20COUNSELLING%20SERVICES&mc=0000&mode=02&purpose=00&cu=INR',
      bank: {
        title: 'Pay by bank transfer instead',
        rows: [
          ['Account name', 'Mindworks Counselling Services'],
          ['Account number', '10225551288'],
          ['Account type', 'Current'],
          ['IFSC', 'IDFB0041357'],
          ['SWIFT', 'IDFBINBBMUM'],
        ],
      },
    },
  },

  /* First-visit tour. Each step: title, body, and optionally target (a CSS selector to highlight; leave it out to centre the card).
     Edit the wording freely. Change tourKey in app.js (TOUR_KEY) to show an updated tour to people who have already seen it. */
  tour: {
    help: 'How it works',
    steps: [
      { title: 'Book your session', body: 'This takes about a minute. Here is how it works.' },
      { target: '#tzbanner', title: 'Times are in IST', body: 'All times are India Standard Time. If you are in another time zone, your local time is shown under each slot.' },
      { target: '#cal', title: 'Pick a date', body: 'Dates with open times are highlighted. Tap one.' },
      { target: '#slots', title: 'Pick a time and place', body: 'Open times for that date appear here, grouped by location: Viman Nagar for in person, or Online. Choose one, then tap Continue.' },
      { title: 'Then pay and confirm', body: 'Next you enter your details, pay by UPI and tap I\u2019ve paid. A confirmation with a link to cancel or reschedule is sent to your email. After payment you also get an invite with the session details.' },
    ],
    pay: { target: '#paid', title: 'After you pay', body: 'Send a screenshot of the payment so your slot can be confirmed, then tap I\u2019ve paid. Your time is only held until the deadline shown above.' },
  },

  text: {
    headings: {                       // [big heading, line under it]
      timeFirst: ['Take the first step.', 'Choose a day and time that works for you.'],
      details:   ['A little about you.', 'Only what is needed. Nothing more.'],
      pay:       ['Complete your payment.', 'Scan the code, tap the button, or use bank transfer.'],
      cancel:    ['Cancel your session.', 'Check the details below.'],
      reschedule: ['Choose a new time.', 'Pick what works for you.'],
    },

    tzIst: 'All times are in India Standard Time (IST, UTC+5:30).',
    tzYours: 'Your time zone is {tz}. Your local time is shown under each slot.',

    heldNote: 'Your time is held until {deadline}. Please pay before then, or it is released for someone else.',
    heldNoteOpen: 'Your time is held while you pay.',   // used when automatic release is off
    payNote: 'Once you have paid, share a screenshot of the payment so it can be marked as confirmed, then tap I\u2019ve paid.',
    whatsappHint: 'For booking updates on WhatsApp. Include the country code if it is not an Indian number.',
    consent: 'I have read and agree to the cancellation & payment policy.',

    policy: {
      title: 'Cancellation & payment policy',
      items: [
        'The selected time slot is held for 60 minutes. Pay within that time to keep it.',
        'Rescheduling or cancellation requires at least 24 hours\u2019 notice.',
        'Late cancellations or no-shows are chargeable.',
        'After payment is received you get an email invite with the session details: a Google Meet link for online sessions, the clinic address for offline sessions.',
      ],
      closing: 'Full terms: <a href="https://www.mindworkscounselling.com/tnc" target="_blank" rel="noopener">mindworkscounselling.com/tnc</a>',
    },

    thanks: {
      title: 'Thank you.',
      body: 'Your slot is confirmed once your payment is received. After that you get an email invite with the session details: a Google Meet link for online sessions, the clinic address for offline sessions.',
      nextTitle: 'Next step',            // the text under it is payNote
    },

    moved: { title: 'Session moved.', body: 'Your session has been moved. Details have been sent to your email. Your payment carries over.' },
    rescheduleLate: 'Rescheduling online closes 24 hours before the session. Please message me to change this one.',
    cancelled: ['Session cancelled.', 'Any charges follow the cancellation & payment policy.'],
    alreadyPaid: 'Your payment is confirmed. See you then.',
    payLinkInvalid: ['Booking not found.', 'This link is no longer valid. Your slot may have been released. You are welcome to book a new time.'],
    noLink: ['Use your booking link.', 'Please open the booking link you were sent.'],
    noTimes: 'No times are open right now. Please check back soon.',
    taken: 'That time was just taken. Here are the times still open.',
    errorLoad: 'Could not load times. Reload the page to try again.',
    errorNetwork: 'Could not reach the booking service. Check your connection and try again.',
    footnote: 'Your information is private. In an emergency, please contact your local helpline.',
  },
};
