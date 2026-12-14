/* Everything you are likely to edit lives in this file: wording, payment and the first-visit tour. */
window.SITE = {

  /* Paste the Apps Script Web app URL here (it ends in /exec).
     Leave it empty to preview the site with fake demo data. */
  apiUrl: '',

  brand: 'Nandini',

  /* Show the location's short name under each open date in the calendar. */
  showLocationOnDates: true,

  /* Locations are not set here. Type them in the admin Availability tab and they show on this page exactly as typed. */

  /* Payment shown after booking. Replace UPI_ID_HERE with Nandini's UPI ID, and add her QR image as qr-nandini.png
     next to index.html. If the image is missing, a QR is generated from the link below. */
  defaultPractice: 'nandini',
  payments: {
    nandini: {
      caption: 'Nandini \u00B7 UPI_ID_HERE',
      qrImage: 'qr-nandini.png',
      link: 'upi://pay?pa=UPI_ID_HERE&pn=Nandini&cu=INR',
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
      { target: '#slots', title: 'Pick a time', body: 'Open times for that date appear here. Choose one, then tap Continue.' },
      { title: 'Then pay and confirm', body: 'Next you enter your details, pay by UPI and tap I\u2019ve paid. A confirmation with a link to cancel or reschedule is sent to your email.' },
    ],
    pay: { target: '#paid', title: 'After you pay', body: 'Send a screenshot of the payment so your slot can be confirmed, then tap I\u2019ve paid. Your time is only held until the deadline shown above.' },
  },

  text: {
    headings: {                       // [big heading, line under it]
      timeFirst: ['Take the first step.', 'Choose a day and time that works for you.'],
      details:   ['A little about you.', 'Only what is needed. Nothing more.'],
      pay:       ['Complete your payment.', 'Scan the code or tap the button.'],
      cancel:    ['Cancel your session.', 'Check the details below.'],
      reschedule: ['Choose a new time.', 'Pick what works for you.'],
    },

    tzIst: 'All times are in India Standard Time (IST, UTC+5:30).',
    tzYours: 'Your time zone is {tz}. Your local time is shown under each slot.',

    heldNote: 'Your time is held until {deadline}. Please pay before then, or it is released for someone else.',
    heldNoteOpen: 'Your time is held while you pay.',   // used when automatic release is off
    payNote: 'Please share a screenshot of the payment after scanning, so I can confirm your slot.',
    whatsappHint: 'For booking updates on WhatsApp. Include the country code if it is not an Indian number.',
    consent: 'I have read and agree to the cancellation & payment policy.',

    policy: {
      title: 'Cancellation & payment policy',
      items: [
        'Sessions are confirmed once payment is received.',
        'Cancel 24+ hrs before: 100% refund or full credit towards rescheduling.',
        'Cancel within 24 hrs: 75% refund or partial credit.',
        'Cancel within 2 hrs or no-show: No refund.',
        'Late arrival shortens your session; over 15 mins late without notice counts as a no-show.',
      ],
      closing: "If I cancel, you'll receive a full refund or a reschedule at no extra cost.",
    },

    thanks: {
      title: 'Thank you.',
      body: 'Your slot is confirmed once your payment is received. Details have been sent to your email.',
      nextTitle: 'Next step',            // the text under it is payNote
    },

    moved: { title: 'Session moved.', body: 'Your session has been moved. Details have been sent to your email. Your payment carries over.' },
    rescheduleLate: 'Rescheduling online closes 24 hours before the session. Please message me to change this one.',
    cancelled: ['Session cancelled.', 'Any refund or credit follows the cancellation & payment policy.'],
    alreadyPaid: 'Your payment is confirmed. See you then.',
    payLinkInvalid: ['Booking not found.', 'This link is no longer valid. Your slot may have been released. You are welcome to book a new time.'],
    noLink: ['Use your booking link.', 'Please open the booking link I sent you. It is specific to your location.'],
    noTimes: 'No times are open right now. Please check back soon.',
    taken: 'That time was just taken. Here are the times still open.',
    errorLoad: 'Could not load times. Reload the page to try again.',
    errorNetwork: 'Could not reach the booking service. Check your connection and try again.',
    footnote: 'Your information is private. In an emergency, please contact your local helpline.',
  },
};
