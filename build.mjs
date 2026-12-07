/* KeraCraft — სტატიკური საიტის გენერატორი.  გაშვება:  node build.mjs  */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from './src/data/site.mjs';
import { products } from './src/data/products.mjs';
import * as P from './src/templates/pages.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const out = [];
const emit = (rel, html) => { const f = join(ROOT, rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, html, 'utf8'); out.push(rel); };

emit('index.html', P.home());
emit('shop.html', P.shop());
emit('custom.html', P.custom());
emit('gallery.html', P.galleryPage());
emit('guide.html', P.guidePage());
emit('about.html', P.about());
emit('faq.html', P.faqPage());
emit('cart.html', P.cart());
emit('terms.html', P.terms());
emit('404.html', P.notFound());
products.forEach((p) => emit(`p/${p.slug}.html`, P.product(p)));

// lastmod შეგნებულად არ იწერება: ყოველ build-ზე დღევანდელი თარიღი ყველა
// გვერდზე ყალბი სიგნალია და crawler-ი ამ ველს აღარ ენდობა.
const urls = out.filter((f) => !['404.html', 'cart.html'].includes(f)).map((f) =>
  `  <url><loc>${site.url}/${f === 'index.html' ? '' : f}</loc></url>`).join('\n');
emit('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
emit('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
console.log(`✔ აიგო ${out.length} ფაილი (${products.length} სანათი)`);
