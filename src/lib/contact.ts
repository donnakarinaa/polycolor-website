/**
 * Contact channels used by the floating chat widget and the footer.
 * Replace the placeholders with the real values.
 */

/** WhatsApp number in international format, digits only (e.g. 6281234567890). */
export const WA_NUMBER = "[WA_NUMBER]";
/** WeChat ID shown in the WeChat popover. */
export const WECHAT_ID = "[WECHAT_ID]";
/** Public email address for the footer. */
export const CONTACT_EMAIL = "[EMAIL_ADDRESS]";

export const PHONE_NUMBERS = ["+62 21 8984 0297", "+62 21 8984 0298"] as const;

export const whatsappUrl = `https://wa.me/${WA_NUMBER}`;
export const emailUrl = `mailto:${CONTACT_EMAIL}`;
export const telUrl = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
