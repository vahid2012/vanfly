#!/usr/bin/env node
// Generates distinct, on-topic SVG placeholder images for Vanfly.ir
// Each image has unique gradients, motifs, and Persian labels.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

const out = (p) => join('/home/project/public/images', p);

function svg(width, height, body, label, sub) {
  const labelY = height - (sub ? 56 : 38);
  const subY = height - 28;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}">
<rect width="${width}" height="${height}" fill="#0c1b30"/>
${body}
<rect x="0" y="${labelY - 28}" width="${width}" height="${(sub ? 84 : 66)}" fill="url(#fade)"/>
<text x="${width - 24}" y="${labelY}" text-anchor="end" font-family="Inter, system-ui, sans-serif" font-size="${width > 800 ? 34 : 26}" font-weight="800" fill="#ffffff">${label}</text>
${sub ? `<text x="${width - 24}" y="${subY}" text-anchor="end" font-family="Inter, system-ui, sans-serif" font-size="${width > 800 ? 18 : 14}" font-weight="500" fill="#bae6fd">${sub}</text>` : ''}
<defs>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1b30" stop-opacity="0"/><stop offset="1" stop-color="#0c1b30" stop-opacity="0.9"/></linearGradient>
</defs>
</svg>`;
}

function lake(width, height, label, sub) {
  const body = `
<rect width="${width}" height="${height}" fill="#1f4474"/>
<rect width="${width}" height="${height*0.62}" fill="url(#sky)"/>
<path d="M0 ${height*0.6} L${width*0.3} ${height*0.5} L${width*0.5} ${height*0.58} L${width*0.7} ${height*0.48} L${width} ${height*0.6} L${width} ${height*0.62} L0 ${height*0.62} Z" fill="#163357" opacity="0.6"/>
<path d="M0 ${height*0.62} L${width} ${height*0.62} L${width} ${height} L0 ${height} Z" fill="#0c1b30"/>
<path d="M0 ${height*0.68} q${width/4} 12 ${width/2} 0 t${width/2} 0" stroke="#38bdf8" stroke-width="2" fill="none" opacity="0.5"/>
<circle cx="${width*0.8}" cy="${height*0.2}" r="${height*0.12}" fill="#fbbf24" opacity="0.85"/>
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#bae6fd"/></linearGradient></defs>`;
  return svg(width, height, body, label, sub);
}

function city(width, height, label, sub, accent) {
  const a = accent || '#f59e0b';
  const body = `
<rect width="${width}" height="${height}" fill="#112642"/>
<rect width="${width}" height="${height*0.55}" fill="url(#sky2)"/>
${Array.from({length: 9}, (_, i) => {
  const x = (width / 9) * i;
  const h = height * (0.25 + Math.sin(i * 1.7) * 0.12 + 0.15);
  const w = width / 9 - 6;
  return `<rect x="${x + 3}" y="${height*0.55 - h + height*0.45}" width="${w}" height="${h}" fill="${i % 2 ? '#1f4474' : '#163357'}"/>`;
}).join('')}
<rect x="0" y="${height*0.55}" width="${width}" height="${height*0.45}" fill="#0c1b30"/>
<circle cx="${width*0.15}" cy="${height*0.18}" r="${height*0.1}" fill="${a}" opacity="0.7"/>
<defs><linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b5a93"/><stop offset="1" stop-color="#4a7ab8"/></linearGradient></defs>`;
  return svg(width, height, body, label, sub);
}

function beach(width, height, label, sub) {
  const body = `
<rect width="${width}" height="${height}" fill="#0369a1"/>
<rect width="${width}" height="${height*0.5}" fill="url(#bsky)"/>
<rect x="0" y="${height*0.5}" width="${width}" height="${height*0.5}" fill="url(#sea)"/>
<path d="M0 ${height*0.78} q${width/4} 14 ${width/2} 0 t${width/2} 0" stroke="#7dd3fc" stroke-width="2" fill="none" opacity="0.6"/>
<circle cx="${width*0.78}" cy="${height*0.2}" r="${height*0.14}" fill="#fde68a"/>
<defs><linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#38bdf8"/></linearGradient><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0ea5e9"/><stop offset="1" stop-color="#0369a1"/></linearGradient></defs>`;
  return svg(width, height, body, label, sub);
}

function forest(width, height, label, sub) {
  const body = `
<rect width="${width}" height="${height}" fill="#0c1b30"/>
<rect width="${width}" height="${height*0.55}" fill="url(#fsky)"/>
${Array.from({length: 12}, (_, i) => {
  const x = (width / 12) * i + 10;
  const h = height * (0.3 + Math.cos(i) * 0.08);
  return `<path d="M${x} ${height*0.55} L${x + 20} ${height*0.55 - h} L${x + 40} ${height*0.55} Z" fill="${i % 2 ? '#1f4474' : '#163357'}"/>`;
}).join('')}
<rect x="0" y="${height*0.55}" width="${width}" height="${height*0.45}" fill="#0c1b30"/>
<defs><linearGradient id="fsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bae6fd"/><stop offset="1" stop-color="#7dd3fc"/></linearGradient></defs>`;
  return svg(width, height, body, label, sub);
}

function hotel(width, height, label, sub, accent) {
  const a = accent || '#fbbf24';
  const body = `
<rect width="${width}" height="${height}" fill="#112642"/>
<rect x="${width*0.1}" y="${height*0.25}" width="${width*0.8}" height="${height*0.55}" fill="#1f4474"/>
${Array.from({length: 5}, (_, r) => Array.from({length: 7}, (_, c) => {
  const x = width*0.1 + 12 + c * ((width*0.8 - 24) / 7);
  const y = height*0.25 + 12 + r * ((height*0.55 - 24) / 5);
  return `<rect x="${x}" y="${y}" width="${(width*0.8 - 24)/7 - 6}" height="${(height*0.55-24)/5 - 6}" fill="${(r+c)%2 ? '#fde68a' : '#38bdf8'}" opacity="0.55"/>`;
}).join('')).join('')}
<rect x="${width*0.42}" y="${height*0.8}" width="${width*0.16}" height="${height*0.2}" fill="#0c1b30"/>
<rect x="0" y="${height*0.8}" width="${width}" height="${height*0.2}" fill="#0c1b30"/>
<circle cx="${width*0.85}" cy="${height*0.15}" r="${height*0.08}" fill="${a}" opacity="0.7"/>`;
  return svg(width, height, body, label, sub);
}

function tour(width, height, label, sub, accent) {
  const a = accent || '#f59e0b';
  const body = `
<rect width="${width}" height="${height}" fill="#163357"/>
<rect width="${width}" height="${height}" fill="url(#tg)"/>
<path d="M${width*0.1} ${height*0.8} L${width*0.3} ${height*0.45} L${width*0.5} ${height*0.65} L${width*0.7} ${height*0.4} L${width*0.9} ${height*0.7} L${width*0.9} ${height} L${width*0.1} ${height} Z" fill="#0c1b30" opacity="0.7"/>
<circle cx="${width*0.75}" cy="${height*0.25}" r="${height*0.1}" fill="${a}" opacity="0.8"/>
<defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b5a93"/><stop offset="1" stop-color="#1f4474"/></linearGradient></defs>`;
  return svg(width, height, body, label, sub);
}

function service(width, height, label, sub, accent) {
  const a = accent || '#38bdf8';
  const body = `
<rect width="${width}" height="${height}" fill="#0c1b30"/>
<rect width="${width}" height="${height}" fill="url(#sv)"/>
<circle cx="${width*0.5}" cy="${height*0.4}" r="${height*0.22}" fill="${a}" opacity="0.25"/>
<circle cx="${width*0.5}" cy="${height*0.4}" r="${height*0.14}" fill="${a}" opacity="0.4"/>
<defs><linearGradient id="sv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#112642"/><stop offset="1" stop-color="#1f4474"/></linearGradient></defs>`;
  return svg(width, height, body, label, sub);
}

function write(path, content) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
  console.log('wrote', path);
}

// Hero images
write(out('hero/van-lake.svg'), svg(1600, 900, `
<rect width="1600" height="900" fill="#0c1b30"/>
<rect width="1600" height="540" fill="url(#hsky)"/>
<path d="M0 540 L480 430 L800 490 L1120 380 L1600 500 L1600 540 L0 540 Z" fill="#163357" opacity="0.7"/>
<rect x="0" y="540" width="1600" height="360" fill="#0c1b30"/>
<path d="M0 620 q400 18 800 0 t800 0" stroke="#38bdf8" stroke-width="3" fill="none" opacity="0.5"/>
<circle cx="1280" cy="180" r="110" fill="#fbbf24" opacity="0.85"/>
<defs><linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#bae6fd"/></linearGradient></defs>`, 'دریاچه وان', 'وانفلای — سفر به وان ترکیه'));

write(out('general/van-city.svg'), city(1200, 800, 'شهر وان', 'وانفلای'));
write(out('general/akdamar.svg'), lake(1200, 800, 'جزیره آکدامار', 'دریاچه وان'));
write(out('general/van-castle.svg'), city(1200, 800, 'قلعه وان', 'جاذبه تاریخی', '#f59e0b'));
write(out('general/akay-office.svg'), city(1200, 800, 'آکای تراول', 'ارومیه — هتل تورال', '#38bdf8'));
write(out('general/airport-terminal.svg'), city(1200, 800, 'فرودگاه وان', 'VAN', '#7dd3fc'));
write(out('general/booking-guide.svg'), service(1200, 800, 'راهنمای رزرو', 'وانفلای', '#fbbf24'));

// Flight images
write(out('flights/istanbul.svg'), city(800, 560, 'استانبول', 'IST'));
write(out('flights/ankara.svg'), city(800, 560, 'آنکارا', 'ESB'));
write(out('flights/antalya.svg'), beach(800, 560, 'آنتالیا', 'AYT'));
write(out('flights/trabzon.svg'), forest(800, 560, 'ترابزون', 'TZX'));

// Hotel images
const hotelData = [
  ['elite-world-van', 'Elite World Van', '#fbbf24'],
  ['royal-berk-van', 'Royal Berk Hotel', '#7dd3fc'],
  ['tamara-van', 'Tamara Business', '#f59e0b'],
  ['doubletree-hilton-van', 'DoubleTree Hilton', '#fde68a'],
  ['ramada-van', 'Ramada Wyndham', '#38bdf8'],
  ['roccia-downtown-van', 'Roccia Downtown', '#fbbf24'],
  ['elite-world-nest-van', 'Elite World Nest', '#7dd3fc'],
  ['karaca-van', 'Karaca Hotel', '#f59e0b'],
  ['haldi-van', 'Haldi Hotel', '#fde68a'],
  ['conforium-van', 'Conforium Hotel', '#38bdf8'],
];
for (const [slug, name, accent] of hotelData) {
  write(out(`hotels/${slug}.svg`), hotel(800, 560, name, 'وان', accent));
}

// Service images
const serviceData = [
  ['daily-tours', 'تور روزانه', '#fbbf24'],
  ['business-tours', 'تور تجاری', '#38bdf8'],
  ['guide-translator', 'تورلیدر', '#7dd3fc'],
  ['wedding', 'عروسی', '#f59e0b'],
  ['boat-charter', 'قایق اختصاصی', '#0ea5e9'],
];
for (const [slug, name, accent] of serviceData) {
  write(out(`services/${slug}.svg`), service(800, 560, name, 'وان', accent));
}

// Tour images
const tourData = [
  ['nowruz', 'تور نوروز', '#fbbf24'],
  ['january', 'تور ژانویه', '#7dd3fc'],
  ['christmas', 'تور کریسمس', '#f59e0b'],
  ['shopping', 'تور خرید', '#fde68a'],
  ['hairdressers', 'آرایشگران', '#38bdf8'],
  ['nail', 'ناخن‌کاران', '#f59e0b'],
  ['makeup', 'میکاپ', '#fbbf24'],
  ['skincare', 'پوست و زیبایی', '#7dd3fc'],
  ['mens-barber', 'آرایشگر مردانه', '#38bdf8'],
  ['fashion', 'مد و پوشاک', '#f59e0b'],
  ['business-workshops', 'کارگاه تجاری', '#fde68a'],
];
for (const [slug, name, accent] of tourData) {
  write(out(`tours/${slug}.svg`), tour(800, 560, name, 'وان', accent));
}

// Guide images
write(out('guides/urmia-van-road.svg'), tour(800, 560, 'سفر زمینی', 'ارومیه - وان', '#7dd3fc'));
write(out('guides/van-airport.svg'), city(800, 560, 'فرودگاه وان', 'VAN', '#7dd3fc'));
write(out('guides/best-time.svg'), lake(800, 560, 'بهترین زمان', 'سفر به وان'));

console.log('All images generated.');
