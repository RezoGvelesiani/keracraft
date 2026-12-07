// ═══════════════════════════════════════════════════════════════
//  KeraCraft — საიტის მთავარი პარამეტრები.
//  ყველაფერი, რასაც ხშირად შეცვლი, აქაა. შეცვლის შემდეგ: npm run build
// ═══════════════════════════════════════════════════════════════

import { collections } from './products.mjs';

export const site = {
  brand: 'KeraCraft',
  tagline: 'ხელნაკეთი ნაქსოვი სანათები',
  motto: 'სინათლე, რომელიც ხელით იქსოვება',

  // საიტის მისამართი (canonical / sitemap / OG)
  url: 'https://rezogvelesiani.github.io/keracraft',

  // აღწერა (SEO, OG, footer) ავტომატურად აიწყობა ფაილის ბოლოს —
  // კოლექციის დამატებისას ტექსტს ხელით არ ეძებ.
  description: '',

  // ─── ფასები ───────────────────────────────────────────────────
  // ყველა მოდელს აქვს ორი ზომა. ცალკეულ პროდუქტზე შეგიძლია
  // გადაფარო products.mjs-ში (sizes: [...]).
  sizes: [
    { id: 'standard', label: 'სტანდარტული', price: 80, dims: null },   // dims: მაგ. 'Ø 30 სმ'
    { id: 'large',    label: 'დიდი',         price: 90, dims: null },   // dims: მაგ. 'Ø 40 სმ'
  ],
  currency: '₾',

  // ─── კონტაქტი ─────────────────────────────────────────────────
  instagram: 'https://www.instagram.com/keracraft_',
  instagramHandle: '@keracraft_',
  instagramDm: 'https://ig.me/m/keracraft_',      // შეკვეთის მთავარი არხი
  whatsapp: '',                                     // ← მაგ. '995599123456' (ცარიელი = დამალულია)
  phone: '',                                        // ← მაგ. '+995 599 12 34 56'
  phoneHref: '',                                    // ← მაგ. '+995599123456'
  facebook: '',                                     // ← არასავალდებულო
  city: 'თბილისი, საქართველო',

  // ─── დამზადება და მიწოდება (გადაამოწმე!) ──────────────────────
  leadTime: {
    ready: 'მზა მოდელი — 1–2 სამუშაო დღეში',
    custom: 'შენი ფერით — 5–7 სამუშაო დღეში',
  },
  delivery: {
    tbilisi: 'თბილისში — კურიერით, 1–2 სამუშაო დღე',
    regions: 'რეგიონებში — კურიერით, 2–4 სამუშაო დღე',
    note: 'მიწოდების ღირებულებას შეკვეთისას დაგიზუსტებთ',
  },
};

export const nav = [
  { href: 'index.html',   label: 'მთავარი' },
  { href: 'shop.html',    label: 'სანათები' },
  { href: 'custom.html',  label: 'შენი ფერით' },
  { href: 'gallery.html', label: 'ინტერიერში' },
  { href: 'guide.html',   label: 'როგორ შევარჩიო' },
  { href: 'about.html',   label: 'ჩვენ შესახებ' },
  { href: 'faq.html',     label: 'კითხვები' },
];

// ─── აიწყობა მონაცემებიდან (ხელით ნუ შეცვლი) ──────────────────
export const collNames = collections.map((c) => c.name).join(', ');
export const priceFrom = Math.min(...site.sizes.map((s) => s.price));
export const priceList = site.sizes.map((s) => `${s.price} ${site.currency}`).join(' და ');

site.description = `ხელით ნაქსოვი სანათები და აბაჟურები — ${collNames}. ნებისმიერ ფერში, `
  + `შეკვეთით. დამზადებულია საქართველოში. ფასი ${priceFrom} ${site.currency}-დან.`;
