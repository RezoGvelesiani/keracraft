# KeraCraft — ხელნაკეთი ნაქსოვი სანათები

სტატიკური საიტი (HTML/CSS/JS, სერვერის გარეშე). გვერდები იწერება `src/`-ის მონაცემებიდან.

**საიტი:** https://rezogvelesiani.github.io/keracraft/

რეპოზიტორია public-ია; GitHub Pages ემსახურება ბრენჩს, საქაღალდე `/ (root)`.
თუ საიტი არ განახლდა, შეამოწმე: Settings → Pages → Source.

## რა სად იცვლება

| რა | ფაილი |
|---|---|
| ფასები (80 / 90 ₾), ზომები, ინსტაგრამი, WhatsApp, ტელეფონი, ვადები, მიწოდება | `src/data/site.mjs` |
| სანათები: სახელი, კოლექცია, ფერი, ტექსტი, ფოტო | `src/data/products.mjs` |
| ფერების პალიტრა, გზამკვლევი, კითხვები, გალერეა | `src/data/content.mjs` |
| დიზაინი და ფერები | `assets/css/style.css` (ზედა `:root`) |

შეცვლის შემდეგ:

```bash
npm run deploy     # აწყობს გვერდებს, აკეთებს commit-ს და ტვირთავს main-ში
```

## ❗ შესამოწმებელია

- **ზომები** — `site.mjs` → `sizes[].dims` (ახლა `null`: საიტზე წერია „ზომას მოგწერთ“). ჩაწერე მაგ. `'Ø 30 სმ'`.
- **WhatsApp / ტელეფონი** — ცარიელი ველი საიტზე არ ჩანს; შეავსე და ღილაკები გამოჩნდება.
- **დამზადების ვადა და მიწოდება** — `leadTime` და `delivery`; ახლა ზოგადი ტექსტია.
- **ცალკეული მოდელის სხვა ფასი** — `products.mjs`-ში დაუმატე `sizes: [...]`.

## ახალი სანათი

1. ფოტო (3:4, ვერტიკალური) → `assets/img/lamps/`:
   ```bash
   convert photo.jpg -resize 900x1200 -quality 84 assets/img/lamps/slug.jpg
   convert photo.jpg -resize 900x1200 -quality 80 assets/img/lamps/slug.webp
   convert photo.jpg -resize 480x640  -quality 78 "assets/img/lamps/slug@sm.webp"
   ```
2. `products.mjs`-ში დააკოპირე არსებული ბლოკი და შეცვალე `slug`, `name`, `img`, ტექსტები.
3. `npm run deploy`.

## შეკვეთა

კალათა ინახება ბრაუზერში. „შეკვეთა ინსტაგრამით“ აკოპირებს შეკვეთის ტექსტს და ხსნის
`ig.me/m/keracraft_` ჩატს. WhatsApp-ის ნომრის ჩაწერის შემდეგ WhatsApp-ის ღილაკიც ჩნდება.

განვითარების გეგმა — `PLAN.md`.
