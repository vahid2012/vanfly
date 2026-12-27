export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const NAV: NavItem[] = [
  {
    label: 'پروازها',
    href: '/van-flights/',
    children: [
      { label: 'همه پروازهای وان', href: '/van-flights/' },
      { label: 'وان به استانبول', href: '/flights/van-to-istanbul/' },
      { label: 'استانبول به وان', href: '/flights/istanbul-to-van/' },
      { label: 'وان به آنکارا', href: '/flights/van-to-ankara/' },
      { label: 'آنکارا به وان', href: '/flights/ankara-to-van/' },
      { label: 'وان به آنتالیا', href: '/flights/van-to-antalya/' },
      { label: 'آنتالیا به وان', href: '/flights/antalya-to-van/' },
      { label: 'فرودگاه وان', href: '/van-airport/' },
      { label: 'راهنمای رزرو پرواز', href: '/flight-booking-guide/' },
    ],
  },
  {
    label: 'هتل‌ها',
    href: '/hotels/',
    children: [
      { label: 'همه هتل‌های وان', href: '/hotels/' },
      { label: 'Elite World Van', href: '/hotels/elite-world-van/' },
      { label: 'Royal Berk Hotel', href: '/hotels/royal-berk-van/' },
      { label: 'DoubleTree by Hilton Van', href: '/hotels/doubletree-hilton-van/' },
      { label: 'Ramada by Wyndham Van', href: '/hotels/ramada-van/' },
      { label: 'The Conforium Hotel Van', href: '/hotels/conforium-van/' },
    ],
  },
  {
    label: 'تور و خدمات',
    href: '/services/',
    children: [
      { label: 'همه تورها و خدمات', href: '/services/' },
      { label: 'تورهای روزانه وان', href: '/services/van-daily-tours/' },
      { label: 'تورهای تجاری وان', href: '/services/van-business-tours/' },
      { label: 'تور خرید وان', href: '/tours/van-shopping-tour/' },
      { label: 'تورهای فصلی', href: '/tours/nowruz-tour-van/' },
      { label: 'تورهای تخصصی و آموزشی', href: '/tours/professional-educational-tours/' },
      { label: 'تورلیدر و مترجم', href: '/services/van-tour-guide-translator/' },
      { label: 'تاکسی ارومیه به فرودگاه وان', href: '/services/urmia-to-van-airport-taxi/' },
      { label: 'خدمات مراسم و عروسی', href: '/services/van-wedding-services/' },
      { label: 'اجاره قایق اختصاصی', href: '/services/van-private-boat-charter/' },
    ],
  },
  {
    label: 'راهنمای سفر',
    href: '/guide/urmia-to-van-by-road/',
    children: [
      { label: 'سفر زمینی ارومیه به وان', href: '/guide/urmia-to-van-by-road/' },
      { label: 'راهنمای فرودگاه وان', href: '/guide/van-airport-guide/' },
      { label: 'بهترین زمان سفر به وان', href: '/guide/best-time-to-visit-van/' },
      { label: 'سوالات متداول', href: '/faq/' },
    ],
  },
  { label: 'درباره ما', href: '/about-us/' },
  { label: 'تماس با ما', href: '/contact-us/' },
];

