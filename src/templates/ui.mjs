import { site, nav } from '../data/site.mjs';
import { collections } from '../data/products.mjs';

export const esc = (s = '') => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const up = (d) => (d ? '../'.repeat(d) : '');
export const collName = (id) => (collections.find((c) => c.id === id) || {}).name || '';
export const sizesOf = (p) => p.sizes || site.sizes;
export const minPrice = (p) => Math.min(...sizesOf(p).map((s) => s.price));

const S = (inner, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${inner}</svg>`;
export const icons = {
  hand: S('<path d="M11 13V5a1.5 1.5 0 0 1 3 0v6"/><path d="M14 11V4.5a1.5 1.5 0 0 1 3 0V12"/><path d="M17 12V7.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-2a7 7 0 0 1-7-7v-3a1.5 1.5 0 0 1 3 0v2"/>'),
  palette: S('<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4C21 6.5 17 3 12 3Z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="10.5" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>'),
  sun: S('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  heart: S('<path d="M19 14c1.5-1.5 3-3.4 3-5.5A4.5 4.5 0 0 0 12 6a4.5 4.5 0 0 0-10 2.5C2 12 6 15.5 12 21c2.3-2.1 4.4-4.1 7-7Z"/>'),
  cart: S('<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h2.2l2.3 12.2a2 2 0 0 0 2 1.6h8.3a2 2 0 0 0 2-1.6L21 7H5.3"/>'),
  burger: S('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close: S('<path d="M6 6l12 12M18 6L6 18"/>'),
  ig: S('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/>'),
  wa: S('<path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4Z"/><path d="M9 8.8c.3 2.6 2.6 5 5.2 5.4l1.2-1.1 2 1-.4 1.6c-3.8.4-8.6-3.9-8.4-8.2l1.6-.5 1 2Z"/>'),
  phone: S('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>'),
};

/* ლოგო: ნაქსოვი გუმბათი, რომლის უჯრედებიდანაც შუქი გამოდის */
export const logoMark = (glow = '#F2B55A') => `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
<path d="M50 4v15" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
<rect x="43" y="18" width="14" height="7" rx="2.5" fill="currentColor"/>
<path d="M17 66a33 39 0 0 1 66 0Z" fill="currentColor"/>
<g fill="${glow}">
<ellipse cx="40" cy="38" rx="3.6" ry="2.7"/><ellipse cx="50" cy="35" rx="3.6" ry="2.7"/><ellipse cx="60" cy="38" rx="3.6" ry="2.7"/>
<ellipse cx="32" cy="47" rx="3.6" ry="2.7"/><ellipse cx="43" cy="46" rx="3.6" ry="2.7"/><ellipse cx="57" cy="46" rx="3.6" ry="2.7"/><ellipse cx="68" cy="47" rx="3.6" ry="2.7"/>
<ellipse cx="26" cy="57" rx="3.6" ry="2.7"/><ellipse cx="37" cy="56" rx="3.6" ry="2.7"/><ellipse cx="50" cy="55.5" rx="3.6" ry="2.7"/><ellipse cx="63" cy="56" rx="3.6" ry="2.7"/><ellipse cx="74" cy="57" rx="3.6" ry="2.7"/>
</g>
<path d="M30 74q20 9 40 0" stroke="${glow}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".9"/>
<path d="M38 83q12 5 24 0" stroke="${glow}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".55"/>
</svg>`;

export function priceText(p) {
  const s = sizesOf(p);
  return s.length > 1 ? `${minPrice(p)} ${site.currency}-დან` : `${s[0].price} ${site.currency}`;
}

export function img(name, alt, d = 0, cls = '', eager = false) {
  const u = up(d);
  return `<picture><source srcset="${u}assets/img/lamps/${name}.webp" type="image/webp"><img src="${u}assets/img/lamps/${name}.jpg" alt="${esc(alt)}" width="900" height="1200"${cls ? ` class="${cls}"` : ''}${eager ? ' fetchpriority="high"' : ' loading="lazy"'}></picture>`;
}

export function productCard(p, d = 0) {
  const u = up(d);
  const s0 = sizesOf(p)[0];
  const add = esc(JSON.stringify({ slug: p.slug, name: p.name, img: p.img, size: s0.id, sizeLabel: s0.label, price: s0.price }));
  const badges = (p.badges || []).map((b, i) => `<span class="badge${i === 0 && /ბესტსელერი|ახალი/.test(b) ? ' badge--hot' : ''}">${esc(b)}</span>`).join('');
  return `<article class="card" data-card data-coll="${p.collection}" data-color="${p.color}">
  <a class="card-media" href="${u}p/${p.slug}.html" aria-label="${esc(p.name)}">
    ${img(p.img, `${p.name} — ${collName(p.collection)}, ხელნაკეთი ნაქსოვი სანათი`, d)}
    ${badges ? `<div class="badges">${badges}</div>` : ''}
  </a>
  <div class="card-body">
    <div class="card-coll">${esc(collName(p.collection))}</div>
    <h3><a href="${u}p/${p.slug}.html">${esc(p.name)}</a></h3>
    <p class="sub">${esc(p.tagline)}</p>
    <div class="price">${priceText(p)}</div>
    <div class="card-actions">
      <button class="btn btn--primary btn--sm" data-add="${add}">კალათაში</button>
      <a class="btn btn--ghost btn--sm" href="${u}p/${p.slug}.html">ნახვა</a>
    </div>
  </div>
</article>`;
}

export function layout({ title, description, body, active = '', depth = 0, jsonld = [], ogImage, abs = false }) {
  const u = abs ? `${site.url}/` : up(depth);
  const canonical = `${site.url}/${active === 'index.html' ? '' : active}`;
  const og = ogImage || `${site.url}/assets/img/og-image.jpg`;
  const navHtml = nav.map((n) => `<a href="${u}${n.href}"${n.href === active ? ' class="active" aria-current="page"' : ''}>${n.label}</a>`).join('');
  return `<!DOCTYPE html>
<html lang="ka">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#1E1714">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:locale" content="ka_GE">
<meta property="og:site_name" content="${esc(site.brand)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${og}">
<meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${u}assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${u}assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Noto+Sans+Georgian:wght@400;500;600;700&family=Noto+Serif+Georgian:wght@600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${u}assets/css/style.css">
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
</head>
<body>
<div class="topbar">ყოველი სანათი ხელით იქსოვება · ნებისმიერ ფერში · <a href="${site.instagramDm}" target="_blank" rel="noopener">მოგვწერე ინსტაგრამზე</a></div>
<header class="site">
  <div class="wrap navbar">
    <a class="logo" href="${u}index.html">${logoMark()}<span><b>${esc(site.brand)}</b><small>${esc(site.tagline)}</small></span></a>
    <nav class="nav" aria-label="მთავარი ნავიგაცია">${navHtml}</nav>
    <div class="nav-actions">
      <a class="cart-btn" href="${u}cart.html" aria-label="კალათა">${icons.cart}<span class="cart-count" data-cart-count style="display:none">0</span></a>
    </div>
    <button class="burger" aria-label="მენიუ" aria-expanded="false">${icons.burger}</button>
  </div>
</header>
<main>
${body}
</main>
<footer class="site">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <div class="foot-logo">${logoMark()}<b>${esc(site.brand)}</b></div>
        <p style="font-size:.9rem;margin:0">${esc(site.description)}</p>
      </div>
      <div>
        <h4>კოლექციები</h4>
        <ul>${collections.map((c) => `<li><a href="${u}shop.html#${c.id}">${esc(c.name)}</a></li>`).join('')}<li><a href="${u}custom.html">შენი ფერით</a></li></ul>
      </div>
      <div>
        <h4>ინფორმაცია</h4>
        <ul>
          <li><a href="${u}guide.html">როგორ შევარჩიო</a></li>
          <li><a href="${u}gallery.html">ინტერიერში</a></li>
          <li><a href="${u}about.html">ჩვენ შესახებ</a></li>
          <li><a href="${u}faq.html">კითხვები</a></li>
          <li><a href="${u}terms.html">მიწოდება და პირობები</a></li>
        </ul>
      </div>
      <div>
        <h4>კონტაქტი</h4>
        <ul>
          <li><a href="${site.instagram}" target="_blank" rel="noopener">Instagram ${esc(site.instagramHandle)}</a></li>
          ${site.phone ? `<li><a href="tel:${site.phoneHref}">${esc(site.phone)}</a></li>` : ''}
          ${site.whatsapp ? `<li><a href="https://wa.me/${site.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></li>` : ''}
          <li>${esc(site.city)}</li>
        </ul>
      </div>
    </div>
    <div class="foot-bottom"><span>© ${new Date().getFullYear()} ${esc(site.brand)}</span><span>${esc(site.motto)}</span></div>
  </div>
</footer>
<a class="float-ig" href="${site.instagramDm}" target="_blank" rel="noopener" aria-label="მოგვწერე ინსტაგრამზე">${icons.ig}</a>
<script>window.SITE=${JSON.stringify({ brand: site.brand, currency: site.currency, instagramDm: site.instagramDm, whatsapp: site.whatsapp })};</script>
<script src="${u}assets/js/app.js" defer></script>
</body>
</html>`;
}
