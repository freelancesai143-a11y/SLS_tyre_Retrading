export const EN = {

  // NAVIGATION

  'nav.home': 'Home',
  'nav.about': 'About Us',
  'nav.experience': 'Experience',
  'nav.services': 'Services',
  'nav.process': 'Process',
  'nav.sizesGallery': 'Tyre Sizes & Gallery',
  'nav.testimonials': 'Testimonials',
  'nav.feedback': 'Feedback',
  'nav.faq': 'FAQ',
  'nav.contact': 'Contact Us',
  'nav.language': 'Language',
  'nav.requestQuote': 'Request a Quote',

  // COMMON TEXT

  'common.callNow': 'Call Now',
  'common.whatsapp': 'WhatsApp',
  'common.email': 'Email',
  'common.workingHours': 'Mon–Sat: 9 AM – 8 PM',
  'common.sundayClosed': 'Sunday: Closed',
  'common.backToTop': 'Back to Top',

  // FOOTER

  'footer.quote': 'A New Life for Every Worn Tyre.',
  'footer.rights': 'All Rights Reserved.'

};

export type TranslationKey = keyof typeof EN;

export type TranslationDictionary =
  Record<TranslationKey, string>;