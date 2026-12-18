/**
 * Contact channels used by the Contact Us page, the floating chat widget and the footer.
 * Change a value here and every place on the site picks it up.
 */

/** WhatsApp number in international format, digits only. Shown as WA_DISPLAY. */
export const WA_NUMBER = "6285110510297";
export const WA_DISPLAY = "+62-851-1051-0297";
/** WeChat ID shown in the WeChat popover and on the Contact Us page. */
export const WECHAT_ID = "ivhanricardo";
/** Public email address. */
export const CONTACT_EMAIL = "hello@polycolor.co.id";

/** HR inbox shown on job postings ("Have questions? Contact HR"). */
export const HR_EMAIL = "hr@polycolor.co.id";

/** Office lines: `display` is what visitors read, `tel` is what their phone dials. */
export const PHONE_NUMBERS = [
  { display: "(021) 8984 0297", tel: "+622189840297" },
  { display: "(021) 8984 0298", tel: "+622189840298" },
] as const;

export const MAPS_URL =
  "https://www.google.com/maps/place/PT+POLYCOLOR+PRIMA+PERKASA/@-6.2682613,107.140583,17z/data=!3m1!4b1!4m6!3m5!1s0x2e698521fa1e9285:0xe72753fbc0948715!8m2!3d-6.2682666!4d107.1431579!16s%2Fg%2F11bw3dw0wz";

/** Keyless Google Maps embed centred on the factory (used on the Contact Us page). */
export const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=PT%20Polycolor%20Prima%20Perkasa%2C%20Cikarang&ll=-6.2682666,107.1431579&z=16&output=embed";

export const whatsappUrl = `https://wa.me/${WA_NUMBER}`;

/** Default WhatsApp greeting used by the "Contact us" CTA buttons. */
export const WA_DEFAULT_MESSAGE = "Hi, Polycolor! Saya ingin bertanya mengenai...";
/** WhatsApp greeting for a product page, e.g. "...mengenai produk POLYMASTER". */
export const waProductMessage = (productName: string) =>
  `Hi, Polycolor! Saya ingin bertanya mengenai produk ${productName.toUpperCase()}`;
/** WhatsApp chat link with a pre-filled message. */
export const whatsappMessageUrl = (message: string = WA_DEFAULT_MESSAGE) =>
  `${whatsappUrl}?text=${encodeURIComponent(message)}`;
export const emailUrl = `mailto:${CONTACT_EMAIL}`;
export const hrEmailUrl = `mailto:${HR_EMAIL}`;
export const telUrl = (tel: string) => `tel:${tel}`;
