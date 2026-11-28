export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const NAV: NavItem[] = [
  { label: 'صفحه اصلی', href: '/' },
  {
    label: 'پروازهای وان',
    href: '/van-flights/',
    children: [
      { label: 'پرواز وان به استانبول', href: '/flights/van-to-istanbul/' },
      { label: 'پرواز استانبول به وان', href: '/flights/istanbul-to-van/' },
      { label: 'پرواز وان به آنکارا', href: '/flights/van-to-ankara/' },
      { label: 'پرواز آنکارا به وان', href: '/flights/ankara-to-van/' },
      { label: 'پرواز وان به آنتالیا', href: '/flights/van-to-antalya/' },
      { label: 'پرواز آنتالیا به وان', href: '/flights/antalya-to-van/' },
      { label: 'پرواز وان به ترابزون', href: '/flights/van-to-trabzon/' },
      { label: 'پرواز ترابزون به وان', href: '/flights/trabzon-to-van/' },
      { label: 'فرودگاه وان', href: '/van-airport/' },
      { label: 'راهنمای رزرو پرواز', href: '/flight-booking-guide/' },
    ],
  },
  {
    label: 'هتل‌های وان',
    href: '/hotels/',
    children: [
      { label: 'Elite World Van', href: '/hotels/elite-world-van/' },
      { label: 'Royal Berk Hotel', href: '/hotels/royal-berk-van/' },
      { label: 'Tamara Business Otel', href: '/hotels/tamara-van/' },
      { label: 'DoubleTree by Hilton Van', href: '/hotels/doubletree-hilton-van/' },
      { label: 'Ramada by Wyndham Van', href: '/hotels/ramada-van/' },
      { label: 'Roccia Downtown Hotel', href: '/hotels/roccia-downtown-van/' },
      { label: 'Elite World Nest Van', href: '/hotels/elite-world-nest-van/' },
      { label: 'Karaca Hotel Van', href: '/hotels/karaca-van/' },
      { label: 'Haldi Hotel', href: '/hotels/haldi-van/' },
      { label: 'The Conforium Hotel Van', href: '/hotels/conforium-van/' },
    ],
  },
  {
    label: 'تورها و گردشگری',
    href: '/services/',
    children: [
      { label: 'تورهای روزانه وان', href: '/services/van-daily-tours/' },
      { label: 'تورهای تجاری وان', href: '/services/van-business-tours/' },
      { label: 'تورلیدر و مترجم', href: '/services/van-tour-guide-translator/' },
      { label: 'خدمات عروسی در وان', href: '/services/van-wedding-services/' },
      { label: 'اجاره کشتی و قایق اختصاصی', href: '/services/van-private-boat-charter/' },
      { label: 'تاکسی ارومیه به فرودگاه وان', href: '/services/urmia-to-van-airport-taxi/' },
      { label: 'تورهای تخصصی و آموزشی', href: '/tours/professional-educational-tours/' },
      { label: 'تور نوروز به وان', href: '/tours/nowruz-tour-van/' },
      { label: 'تور ژانویه به وان', href: '/tours/january-tour-van/' },
      { label: 'تور کریسمس به وان', href: '/tours/christmas-tour-van/' },
      { label: 'تور خرید به وان', href: '/tours/van-shopping-tour/' },
    ],
  },
  {
    label: 'خدمات ویژه',
    href: '/services/',
    children: [
      { label: 'تورلیدر و مترجم', href: '/services/van-tour-guide-translator/' },
      { label: 'خدمات عروسی در وان', href: '/services/van-wedding-services/' },
      { label: 'اجاره کشتی و قایق اختصاصی', href: '/services/van-private-boat-charter/' },
      { label: 'تاکسی ارومیه به فرودگاه وان', href: '/services/urmia-to-van-airport-taxi/' },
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
  { label: 'همکاری با ما', href: '/cooperation/' },
  { label: 'تماس با ما', href: '/contact-us/' },
];
