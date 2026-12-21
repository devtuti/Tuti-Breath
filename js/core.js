/* =====================================================
   core.js — общие функции, нормализация данных, цены, тема
   ===================================================== */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ROOT = /\/(pages|tools)\//.test(location.pathname) ? "../" : "";
const asset = p => !p ? "" : (/^(https?:|data:|\/\/)/.test(p) ? p : ROOT + String(p).replace(/^\/+/, ""));
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = n => new Intl.NumberFormat("ru-RU").format(Math.round(n)) + " ₽";
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

/* ---------- иконки (inline SVG, без внешних библиотек) ---------- */
const ICONS = {
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  sparkle:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.7 1.8 1.8.7-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7z"/>',
  tag:'<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.2"/>',
  gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8M7.5 8a2.5 2.5 0 1 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 1 1 0 5"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>',
  chat:'<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.6-5A8.4 8.4 0 1 1 21 11.5z"/>',
  send:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
  camera:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
  copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  check:'<path d="M5 12.5 10 17.5 19 7"/>',
  truck:'<path d="M1 4h13v12H1zM14 8h4l3 3v5h-7"/><circle cx="5.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>',
  box:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M8 3l4 18M16 3l-4 18"/>',
  filter:'<path d="M3 5h18M6 12h12M10 19h4"/>',
  phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'
};
const icon = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ""}</svg>`;

/* ---------- справочники ---------- */
const KIND_LABEL   = { "на_разлив": "На разлив", original: "Оригинал", car: "Для машины", junior: "Детские", box: "Наборы", "глина": "Из глины", "бусины": "Из бусин" };
const GENDER_LABEL = { women: "Женский", men: "Мужской", unisex: "Унисекс" };
const FAMILY_LABEL = { "цветочные": "Цветочные", "сладкие": "Сладкие", "восточные": "Восточные и пряные", "древесные": "Древесные", "свежие": "Свежие и цитрусовые", "мускусные": "Мускусные" };

/* ---------- нормализация товаров (data/products.js остаётся как есть) ---------- */
function displayName(p) {
  const n = String(p.name || "").trim(), m = String(p.marka || "").trim();
  if (!m) return n;
  const ln = n.toLowerCase(), lm = m.toLowerCase();
  if (ln.startsWith(lm + " ") && n.length > m.length + 1) return n.slice(m.length + 1).trim();
  if (ln.endsWith(" " + lm) && n.length > m.length + 1) return n.slice(0, -(m.length + 1)).trim();
  return n;
}
(function normalize() {
  const META = (typeof PRODUCT_META !== "undefined") ? PRODUCT_META : {};
  PRODUCTS.forEach((p, i) => {
    const t = (p.tags || []).map(x => String(x).toLowerCase());
    const m = META[p.id] || {};
    p._order = i;
    p.gender = t.some(x => x === "унисекс" || x === "unisex") ? "unisex"
      : t.some(x => ["женский", "women", "woman", "girl", "для девочек"].includes(x)) ? "women"
      : t.some(x => ["мужской", "men", "man", "boy", "малчик"].includes(x)) ? "men" : "unisex";
    p.family = p.family || m.family || "";
    p.badges = [...(m.badges || []), ...(p.badges || [])];
    p.notes  = m.notes || p.notes || [];
    p.salePct = p.sale ? (Number(p.salePercent) || SITE.defaultSalePercent) : 0;
    p.sizes = (p.sizes || []).map(s => ({ label: s.label, price: Number(s.price) || 0, ml: /мл/.test(s.label) ? parseInt(s.label) : 0 }));
    p.isCover = p.type === "jewelry" || ["car", "junior", "box"].includes(p.category);
    p.brand = p.marka || KIND_LABEL[p.category] || "";
    p.title = displayName(p);
    p.minPrice = Math.min(...p.sizes.filter(s => s.price > 0).map(s => s.price), Infinity);
    if (!isFinite(p.minPrice)) p.minPrice = 0;
    p.search = [p.name, p.marka, p.category, KIND_LABEL[p.category], FAMILY_LABEL[p.family], GENDER_LABEL[p.gender], ...t, ...p.notes].join(" ").toLowerCase();
  });
})();
const byId = id => PRODUCTS.find(p => p.id === id);

/* ---------- цены и скидки ---------- */
function priceInfo(p, s) {
  const base = s ? s.price : 0;
  if (!base) return { now: 0, old: 0, pct: 0 };
  return p.salePct ? { now: Math.round(base * (100 - p.salePct) / 100), old: base, pct: p.salePct } : { now: base, old: 0, pct: 0 };
}
function fromInfo(p) {
  const arr = p.sizes.filter(s => s.price > 0);
  if (!arr.length) return null;
  const s = arr.reduce((a, b) => b.price < a.price ? b : a);
  return { size: s, ...priceInfo(p, s) };
}

/* ---------- тема ---------- */
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  store.set("tb_theme", t);
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.content = t === "dark" ? "#12151f" : "#fbf6ee";
}

/* ---------- мелочи ---------- */
let _toastT;
function toast(msg) {
  const t = $("#toast"); if (!t) return;
  t.textContent = msg; t.classList.add("show");
  clearTimeout(_toastT); _toastT = setTimeout(() => t.classList.remove("show"), 2400);
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch (e) {
    const a = document.createElement("textarea"); a.value = text; a.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(a); a.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch (_) {}
    a.remove(); return ok;
  }
}
function fmtPhone(d) { const s = String(d).replace(/\D/g, ""); return s.length === 11 ? `+${s[0]} (${s.slice(1, 4)}) ${s.slice(4, 7)}-${s.slice(7, 9)}-${s.slice(9)}` : "+" + s; }
function waLink(text) { return `https://wa.me/${SITE.whatsapp}` + (text ? `?text=${encodeURIComponent(text)}` : ""); }
function refreshCounts() {
  const f = typeof getFavorites === "function" ? getFavorites().length : 0;
  const c = typeof cartCount === "function" ? cartCount() : 0;
  $$(".js-fav-count").forEach(e => { e.textContent = f || ""; e.dataset.n = f; });
  $$(".js-cart-count").forEach(e => { e.textContent = c || ""; e.dataset.n = c; });
}
function siteBase() { return location.protocol.startsWith("http") ? location.origin : SITE.url; }
