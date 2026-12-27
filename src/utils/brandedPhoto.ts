export interface BrandedPhoto {
  src: string;
  alt: string;
  credit: string;
  creditUrl: string;
  note?: string;
}

const commons = (file: string) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=1280`;

const photos: Record<string, BrandedPhoto> = {
  lake: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Lake_Van_and_Akdamar_Island.jpg/1280px-Lake_Van_and_Akdamar_Island.jpg', alt: 'دریاچه وان و جزیره آکدامار در ترکیه', credit: 'Armenak Margarian · CC BY-SA 4.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Lake_Van_and_Akdamar_Island.jpg' },
  istanbul: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Istanbul_International_Airport_IST.jpg/1280px-Istanbul_International_Airport_IST.jpg', alt: 'فرودگاه بین‌المللی استانبول', credit: 'Fatih Renkligil · CC BY-SA 4.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Istanbul_International_Airport_IST.jpg' },
  vanAirport: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Van_Ferit_Melen_Airport.jpg/960px-Van_Ferit_Melen_Airport.jpg', alt: 'فرودگاه فریت ملن وان و کوه اَرَک در پس‌زمینه', credit: 'Myararat83 · CC BY-SA 4.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Van_Ferit_Melen_Airport.jpg' },
  ankara: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Ankara_Esenbo%C4%9Fa_Havaliman%C4%B1_%28ESB%29.jpg/960px-Ankara_Esenbo%C4%9Fa_Havaliman%C4%B1_%28ESB%29.jpg', alt: 'فرودگاه اسن‌بوغا آنکارا', credit: 'mroach · CC BY-SA 2.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Ankara_Esenbo%C4%9Fa_Havaliman%C4%B1_(ESB).jpg' },
  antalya: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Antalyabeach.JPG/1280px-Antalyabeach.JPG', alt: 'ساحل آنتالیا در ترکیه', credit: 'دانقولا · CC0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Antalyabeach.JPG' },
  trabzon: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Trabzon_Meydan.jpg/1280px-Trabzon_Meydan.jpg', alt: 'میدان مرکزی شهر ترابزون', credit: 'David Bacon · مجوز Creative Commons', creditUrl: 'https://commons.wikimedia.org/wiki/File:Trabzon_Meydan.jpg' },
  hotelExterior: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Hotel_Exterior.jpg/1280px-Hotel_Exterior.jpg', alt: 'تصویر نمونه از نمای بیرونی یک هتل؛ نه تصویر اختصاصی هتل معرفی‌شده', credit: 'Jowie Wong · CC BY-SA 4.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Hotel_Exterior.jpg', note: 'تصویر نمونه است و نمای خود این هتل نیست.' },
  hotelLobby: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Hotel_Lobby_Renovated_in_2016.jpg/1280px-Hotel_Lobby_Renovated_in_2016.jpg', alt: 'تصویر نمونه از لابی هتل؛ نه تصویر اختصاصی هتل معرفی‌شده', credit: 'Dorsett Wanchai Hotel · CC BY-SA 4.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Hotel_Lobby_Renovated_in_2016.jpg', note: 'تصویر نمونه است و لابی خود این هتل نیست.' },
  hotelRoom: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Wedding_room.jpg/1280px-Wedding_room.jpg', alt: 'تصویر نمونه از اتاق هتل؛ نه تصویر اختصاصی هتل معرفی‌شده', credit: 'Olga1969 · CC BY-SA 4.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Wedding_room.jpg', note: 'تصویر نمونه است و اتاق خود این هتل نیست.' },
  salon: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Interior_view_of_modern_beauty_salon.jpg/1280px-Interior_view_of_modern_beauty_salon.jpg', alt: 'فضای داخلی یک سالن زیبایی', credit: 'Shixart1985 · CC BY 2.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Interior_view_of_modern_beauty_salon.jpg' },
  barber: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Village_Barber_Cutting_Station.jpg/1280px-Village_Barber_Cutting_Station.jpg', alt: 'فضای داخلی آرایشگاه مردانه و صندلی اصلاح', credit: 'Chive Cream Cheese · CC BY 4.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Village_Barber_Cutting_Station.jpg' },
  wedding: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Vietnamese_wedding_reception.jpg/1280px-Vietnamese_wedding_reception.jpg', alt: 'نمونه‌ای از مراسم پذیرایی عروسی؛ تصویر مراسم در وان نیست', credit: 'Dragfyre · CC BY-SA 3.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Vietnamese_wedding_reception.jpg', note: 'تصویر نمونه است و مراسم واقعی در وان را نشان نمی‌دهد.' },
  cityVan: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Van_City%2C_Turkey_overview_2011.jpg/1280px-Van_City%2C_Turkey_overview_2011.jpg', alt: 'نمایی عمومی از شهر وان در ترکیه', credit: 'Myararat83 · CC BY-SA 3.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Van_City,_Turkey_overview_2011.jpg' },
  workshop: { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Conference_classroom.jpg/1280px-Conference_classroom.jpg', alt: 'فضای یک کلاس و نشست آموزشی', credit: 'ADunwoody07 · CC BY-SA 4.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Conference_classroom.jpg', note: 'تصویر نمونه از فضای آموزشی است.' },
  office: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Office_Inside.jpg/960px-Office_Inside.jpg', alt: 'نمونه فضای اداری؛ تصویر دفتر آکای تراول نیست', credit: 'Octaneoc · CC BY-SA 4.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Office_Inside.jpg', note: 'تصویر نمونه است و دفتر واقعی آکای تراول را نشان نمی‌دهد.' },
};

const hotelKeys: Record<string, string> = {
  'elite-world-van.svg': 'hotelExterior',
  'royal-berk-van.svg': 'hotelLobby',
  'tamara-van.svg': 'hotelRoom',
  'doubletree-hilton-van.svg': 'hotelExterior',
  'ramada-van.svg': 'hotelLobby',
  'roccia-downtown-van.svg': 'hotelRoom',
  'elite-world-nest-van.svg': 'hotelExterior',
  'karaca-van.svg': 'hotelLobby',
  'haldi-van.svg': 'hotelRoom',
  'conforium-van.svg': 'hotelExterior',
};

export function resolveBrandedPhoto(originalSrc: string, originalAlt: string): BrandedPhoto {
  const path = originalSrc.toLowerCase();
  let key = 'lake';
  if (path.includes('/hotels/')) key = hotelKeys[originalSrc.split('/').pop() ?? ''] ?? 'hotelExterior';
  else if (path.includes('/flights/')) {
    if (path.includes('istanbul')) key = 'istanbul';
    else if (path.includes('ankara')) key = 'ankara';
    else if (path.includes('antalya')) key = 'antalya';
    else if (path.includes('trabzon')) key = 'trabzon';
  } else if (path.includes('/guides/')) {
    if (path.includes('airport')) key = 'vanAirport';
    else if (path.includes('road')) key = 'lake';
    else key = 'lake';
  } else if (path.includes('/services/')) {
    if (path.includes('wedding')) key = 'wedding';
    else if (path.includes('boat') || path.includes('daily')) key = 'lake';
    else if (path.includes('business')) key = 'workshop';
    else if (path.includes('guide')) key = 'cityVan';
    else if (path.includes('urmia')) key = 'vanAirport';
    else key = 'lake';
  } else if (path.includes('/tours/')) {
    if (path.includes('hair') || path.includes('makeup') || path.includes('skincare') || path.includes('nail')) key = 'salon';
    else if (path.includes('mens-barber')) key = 'barber';
    else if (path.includes('shopping') || path.includes('fashion')) key = 'cityVan';
    else if (path.includes('business-workshops') || path.includes('educational')) key = 'workshop';
    else key = 'lake';
  } else if (path.includes('akay-office')) key = 'office';
  else if (path.includes('van-city')) key = 'cityVan';
  else if (path.includes('airport')) key = 'vanAirport';
  else if (path.includes('castle')) key = 'lake';
  else if (path.includes('istanbul')) key = 'istanbul';
  else if (path.includes('antalya')) key = 'antalya';
  else if (path.includes('trabzon')) key = 'trabzon';

  const photo = photos[key] ?? photos.lake;
  return { ...photo, alt: photo.alt };
}
