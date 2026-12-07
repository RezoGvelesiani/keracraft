import { site, collNames, priceFrom, priceList } from '../data/site.mjs';
import { products, collections, colorFamilies } from '../data/products.mjs';
import { values, steps, palette, guide, faq, gallery } from '../data/content.mjs';
import { layout, productCard, esc, icons, img, up, collName, sizesOf, priceText, minPrice } from './ui.mjs';

const featured = products.filter((p) => p.featured);
const head = (eyebrow, title, text) => `<div class="sec-head">${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ''}<h2>${esc(title)}</h2>${text ? `<p>${esc(text)}</p>` : ''}</div>`;
const igBtn = (label = 'მოგვწერე ინსტაგრამზე', msg = '', cls = '') =>
  `<a class="btn btn--ig ${cls}" href="${site.instagramDm}" target="_blank" rel="noopener" data-ig-msg data-msg="${esc(msg)}">${icons.ig}${esc(label)}</a>`;
const waBtn = (msg = '') => (site.whatsapp ? `<a class="btn btn--wa" href="https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${icons.wa}WhatsApp</a>` : '');

const orgLd = {
  '@context': 'https://schema.org', '@type': 'Store', name: site.brand, description: site.description,
  url: site.url, image: `${site.url}/assets/img/og-image.jpg`,
  address: { '@type': 'PostalAddress', addressLocality: 'თბილისი', addressCountry: 'GE' },
  sameAs: [site.instagram, site.facebook].filter(Boolean),
  priceRange: `${Math.min(...site.sizes.map((s) => s.price))}–${Math.max(...site.sizes.map((s) => s.price))} GEL`,
};

const ctaBlock = (title, text) => `<section class="section--tight" style="padding-bottom:4rem"><div class="wrap"><div class="cta">
  <h2>${esc(title)}</h2><p>${esc(text)}</p>
  ${igBtn()} ${waBtn('გამარჯობა! მაინტერესებს KeraCraft-ის სანათი.')}
</div></div></section>`;

/* ═════════════════════════ მთავარი ═════════════════════════ */
export function home() {
  const body = `
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <span class="eyebrow">ხელნაკეთი · საქართველო</span>
      <h1>სინათლე, რომელიც <em>ხელით</em> იქსოვება</h1>
      <p class="lead">ნაქსოვი სანათები, რომლებიც ოთახს სითბოს აძლევს და კედელზე ჩრდილის ნახატს ქმნის. აირჩიე კატალოგიდან ან შეუკვეთე შენს ფერში.</p>
      <div class="hero-actions">
        <a class="btn btn--primary" href="shop.html">სანათების ნახვა</a>
        <a class="btn btn--ghost" href="custom.html">შენი ფერით</a>
      </div>
      <div class="hero-meta">
        <span><b>${products.length}</b>მოდელი</span>
        <span><b>${collections.length}</b>კოლექცია</span>
        <span><b>${Math.min(...site.sizes.map((s) => s.price))} ₾</b>დან</span>
      </div>
    </div>
    <div class="hero-media">
      ${img('terracotta', 'ტერაკოტისფერი ნაქსოვი სანათი, ჩართული, თბილი ნარინჯისფერი შუქით', 0, '', true)}
      <div class="hero-chip"><b>${site.sizes.map((s) => s.price).join(' / ')} ₾</b><span>სტანდარტული / დიდი<br>ნებისმიერ ფერში</span></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${head('კოლექციები', 'ოთხი ხასიათი, ერთი ხელწერა')}
    <div class="grid grid-4">
      ${collections.map((c) => `<a class="coll" href="shop.html#${c.id}">
        <img src="assets/img/lamps/${c.cover}.webp" alt="${esc(c.name)} — კოლექცია" loading="lazy" width="900" height="1200">
        <div class="coll-body"><h3>${esc(c.name)}</h3><p>${esc(c.short)}</p><span class="arrow">ნახვა →</span></div></a>`).join('')}
    </div>
  </div>
</section>

<section class="section bg-white">
  <div class="wrap">
    ${head('ფავორიტები', 'ყველაზე მოთხოვნადი სანათები')}
    <div class="grid grid-4">${featured.slice(0, 8).map((p) => productCard(p)).join('')}</div>
    <p class="center" style="margin-top:2.4rem"><a class="btn btn--dark" href="shop.html">ყველა ${products.length} სანათი</a></p>
  </div>
</section>

<section class="section">
  <div class="wrap split">
    ${img('beige', 'ლინენისფერი ნაქსოვი სანათი ზებრის ნახატიან სავარძელთან და პალმასთან; კედელზე ჩრდილის ნახატი', 0)}
    <div>
      <span class="eyebrow">შუქი და ჩრდილი</span>
      <h2>სანათი, რომელიც კედელს ხატავს</h2>
      <p class="lead">ნაქსოვის ყოველი უჯრედი პატარა ფანჯარაა. ჩართვისას შუქი მათში გადის და ოთახს რბილ, ცოცხალ ნახატს აძლევს.</p>
      <ul class="checks">
        <li><b>გუმბათი</b> — რბილი, თბილი შუქი ქვემოთ, მაგიდისა და კუნძულისთვის.</li>
        <li><b>მაქმანი</b> — ღია ქსოვა, მეტი შუქი და მკაფიო ჩრდილი კედელზე.</li>
        <li><b>სფერო</b> — შუქი ყველა მიმართულებით და დიდი ოვალური ჩრდილი კედელზე.</li>
        <li><b>საჰაერო ბურთი</b> — ზღაპრული დეკორი ბავშვის ოთახისთვის.</li>
      </ul>
      <a class="btn btn--dark" href="guide.html">როგორ შევარჩიო სანათი</a>
    </div>
  </div>
</section>

<section class="section bg-night">
  <div class="wrap">
    ${head('როგორ შევუკვეთო', 'ხუთი ნაბიჯი შენს სანათამდე')}
    <div class="grid grid-5">${steps.map((s) => `<div class="step"><b>${s.n}</b><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${head('რატომ KeraCraft', 'რაც ჩვენს სანათებს განასხვავებს')}
    <div class="grid grid-4">${values.map((v) => `<div class="value"><div class="ic">${icons[v.icon]}</div><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p></div>`).join('')}</div>
  </div>
</section>

<section class="section bg-linen">
  <div class="wrap">
    ${head('ფერები', 'ნებისმიერი მოდელი — შენს ფერში', 'ესაა ჩვენი ძირითადი ფერები. შეგვიძლია მათი კომბინაციაც და შენი ინტერიერის ფერის შერჩევაც.')}
    <div class="swatches">${palette.map((c) => `<div class="swatch"><i${c.hex === 'multi' ? ' class="multi"' : ` style="background:${c.hex}"`}></i>${esc(c.name)}</div>`).join('')}</div>
    <p class="center" style="margin-top:2.2rem"><a class="btn btn--primary" href="custom.html">შეუკვეთე შენი ფერით</a></p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${head('ინტერიერში', 'სანათები ცოცხალ სივრცეებში')}
    <div class="grid grid-4">
      ${['collection', 'burgundy', 'mustard', 'balloon-color'].map((n) => `<a href="gallery.html" style="border-radius:var(--radius);overflow:hidden;box-shadow:var(--shadow);display:block">${img(n, (gallery.find((g) => g.img === n) || {}).caption || '', 0)}</a>`).join('')}
    </div>
    <p class="center" style="margin-top:2rem"><a class="btn btn--ghost" href="gallery.html">გალერეა</a> <a class="btn btn--ig" href="${site.instagram}" target="_blank" rel="noopener">${icons.ig}${esc(site.instagramHandle)}</a></p>
  </div>
</section>

${ctaBlock('გინდა სანათი შენი ინტერიერისთვის?', 'გამოგვიგზავნე ოთახის ფოტო — შევარჩევთ მოდელს, ზომასა და ფერს. კონსულტაცია უფასოა.')}`;
  return layout({
    title: `${site.brand} — ${site.tagline} | ნაქსოვი აბაჟური ${priceFrom} ${site.currency}-დან`,
    description: site.description, body, active: 'index.html',
    jsonld: [orgLd, { '@context': 'https://schema.org', '@type': 'WebSite', name: site.brand, url: site.url }],
  });
}

/* ═════════════════════════ კატალოგი ═════════════════════════ */
export function shop() {
  const body = `
<section class="section--tight" style="padding-top:2.8rem">
  <div class="wrap center">
    <span class="eyebrow">კატალოგი</span>
    <h1>სანათები</h1>
    <p class="lead narrow">${products.length} მოდელი ${collections.length} კოლექციაში. ყველა ორ ზომაშია — ${site.sizes.map((s) => `${s.label.toLowerCase()} ${s.price} ₾`).join(', ')} — და ნებისმიერი შეიძლება შენს ფერში.</p>
  </div>
</section>
<section class="section" style="padding-top:1rem">
  <div class="wrap">
    <div class="filters" data-filter-group="coll" role="group" aria-label="კოლექცია">
      <button class="filter active" data-val="all" aria-pressed="true">ყველა</button>
      ${collections.map((c) => `<button class="filter" data-val="${c.id}" aria-pressed="false">${esc(c.name)}</button>`).join('')}
    </div>
    <div class="filters filters--sm" data-filter-group="color" role="group" aria-label="ფერი" style="margin-bottom:2.2rem">
      ${colorFamilies.map((c, i) => `<button class="filter${i ? '' : ' active'}" data-val="${c.id}" aria-pressed="${i ? 'false' : 'true'}">${esc(c.label)}</button>`).join('')}
    </div>
    <div class="grid grid-4">${products.map((p) => productCard(p)).join('')}</div>
    <p id="no-results" class="center muted" style="display:none;margin-top:2rem">ამ კომბინაციით მზა მოდელი ჯერ არ გვაქვს — <a href="custom.html">შეუკვეთე შენი ფერით</a>.</p>
  </div>
</section>
${ctaBlock('ვერ იპოვე შენი ფერი?', 'ნებისმიერ მოდელს შენს ფერში მოვქსოვთ. მოგვწერე და დაგეხმარებით.')}`;
  return layout({
    title: `სანათები — ${site.brand}`,
    description: `ნაქსოვი სანათების კატალოგი: ${collNames}. ${priceList}, ნებისმიერ ფერში.`,
    body, active: 'shop.html',
    jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${site.url}/p/${p.slug}.html` })) }],
  });
}

/* ═════════════════════════ პროდუქტი ═════════════════════════ */
export function product(p) {
  const sizes = sizesOf(p);
  const base = esc(JSON.stringify({ slug: p.slug, name: p.name, img: p.img, size: sizes[0].id, sizeLabel: sizes[0].label, price: sizes[0].price }));
  const pics = [p.img, ...(p.gallery || [])];
  const coll = collections.find((c) => c.id === p.collection);
  const related = products.filter((x) => x.slug !== p.slug && x.collection === p.collection).slice(0, 4);
  const body = `
<div class="wrap crumbs"><a href="../index.html">მთავარი</a> › <a href="../shop.html">სანათები</a> › <a href="../shop.html#${p.collection}">${esc(coll.name)}</a> › ${esc(p.name)}</div>
<section class="wrap pdp" id="pdp">
  <div>
    <div class="pdp-main">${img(p.img, `${p.name} — ${coll.name}, ხელნაკეთი ნაქსოვი სანათი`, 1, '', true)}</div>
    ${pics.length > 1 ? `<div class="thumbs">${pics.map((n, i) => `<button type="button" class="${i ? '' : 'on'}" data-webp="../assets/img/lamps/${n}.webp" data-jpg="../assets/img/lamps/${n}.jpg" aria-label="ფოტო ${i + 1}"><img src="../assets/img/lamps/${n}@sm.webp" alt=""></button>`).join('')}</div>` : ''}
  </div>
  <div>
    <span class="eyebrow">${esc(coll.name)} · ${esc(coll.short)}</span>
    <h1>${esc(p.name)}</h1>
    <p class="tag">${esc(p.tagline)}</p>
    <div class="pdp-price" id="pdp-price">${sizes[0].price} ${site.currency}</div>
    <p>${esc(p.text)}</p>
    <div class="opt-label">ზომა</div>
    <div class="sizes">${sizes.map((s, i) => `<button type="button" class="size${i ? '' : ' on'}" aria-pressed="${i ? 'false' : 'true'}" data-id="${s.id}" data-label="${esc(s.label)}" data-price="${s.price}"><b>${esc(s.label)} — ${s.price} ₾</b><span>${s.dims ? esc(s.dims) : 'ზომას მოგწერთ შეკვეთისას'}</span></button>`).join('')}</div>
    <div class="buy">
      <button class="btn btn--primary" id="pdp-add" data-base="${base}" data-add="${base}">${icons.cart}კალათაში დამატება</button>
      <a class="btn btn--ig" id="pdp-ig" href="${site.instagramDm}" target="_blank" rel="noopener" data-ig-msg data-msg="">${icons.ig}ჰკითხე ინსტაგრამზე</a>
    </div>
    <p class="note">გინდა სხვა ფერში? იგივე მოდელს შენს ფერში მოვქსოვთ — <a href="../custom.html">ინდივიდუალური შეკვეთა</a>.</p>
    <dl class="facts">
      <div><dt>კოლექცია</dt><dd>${esc(coll.name)}</dd></div>
      <div><dt>ვის უხდება</dt><dd>${esc(p.fits)}</dd></div>
      <div><dt>დამზადება</dt><dd>${esc(site.leadTime.ready)}; ${esc(site.leadTime.custom)}</dd></div>
      <div><dt>ნათურა</dt><dd>მხოლოდ LED, თბილი შუქი 2700K</dd></div>
      <div><dt>მიწოდება</dt><dd>კურიერით, მთელ საქართველოში</dd></div>
    </dl>
  </div>
</section>
<section class="section" style="padding-top:2rem">
  <div class="wrap grid grid-2">
    <div class="panel"><h3>რატომ ეს მოდელი</h3><p style="color:var(--ink-soft);margin:0">${esc(coll.text)}</p></div>
    <div class="panel"><h3>მოვლა და უსაფრთხოება</h3><ul>
      <li>გამოიყენე მხოლოდ LED ნათურა — ის თითქმის არ ცხელდება.</li>
      <li>ნათურა აბაჟურს არ უნდა ეხებოდეს.</li>
      <li>მტვერი — რბილი ფუნჯით; სარეცხ მანქანაში ნუ გარეცხავ.</li></ul></div>
  </div>
</section>
${related.length ? `<section class="section bg-white"><div class="wrap">${head('', 'იმავე კოლექციიდან')}<div class="grid grid-4">${related.map((r) => productCard(r, 1)).join('')}</div></div></section>` : ''}`;
  return layout({
    title: `${p.name} — ${coll.name} | ${site.brand}, ${priceText(p)}`,
    description: `${p.name}: ${p.tagline}. ${p.text}`.slice(0, 180),
    body, active: `p/${p.slug}.html`, depth: 1,
    ogImage: `${site.url}/assets/img/lamps/${p.img}.jpg`,
    jsonld: [{
      '@context': 'https://schema.org', '@type': 'Product', name: `${p.name} — ${coll.name}`, description: p.text, sku: p.slug,
      image: pics.map((n) => `${site.url}/assets/img/lamps/${n}.jpg`), brand: { '@type': 'Brand', name: site.brand },
      offers: { '@type': 'AggregateOffer', priceCurrency: 'GEL', lowPrice: minPrice(p), highPrice: Math.max(...sizes.map((s) => s.price)), offerCount: sizes.length, availability: 'https://schema.org/MadeToOrder' },
    }, {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'მთავარი', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: 'სანათები', item: `${site.url}/shop.html` },
        { '@type': 'ListItem', position: 3, name: p.name }],
    }],
  });
}

/* ═════════════════════ ინდივიდუალური შეკვეთა ═════════════════════ */
export function custom() {
  const body = `
<section class="section--tight" style="padding-top:2.8rem">
  <div class="wrap center">
    <span class="eyebrow">ინდივიდუალური შეკვეთა</span>
    <h1>შენი ფერით</h1>
    <p class="lead narrow">აირჩიე მოდელი, ზომა და ფერები — დანარჩენს ჩვენ მოვქსოვთ. ფასი იგივეა: ${site.sizes.map((s) => `${s.label.toLowerCase()} ${s.price} ₾`).join(', ')}.</p>
  </div>
</section>
<section class="section" style="padding-top:1rem">
  <div class="wrap grid grid-2" style="align-items:start">
    <form class="panel" id="custom-form" onsubmit="return false">
      <div class="field"><label for="c-model">მოდელი</label>
        <select id="c-model" name="model">${collections.map((c) => `<option>${esc(c.name)} — ${esc(c.short)}</option>`).join('')}<option>ჯერ არ ვიცი — დამეხმარეთ</option></select></div>
      <div class="grid grid-2" style="gap:0 1rem">
        <div class="field"><label for="c-size">ზომა</label><select id="c-size" name="size">${site.sizes.map((s) => `<option>${esc(s.label)} — ${s.price} ₾</option>`).join('')}</select></div>
        <div class="field"><label for="c-qty">რაოდენობა</label><input id="c-qty" name="qty" type="number" min="1" value="1" inputmode="numeric"></div>
      </div>
      <div class="opt-label">ფერები <span class="muted" style="font-weight:400">(აირჩიე ერთი ან რამდენიმე)</span></div>
      <div class="swatches" style="grid-template-columns:repeat(auto-fill,minmax(84px,1fr));margin-bottom:1.2rem">
        ${palette.map((c) => `<button type="button" class="swatch swatch-pick" aria-pressed="false" data-name="${esc(c.name)}"><i${c.hex === 'multi' ? ' class="multi"' : ` style="background:${c.hex}"`}></i>${esc(c.name)}</button>`).join('')}
      </div>
      <div class="field"><label for="c-name">სახელი</label><input id="c-name" name="name" autocomplete="name"></div>
      <div class="field"><label for="c-city">ქალაქი</label><input id="c-city" name="city"></div>
      <div class="field"><label for="c-note">კომენტარი</label><textarea id="c-note" name="note" placeholder="სად ჩამოკიდებ, რა ფერებია ოთახში, სასურველი ვადა…"></textarea></div>
      <div class="stack">
        <a class="btn btn--ig btn--block" id="custom-ig" href="${site.instagramDm}" target="_blank" rel="noopener">${icons.ig}გაგზავნა ინსტაგრამით</a>
        ${site.whatsapp ? `<a class="btn btn--wa btn--block" id="custom-wa" href="#">${icons.wa}WhatsApp-ით</a>` : ''}
      </div>
      <p class="hint">ღილაკი შეკვეთის ტექსტს აკოპირებს და გიხსნის ჩატს. იქვე მიამაგრე ოთახის ფოტო — ფერს ზუსტად მოვარგებთ.</p>
    </form>
    <div class="stack">
      ${img('lace-forest', 'ფერადი მაქმანის სანათი: ზღვისფერი, მდოგვი და ყავისფერი რიგები', 0)}
      <div class="panel"><h3>როგორ მუშაობს</h3><ul>
        <li>მოგვწერე მოდელი, ზომა და ფერები (ან ოთახის ფოტო).</li>
        <li>ფერის ნიმუშს გამოგიგზავნით დასადასტურებლად.</li>
        <li>${esc(site.leadTime.custom)}.</li>
        <li>მზა სანათის ფოტოს მიწოდებამდე გაჩვენებთ.</li></ul></div>
    </div>
  </div>
</section>`;
  return layout({ title: `შენი ფერით — ინდივიდუალური შეკვეთა | ${site.brand}`, description: `შეუკვეთე ნაქსოვი სანათი შენს ფერში: აირჩიე მოდელი, ზომა და ფერები. ${priceList}.`, body, active: 'custom.html' });
}

/* ═════════════════════════ გალერეა ═════════════════════════ */
export function galleryPage() {
  const body = `
<section class="section--tight" style="padding-top:2.8rem"><div class="wrap center">
  <span class="eyebrow">გალერეა</span><h1>ინტერიერში</h1>
  <p class="lead narrow">როგორ გამოიყურება სანათები ნამდვილ სივრცეებში — სახლში, კაფეში და ბავშვის ოთახში.</p>
</div></section>
<section class="section" style="padding-top:1rem"><div class="wrap">
  <div class="masonry">${gallery.map((g) => `<figure>${img(g.img, g.caption, 0)}<figcaption>${esc(g.caption)}</figcaption></figure>`).join('')}</div>
</div></section>
${ctaBlock('მეტი ფოტო და ვიდეო — ინსტაგრამზე', `ყოველდღიურად ვდებთ ახალ სანათებს და მომხმარებლების ინტერიერებს: ${site.instagramHandle}`)}`;
  return layout({ title: `ინტერიერში — ${site.brand}`, description: 'ნაქსოვი სანათები ნამდვილ ინტერიერებში: მისაღები, კაფე, ბავშვის ოთახი.', body, active: 'gallery.html' });
}

/* ═════════════════════════ გზამკვლევი ═════════════════════════ */
export function guidePage() {
  const body = `
<section class="section--tight" style="padding-top:2.8rem"><div class="wrap center">
  <span class="eyebrow">გზამკვლევი</span><h1>როგორ შევარჩიო სანათი</h1>
  <p class="lead narrow">მოდელი, ზომა, სიმაღლე და ნათურა — ოთხი კითხვა, რომელიც ყველაზე ხშირად გვესმის.</p>
</div></section>
<section class="section" style="padding-top:1rem"><div class="wrap grid grid-2">
  ${guide.map((g) => `<div class="panel"><h3>${esc(g.title)}</h3><ul>${g.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}
</div>
<div class="wrap narrow" style="margin-top:2rem"><p class="note">ეს ზოგადი ორიენტირებია. გამოგვიგზავნე ოთახის ფოტო და ზომები — კონკრეტულ რჩევას მოგცემთ.</p></div>
</section>
${ctaBlock('ზუსტი რჩევა გინდა?', 'მოგვწერე ოთახის ფოტო, ჭერის სიმაღლე და სად აპირებ ჩამოკიდებას.')}`;
  return layout({ title: `როგორ შევარჩიო სანათი — ${site.brand}`, description: 'სანათის ზომის, ჩამოკიდების სიმაღლისა და ნათურის შერჩევა: მარტივი წესები სასადილო მაგიდის, კუნძულისა და ოთახისთვის.', body, active: 'guide.html' });
}

/* ═════════════════════════ ჩვენ შესახებ ═════════════════════════ */
export function about() {
  const body = `
<section class="hero"><div class="wrap hero-grid">
  <div>
    <span class="eyebrow">ჩვენ შესახებ</span>
    <h1>ერთი ძაფი, ერთი კაუჭი, <em>ბევრი სინათლე</em></h1>
    <p class="lead">KeraCraft არის პატარა ქართული სახელოსნო, სადაც სანათები ხელით, რიგ-რიგ იქსოვება. გვჯერა, რომ შუქი ინტერიერის ყველაზე მნიშვნელოვანი დეტალია — და რომ ის შეიძლება იყოს თბილი, ცოცხალი და უნიკალური.</p>
    <div class="hero-actions"><a class="btn btn--primary" href="shop.html">სანათები</a>${igBtn('ინსტაგრამი', '', 'btn--sm')}</div>
  </div>
  <div class="hero-media">${img('collection', 'სხვადასხვა ფერის ნაქსოვი გუმბათები: კარამელი, ბორდო, ლინენი, ღამე და შოკოლადი', 0)}</div>
</div></section>
<section class="section"><div class="wrap narrow">
  <h2>როგორ ვმუშაობთ</h2>
  <p>ყოველი სანათი ხელით იქსოვება — არა ჩარხზე და არა ქარხანაში. ამიტომ თითოეულს აქვს თავისი პატარა თავისებურება, და ორი ზუსტად ერთნაირი არ არსებობს.</p>
  <h3>ფერი შენს ინტერიერს ერგება</h3>
  <p>კატალოგი მხოლოდ დასაწყისია. ნებისმიერ მოდელს შენთვის სასურველ ფერში მოვქსოვთ — საკმარისია ოთახის ფოტო გამოგვიგზავნო.</p>
  <h3>პირადი კომუნიკაცია</h3>
  <p>შეკვეთიდან მიწოდებამდე ყველა კითხვას პირადად ვპასუხობთ. მზა სანათის ფოტოს გამოგზავნამდე გაჩვენებთ.</p>
  <h3>ბიზნესებისთვის</h3>
  <p>ვამზადებთ სანათებს კაფეებისთვის, სასტუმროებისთვის და სახლის სტუმრებისთვის — ერთ სტილში, საჭირო რაოდენობით.</p>
</div></section>
<section class="section bg-white"><div class="wrap">${head('', 'რაც ჩვენთვის მნიშვნელოვანია')}<div class="grid grid-4">${values.map((v) => `<div class="value"><div class="ic">${icons[v.icon]}</div><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p></div>`).join('')}</div></div></section>
${ctaBlock('გავიცნოთ ერთმანეთი', 'ინსტაგრამზე ვაჩვენებთ, როგორ იქსოვება ყოველი სანათი.')}`;
  return layout({ title: `ჩვენ შესახებ — ${site.brand}`, description: 'KeraCraft — პატარა ქართული სახელოსნო, სადაც სანათები ხელით იქსოვება.', body, active: 'about.html', jsonld: [orgLd] });
}

/* ═════════════════════════ FAQ ═════════════════════════ */
export function faqPage() {
  const body = `
<section class="section--tight" style="padding-top:2.8rem"><div class="wrap center"><span class="eyebrow">დახმარება</span><h1>ხშირი კითხვები</h1></div></section>
<section class="section" style="padding-top:1rem"><div class="wrap narrow">
  ${faq.map((f) => `<details class="acc"><summary>${esc(f.q)}</summary><div class="acc-body">${esc(f.a)}</div></details>`).join('')}
</div></section>
${ctaBlock('პასუხი ვერ იპოვე?', 'მოგვწერე ინსტაგრამზე — გიპასუხებთ.')}`;
  return layout({
    title: `კითხვები — ${site.brand}`, description: 'ფასი, ზომები, ნათურა, მოვლა, დამზადების ვადა და მიწოდება — პასუხები ხშირ კითხვებზე.', body, active: 'faq.html',
    jsonld: [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }],
  });
}

/* ═════════════════════════ კალათა ═════════════════════════ */
export function cart() {
  const body = `
<section class="section--tight" style="padding-top:2.8rem"><div class="wrap"><span class="eyebrow">შეკვეთა</span><h1>კალათა</h1></div></section>
<section class="section" style="padding-top:.5rem"><div class="wrap cart-layout">
  <div>
    <div id="cart-root"></div>
    <div class="panel" id="order-panel" style="margin-top:1.4rem">
      <h3 style="margin-top:0">მიმღები</h3>
      <form id="order-form" onsubmit="return false">
        <div class="grid grid-2" style="gap:0 1rem">
          <div class="field"><label for="o-name">სახელი</label><input id="o-name" name="name" autocomplete="name"></div>
          <div class="field"><label for="o-phone">ტელეფონი</label><input id="o-phone" name="phone" inputmode="tel" autocomplete="tel"></div>
          <div class="field"><label for="o-city">ქალაქი</label><input id="o-city" name="city"></div>
          <div class="field"><label for="o-address">მისამართი</label><input id="o-address" name="address" autocomplete="street-address"></div>
        </div>
        <div class="field"><label for="o-note">კომენტარი</label><textarea id="o-note" name="note" placeholder="ფერის სურვილი, ვადა, კითხვა…"></textarea></div>
      </form>
      <p class="hint">მონაცემები არსად იგზავნება ავტომატურად — ისინი მხოლოდ შეკვეთის ტექსტში ჩაიწერება, რომელსაც შენ თავად აგზავნი.</p>
    </div>
  </div>
  <div id="cart-side"></div>
</div></section>`;
  return layout({ title: `კალათა — ${site.brand}`, description: 'შენი შეკვეთა — გაგზავნე ინსტაგრამით.', body, active: 'cart.html' });
}

/* ═════════════════════════ პირობები ═════════════════════════ */
export function terms() {
  const body = `
<section class="section--tight" style="padding-top:2.8rem"><div class="wrap center"><span class="eyebrow">ინფორმაცია</span><h1>მიწოდება და პირობები</h1></div></section>
<section class="section" style="padding-top:1rem"><div class="wrap narrow">
  <h2>ფასი</h2><p>${site.sizes.map((s) => `${s.label} — ${s.price} ${site.currency}`).join('; ')}. ფასი ეხება ნაქსოვ აბაჟურს; ელექტრო ნაწილს შეკვეთისას დაგიზუსტებთ.</p>
  <h2>დამზადება</h2><p>${esc(site.leadTime.ready)}. ${esc(site.leadTime.custom)}.</p>
  <h2>მიწოდება</h2><ul><li>${esc(site.delivery.tbilisi)}</li><li>${esc(site.delivery.regions)}</li><li>${esc(site.delivery.note)}</li></ul>
  <h2>გადახდა</h2><p>გადახდის გზას შეკვეთის დადასტურებისას შეგითანხმებთ.</p>
  <h2>დაბრუნება</h2><p>თუ სანათი დაზიანებული მიიღე, მოგვწერე მიღებიდან 48 საათში ფოტოთი — შევცვლით ან შეგიკეთებთ. ინდივიდუალური ფერით დამზადებული სანათი, თუ დაზიანებული არ არის, უკან არ ბრუნდება.</p>
  <h2>უსაფრთხოება</h2><p>ნაქსოვ აბაჟურთან გამოიყენე მხოლოდ LED ნათურა. ნათურა აბაჟურს არ უნდა ეხებოდეს. ელექტრო მონტაჟი ანდე კვალიფიციურ ელექტრიკოსს.</p>
  <h2>პერსონალური მონაცემები</h2><p>საიტზე შევსებული ველები არსად იგზავნება ავტომატურად — ისინი მხოლოდ შეკვეთის ტექსტს ქმნის, რომელსაც შენ თავად აგზავნი. ამ მონაცემებს ვიყენებთ მხოლოდ შეკვეთის შესასრულებლად.</p>
</div></section>`;
  return layout({ title: `მიწოდება და პირობები — ${site.brand}`, description: 'ფასი, დამზადების ვადა, მიწოდება, დაბრუნება და უსაფრთხოება.', body, active: 'terms.html' });
}

export function notFound() {
  const body = `<section class="section center" style="padding:6rem 0"><div class="wrap narrow">
  <h1>გვერდი ვერ მოიძებნა</h1><p class="lead">შესაძლოა ბმული შეიცვალა.</p>
  <p><a class="btn btn--primary" href="${site.url}/">მთავარი</a> <a class="btn btn--ghost" href="${site.url}/shop.html">სანათები</a></p></div></section>`;
  return layout({ title: `გვერდი ვერ მოიძებნა — ${site.brand}`, description: '404', body, active: '404.html', abs: true });
}
