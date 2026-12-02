// Social proof for the ilvolAI page (RON-105). Empty on purpose.
//
// Only genuine material, each piece with explicit permission recorded in the
// app and approved by staff, goes here. While both lists are empty, the page
// shows no testimonial section at all: no heading, no placeholder quotes.
//
// Where entries come from: Staff panel -> Feedback in the desktop app. A quote
// can be approved only if its author ticked the separate "You may quote me"
// box; "Copy for website" on an approved quote copies its entry for
// `testimonials`, credited exactly as the author chose. If they withdraw it,
// mark it withdrawn there and delete the entry here.
//
// Not here, deliberately: a "loads captured" counter or a customer count.
// Add one only once there is a production aggregate that leaves out staff,
// test and demo accounts and has a written definition, and take the number
// from it, never by hand.

export interface Testimonial {
  /** The author's words, exactly as approved. Never edited here. */
  quote: string;
  /**
   * The language the quote is written in (BCP 47, e.g. 'uz', 'ru', 'en'). Set
   * as `lang` on the <blockquote>, since the quote is shown untranslated on
   * every language's page. Leave it out only if unsure.
   */
  lang?: string;
  /** "A dispatcher" unless the author chose to be named. */
  name: string;
  /** Only when the author chose "My name and company". */
  company?: string;
  /** testimonial_consents.id in the app's database: the permission this rests on. */
  consentId: string;
  /** The day staff approved it, YYYY-MM-DD. */
  approvedAt: string;
}

export interface CustomerLogo {
  /** The company, as they agreed to be named. */
  name: string;
  /** A file under public/customers/, e.g. '/customers/acme.svg'. */
  src: string;
  /** The consent with "You may also show our company logo" ticked. */
  consentId: string;
}

export const testimonials: Testimonial[] = [];

export const customerLogos: CustomerLogo[] = [];

const isDay = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s);

/** What may be shown: an entry missing its consent or approval is left out. */
export const publishedTestimonials = testimonials.filter(
  (t) => t.quote.trim() && t.name.trim() && t.consentId.trim() && isDay(t.approvedAt),
);
export const publishedLogos = customerLogos.filter((l) => l.name.trim() && l.src.trim() && l.consentId.trim());
