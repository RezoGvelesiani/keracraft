/* KeraCraft — მენიუ, ფილტრი, ზომა, კალათა და შეკვეთა ინსტაგრამით */
(function () {
  'use strict';
  var KEY = 'keracraft_cart_v1';
  var CFG = window.SITE || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  /* ── კალათა ─────────────────────────────────────────── */
  function read() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function write(items) { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {} paintCount(); }
  function keyOf(i) { return i.slug + '|' + i.size; }
  function add(p, qty) {
    var items = read(), k = keyOf(p);
    var hit = items.filter(function (i) { return keyOf(i) === k; })[0];
    if (hit) hit.qty += qty || 1; else { p.qty = qty || 1; items.push(p); }
    write(items);
  }
  function setQty(k, q) { write(read().map(function (i) { if (keyOf(i) === k) i.qty = q; return i; }).filter(function (i) { return i.qty > 0; })); }
  function count() { return read().reduce(function (s, i) { return s + i.qty; }, 0); }
  function total() { return read().reduce(function (s, i) { return s + i.price * i.qty; }, 0); }
  function money(v) { return v + ' ' + (CFG.currency || '₾'); }
  function paintCount() {
    var n = count();
    $$('[data-cart-count]').forEach(function (el) { el.textContent = n; el.style.display = n ? '' : 'none'; });
  }

  /* ── ტოსტი ─────────────────────────────────────────── */
  var toastEl;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastEl._t); toastEl._t = setTimeout(function () { toastEl.classList.remove('show'); }, 2800);
  }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).catch(function () { fallback(text); });
    fallback(text);
    function fallback(t) {
      var ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta);
    }
  }

  /* ── მენიუ ─────────────────────────────────────────── */
  function initNav() {
    var burger = $('.burger'), nav = $('.nav');
    if (!burger || !nav) return;
    var back = document.createElement('div'); back.className = 'nav-backdrop'; document.body.appendChild(back);
    var close = document.createElement('button'); close.className = 'nav-close'; close.setAttribute('aria-label', 'მენიუს დახურვა');
    close.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    nav.insertBefore(close, nav.firstChild);
    function toggle(open) {
      nav.classList.toggle('open', open); back.classList.toggle('show', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false'); document.body.style.overflow = open ? 'hidden' : '';
    }
    burger.addEventListener('click', function () { toggle(!nav.classList.contains('open')); });
    back.addEventListener('click', function () { toggle(false); });
    close.addEventListener('click', function () { toggle(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });
  }

  /* ── ფილტრი: კოლექცია + ფერი ───────────────────────── */
  function initFilters() {
    var groups = $$('[data-filter-group]');
    if (!groups.length) return;
    var state = { coll: 'all', color: 'all' };
    function apply() {
      var shown = 0;
      $$('[data-card]').forEach(function (c) {
        var ok = (state.coll === 'all' || c.dataset.coll === state.coll) && (state.color === 'all' || c.dataset.color === state.color);
        c.style.display = ok ? '' : 'none'; if (ok) shown++;
      });
      var e = $('#no-results'); if (e) e.style.display = shown ? 'none' : '';
    }
    groups.forEach(function (g) {
      var key = g.dataset.filterGroup;
      $$('.filter', g).forEach(function (b) {
        b.addEventListener('click', function () {
          state[key] = b.dataset.val;
          $$('.filter', g).forEach(function (x) { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
          apply();
          if (key === 'coll') history.replaceState(null, '', state.coll === 'all' ? location.pathname : '#' + state.coll);
        });
      });
    });
    var h = location.hash.replace('#', '');
    var t = h && $('[data-filter-group="coll"] .filter[data-val="' + h + '"]');
    if (t) t.click();
  }

  /* ── პროდუქტის გვერდი: ზომა და ფოტოები ─────────────── */
  function initPdp() {
    var box = $('#pdp'); if (!box) return;
    var price = $('#pdp-price'), btn = $('#pdp-add'), ig = $('#pdp-ig');
    function sync() {
      var on = $('.size.on', box); if (!on) return;
      price.textContent = money(+on.dataset.price);
      var p = JSON.parse(btn.dataset.base); p.size = on.dataset.id; p.sizeLabel = on.dataset.label; p.price = +on.dataset.price;
      btn.dataset.add = JSON.stringify(p);
      if (ig) ig.dataset.msg = 'გამარჯობა! მაინტერესებს სანათი „' + p.name + '“, ზომა: ' + p.sizeLabel + ' (' + money(p.price) + ').';
    }
    $$('.size', box).forEach(function (s) {
      s.addEventListener('click', function () { $$('.size', box).forEach(function (x) { x.classList.toggle('on', x === s); x.setAttribute('aria-pressed', x === s); }); sync(); });
    });
    $$('.thumbs button').forEach(function (t) {
      t.addEventListener('click', function () {
        var main = $('.pdp-main'); main.querySelector('source').srcset = t.dataset.webp; main.querySelector('img').src = t.dataset.jpg;
        $$('.thumbs button').forEach(function (x) { x.classList.toggle('on', x === t); });
      });
    });
    sync();
  }

  /* ── „კალათაში“ და „მოგვწერე“ ─────────────────────── */
  function initClicks() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-add]');
      if (a) { e.preventDefault(); add(JSON.parse(a.dataset.add), 1); toast('დაემატა კალათაში'); return; }
      var m = e.target.closest('[data-ig-msg]');
      if (m) { e.preventDefault(); sendIg(m.dataset.msg || ''); return; }
      var t = e.target;
      if (t.dataset.inc) { var i = read().filter(function (x) { return keyOf(x) === t.dataset.inc; })[0]; setQty(t.dataset.inc, i.qty + 1); renderCart(); }
      else if (t.dataset.dec) { var j = read().filter(function (x) { return keyOf(x) === t.dataset.dec; })[0]; setQty(t.dataset.dec, j.qty - 1); renderCart(); }
      else if (t.dataset.del) { setQty(t.dataset.del, 0); renderCart(); toast('წაიშალა'); }
    });
  }

  function sendIg(text) {
    if (text) { copy(text); toast('ტექსტი დაკოპირდა — ჩასვი ჩატში'); }
    window.open(CFG.instagramDm, '_blank', 'noopener');
  }
  function sendWa(text) { window.open('https://wa.me/' + CFG.whatsapp + '?text=' + encodeURIComponent(text), '_blank', 'noopener'); }

  /* ── ფორმის ველები ─────────────────────────────────── */
  function val(form, n) { var el = form && form.querySelector('[name="' + n + '"]'); return el ? el.value.trim() : ''; }
  function contactLines(form) {
    var out = [];
    [['name', 'სახელი'], ['phone', 'ტელეფონი'], ['city', 'ქალაქი'], ['address', 'მისამართი'], ['note', 'კომენტარი']].forEach(function (f) {
      var v = val(form, f[0]); if (v) out.push(f[1] + ': ' + v);
    });
    return out;
  }

  /* ── კალათის გვერდი ────────────────────────────────── */
  function orderText() {
    var lines = ['ახალი შეკვეთა — ' + CFG.brand];
    read().forEach(function (i, n) { lines.push((n + 1) + '. ' + i.name + ' · ' + i.sizeLabel + ' × ' + i.qty + ' — ' + money(i.price * i.qty)); });
    lines.push('ჯამი: ' + money(total()) + ' (+ მიწოდება)');
    var c = contactLines($('#order-form')); if (c.length) { lines.push(''); lines = lines.concat(c); }
    return lines.join('\n');
  }
  function renderCart() {
    var host = $('#cart-root'); if (!host) return;
    var side = $('#cart-side'), items = read();
    if (!items.length) {
      host.innerHTML = '<div class="empty"><h2>კალათა ცარიელია</h2><p class="muted">აირჩიე სანათი კატალოგიდან.</p><a class="btn btn--primary" href="shop.html">სანათების ნახვა</a></div>';
      if (side) side.innerHTML = ''; var f = $('#order-panel'); if (f) f.style.display = 'none'; return;
    }
    var f2 = $('#order-panel'); if (f2) f2.style.display = '';
    host.innerHTML = items.map(function (i) {
      var k = keyOf(i);
      return '<div class="cart-item"><img src="assets/img/lamps/' + i.img + '@sm.webp" alt="">' +
        '<div><b>' + i.name + '</b><div class="meta">' + i.sizeLabel + ' · ' + money(i.price) + '</div>' +
        '<button class="link-del" data-del="' + k + '">წაშლა</button></div>' +
        '<div style="text-align:right"><span class="qty"><button data-dec="' + k + '" aria-label="შემცირება">−</button><span>' + i.qty + '</span><button data-inc="' + k + '" aria-label="გაზრდა">+</button></span>' +
        '<div style="font-weight:700;margin-top:.4rem">' + money(i.price * i.qty) + '</div></div></div>';
    }).join('');
    if (side) {
      side.innerHTML = '<div class="summary"><h3 style="margin-top:0">შეკვეთა</h3>' +
        '<div class="row"><span>სანათები (' + count() + ')</span><span>' + money(total()) + '</span></div>' +
        '<div class="row"><span>მიწოდება</span><span>დაზუსტდება</span></div>' +
        '<div class="row total"><span>ჯამი</span><span>' + money(total()) + '</span></div>' +
        '<div class="stack" style="margin-top:1.1rem">' +
        '<button class="btn btn--ig btn--block" id="send-ig">შეკვეთა ინსტაგრამით</button>' +
        (CFG.whatsapp ? '<button class="btn btn--wa btn--block" id="send-wa">WhatsApp-ით</button>' : '') +
        '<button class="btn btn--ghost btn--block" id="copy-order">ტექსტის კოპირება</button></div>' +
        '<p class="hint">ინსტაგრამის ღილაკი შეკვეთის ტექსტს აკოპირებს და გიხსნის ჩატს — უბრალოდ ჩასვი და გააგზავნე.</p></div>';
      $('#send-ig').addEventListener('click', function () { sendIg(orderText()); });
      var w = $('#send-wa'); if (w) w.addEventListener('click', function () { sendWa(orderText()); });
      $('#copy-order').addEventListener('click', function () { copy(orderText()); toast('შეკვეთის ტექსტი დაკოპირდა'); });
    }
  }

  /* ── ინდივიდუალური შეკვეთა ─────────────────────────── */
  function initCustom() {
    var form = $('#custom-form'); if (!form) return;
    $$('.swatch-pick', form).forEach(function (b) {
      b.addEventListener('click', function () { b.classList.toggle('on'); b.setAttribute('aria-pressed', b.classList.contains('on')); });
    });
    function text() {
      var colors = $$('.swatch-pick.on', form).map(function (b) { return b.dataset.name; });
      var lines = ['ინდივიდუალური შეკვეთა — ' + CFG.brand,
        'მოდელი: ' + val(form, 'model'), 'ზომა: ' + val(form, 'size'), 'რაოდენობა: ' + (val(form, 'qty') || '1'),
        'ფერები: ' + (colors.length ? colors.join(', ') : 'დაგვეხმარეთ შერჩევაში')];
      return lines.concat(contactLines(form)).join('\n');
    }
    $('#custom-ig').addEventListener('click', function (e) { e.preventDefault(); sendIg(text() + '\n\n(ოთახის ფოტოს აქვე გამოგიგზავნით)'); });
    var w = $('#custom-wa'); if (w) w.addEventListener('click', function (e) { e.preventDefault(); sendWa(text()); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    paintCount(); initNav(); initFilters(); initPdp(); initClicks(); renderCart(); initCustom();
  });
})();
