export const SITE = {
  name: 'VanFly',
  legalName: 'VanFly — operated by Akay Travel',
  url: 'https://vanfly.ir',
  description:
    'VanFly مرکز اطلاعات و استعلام رزرو پرواز، هتل و تور وان ترکیه است. رزرو و استعلام از طریق واتساپ.',
  locale: 'fa_IR',
  lang: 'fa',
  dir: 'rtl',
} as const;

export const CONTACT = {
  whatsappNumber: '09143403431',
  whatsappInternational: '989143403431',
  whatsappUrl: 'https://wa.me/989143403431',
  phoneLocal: '04433465524',
  phoneInternational: '+984433465524',
  phoneUrl: 'tel:+984433465524',
  instagramUrl: 'https://www.instagram.com/akay.iran.travel/',
  instagramHandle: '@akay.iran.travel',
  address: 'استان آذربایجان غربی، ارومیه، طبقه اول هتل تورال',
  operator: 'Akay Travel',
} as const;

/** Build a wa.me link with a URL-encoded Persian message. */
export function waLink(message: string): string {
  return `${CONTACT.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
