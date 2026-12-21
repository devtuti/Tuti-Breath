/* =====================================================
   cards.js — карточки товаров, окно товара, объём, похожие
   ===================================================== */
const selSize = {};                       // id -> выбранный объём
const PREF_SIZES = ["10 мл", "20 мл", "30 мл", "50 мл", "100 мл"];
let modalState = { id: null, label: null, qty: 1 };

function curSize(p) { return p.sizes.find(s => s.label === selSize[p.id]) || p.sizes[0]; }
function cardSizes(p) {
  let list = p.sizes.filter(s => PREF_SIZES.includes(s.label));
  if (list.length < 2) list = p.sizes.slice(0, 5);
  const cur = curSize(p);
  if (cur && !list.includes(cur)) list = p.sizes.filter(s => list.includes(s) || s === cur);
  return list;
}
function priceHTML(p, s) {
  const pi = priceInfo(p, s);
  if (!pi.now) return '<span class="ask">Цена по запросу</span>';
  return `<span class="now ${pi.pct ? "sale" : ""}">${fmt(pi.now)}</span>${pi.old ? `<s>${fmt(pi.old)}</s>` : ""}`;
}
function imgHTML(p, eager) {
  const alt = esc([p.marka, p.title].filter(Boolean).join(" ") + (p.category === "на_разлив" ? " — духи на разлив" : ""));
  return p.image
    ? `<img src="${esc(asset(p.image))}" alt="${alt}" ${eager ? "" : 'loading="lazy"'} decoding="async" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'ph',textContent:'TB'}))">`
    : '<span class="ph">TB</span>';
}
function badgesHTML(p) {
  let h = "";
  if (p.salePct) h += `<span class="bdg sale">−${p.salePct}%</span>`;
  if (p.badges.includes("hit")) h += '<span class="bdg hit">Хит</span>';
  if (p.badges.includes("new")) h += '<span class="bdg new">Новинка</span>';
  return h ? `<div class="badges">${h}</div>` : "";
}
function productCard(p, eager) {
  const s = curSize(p), fav = isFavorite(p.id);
  const chips = p.sizes.length > 1
    ? `<div class="chips" role="group" aria-label="Объём">${cardSizes(p).map(x => `<button class="chip ${x.label === s.label ? "on" : ""}" data-act="size" data-label="${esc(x.label)}">${esc(x.label)}</button>`).join("")}</div>`
    : (s && s.label ? `<div class="chips"><span class="chip on" style="pointer-events:none">${esc(s.label)}</span></div>` : "");
  return `<article class="card" data-id="${esc(p.id)}">
    <div class="card-img ${p.isCover ? "cover" : ""}" data-act="open">
      ${badgesHTML(p)}
      <button class="fav ${fav ? "on" : ""}" data-act="fav" aria-label="В избранное">${icon("heart")}</button>
      ${imgHTML(p, eager)}
    </div>
    <div class="card-body">
      <div class="brand">${esc(p.brand)}</div>
      <h3 class="name" data-act="open">${esc(p.title)}</h3>
      ${chips}
      <div class="price">${priceHTML(p, s)}</div>
      <button class="btn-add" data-act="add">${icon("plus")} В список</button>
    </div>
  </article>`;
}
function renderGrid(el, list, emptyHTML) {
  el.innerHTML = list.length ? list.map((p, i) => productCard(p, i < 4)).join("") : (emptyHTML || "");
}

/* ---------- клики по карточкам (делегирование) ---------- */
document.addEventListener("click", e => {
  const el = e.target.closest("[data-act]"); if (!el) return;
  const card = el.closest(".card[data-id]"); if (!card) return;
  const p = byId(card.dataset.id); if (!p) return;
  const act = el.dataset.act;
  if (act === "open") { if (typeof closeOverlays === "function") closeOverlays(); openProduct(p.id); }
  else if (act === "fav") {
    e.stopPropagation();
    const on = toggleFavorite(p.id);
    el.classList.toggle("on", on);
  }
  else if (act === "size") {
    selSize[p.id] = el.dataset.label;
    $$(".chip", card).forEach(c => c.classList.toggle("on", c === el));
    $(".price", card).innerHTML = priceHTML(p, curSize(p));
  }
  else if (act === "add") {
    const s = curSize(p);
    cartAdd(p.id, s.label, 1);
    el.classList.add("done"); el.innerHTML = icon("check") + " Добавлено";
    setTimeout(() => { el.classList.remove("done"); el.innerHTML = icon("plus") + " В список"; }, 1300);
    toast(`${p.title}, ${s.label} — в списке заказа`);
  }
});

/* ---------- окно товара ---------- */
function descOf(p) {
  let d = String(p.description || "").replace(/\s+\./g, ".").trim();
  if (d) d = d[0].toUpperCase() + d.slice(1);
  if (p.category === "на_разлив") d = (d || "Парфюмерия на разлив.") + " Выберите нужный объём — цена посчитается сама.";
  return d;
}
function similarTo(p) {
  const perfume = ["на_разлив", "original"].includes(p.category);
  return PRODUCTS.filter(x => x.id !== p.id && x.image && (perfume ? ["на_разлив", "original"].includes(x.category) : x.category === p.category) && x.type === p.type)
    .map(x => {
      let s = 0;
      if (x.gender === p.gender) s += 2; else if (x.gender === "unisex" || p.gender === "unisex") s += 1; else s -= 3;
      if (p.family && x.family === p.family) s += 4;
      if (p.marka && x.marka === p.marka) s += 2;
      if (x.badges.includes("hit")) s += .5;
      return { x, s };
    }).filter(o => o.s > 0).sort((a, b) => b.s - a.s || a.x._order - b.x._order).slice(0, 6).map(o => o.x);
}
function modalSize() { const p = byId(modalState.id); return p.sizes.find(s => s.label === modalState.label) || p.sizes[0]; }
function updateModalPrice() {
  const p = byId(modalState.id), s = modalSize(), pi = priceInfo(p, s), q = modalState.qty;
  const sum = $("#mSum"), note = $("#mNote");
  if (!pi.now) { sum.className = "sum"; sum.innerHTML = '<span style="font-size:20px">Цена по запросу</span>'; note.textContent = "Напишите нам — уточним стоимость."; }
  else {
    sum.className = "sum" + (pi.pct ? " sale" : "");
    sum.innerHTML = fmt(pi.now * q) + (pi.old ? `<s>${fmt(pi.old * q)}</s>` : "");
    const ml = s.ml && ["на_разлив", "original"].includes(p.category) ? `≈ ${fmt(pi.now / s.ml)} за 1 мл` : "";
    note.textContent = [q > 1 ? `${fmt(pi.now)} × ${q}` : "", ml, pi.pct ? `скидка ${pi.pct}%` : ""].filter(Boolean).join(" · ");
  }
  $("#mQty").textContent = q;
  $$("#mSizes .chip").forEach(c => c.classList.toggle("on", c.dataset.label === modalState.label));
}
function openProduct(id) {
  const p = byId(id); if (!p) return;
  const el = $("#productModal"); if (!el) return;
  modalState = { id, label: curSize(p).label, qty: 1 };
  const tags = [GENDER_LABEL[p.gender] && p.type === "perfume" ? GENDER_LABEL[p.gender] : "", KIND_LABEL[p.category], p.family ? FAMILY_LABEL[p.family] : "", ...p.notes].filter(Boolean);
  const sim = similarTo(p);
  el.innerHTML = `<div class="mback" data-mclose></div>
  <article class="mbox" role="dialog" aria-modal="true" aria-label="${esc(p.title)}">
    <button class="mclose" data-mclose aria-label="Закрыть">${icon("x")}</button>
    <div class="modal-img ${p.isCover ? "cover" : ""}">${badgesHTML(p)}${imgHTML(p, true)}</div>
    <div class="modal-info">
      <div><div class="brand">${esc(p.brand)}</div><h2>${esc(p.title)}</h2></div>
      ${tags.length ? `<div class="tags">${tags.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>` : ""}
      ${descOf(p) ? `<p class="desc">${esc(descOf(p))}</p>` : ""}
      ${p.sizes.length > 1 ? `<div><div class="lbl">Объём</div><div class="chips" id="mSizes">${p.sizes.map(s => `<button class="chip" data-label="${esc(s.label)}">${esc(s.label)}</button>`).join("")}</div></div>` : `<div id="mSizes"></div>`}
      <div><div class="lbl">Количество</div><div class="qty"><button data-m="minus" aria-label="Меньше">−</button><b id="mQty">1</b><button data-m="plus" aria-label="Больше">+</button></div></div>
      <div class="total-row"><div><div class="sum" id="mSum"></div><small id="mNote"></small></div></div>
      <div class="macts">
        <button class="btn primary" data-m="add">${icon("plus")} В список заказа</button>
        <button class="btn wa" data-m="wa">${icon("chat")} Заказать сразу</button>
        <button class="btn icon-btn ${isFavorite(p.id) ? "on" : ""}" data-m="fav" aria-label="В избранное">${icon("heart")}</button>
        <button class="btn icon-btn" data-m="share" aria-label="Поделиться">${icon("share")}</button>
      </div>
      ${sim.length ? `<div class="similar"><div class="lbl">Похожие ароматы</div><div class="sim-row">${sim.map(x => `<button class="sim" data-m="sim" data-id="${esc(x.id)}"><div class="im ${x.isCover ? "cover" : ""}">${imgHTML(x)}</div><span>${esc(x.title)}</span></button>`).join("")}</div></div>` : ""}
    </div>
  </article>`;
  el.classList.add("open"); document.body.classList.add("lock");
  updateModalPrice();
  try { const u = new URL(location.href); u.searchParams.set("p", id); history.replaceState(null, "", u); } catch (e) {}
  setTimeout(() => $(".mclose", el)?.focus({ preventScroll: true }), 30);
}
function closeProduct() {
  const el = $("#productModal"); if (!el || !el.classList.contains("open")) return;
  el.classList.remove("open"); el.innerHTML = "";
  if (!$$(".modal.open,.drawer.open,.sover.open").length) document.body.classList.remove("lock");
  try { const u = new URL(location.href); u.searchParams.delete("p"); history.replaceState(null, "", u); } catch (e) {}
}
function modalOrderText() {
  const p = byId(modalState.id), s = modalSize(), pi = priceInfo(p, s);
  let t = `Здравствуйте! Хочу заказать с сайта TutiBreath: ${p.marka ? p.marka + " — " : ""}${p.title}, ${s.label} × ${modalState.qty}`;
  t += pi.now ? ` = ${fmt(pi.now * modalState.qty)}.` : " (подскажите цену).";
  if (promoActive()) t += ` Промокод ${SITE.promo.code}.`;
  return t;
}
document.addEventListener("click", async e => {
  const root = $("#productModal"); if (!root || !root.classList.contains("open") || !root.contains(e.target)) return;
  if (e.target.closest("[data-mclose]")) return closeProduct();
  const chip = e.target.closest("#mSizes .chip");
  if (chip) { modalState.label = chip.dataset.label; selSize[modalState.id] = chip.dataset.label; return updateModalPrice(); }
  const b = e.target.closest("[data-m]"); if (!b) return;
  const p = byId(modalState.id), m = b.dataset.m;
  if (m === "plus") { modalState.qty = Math.min(99, modalState.qty + 1); updateModalPrice(); }
  else if (m === "minus") { modalState.qty = Math.max(1, modalState.qty - 1); updateModalPrice(); }
  else if (m === "add") { cartAdd(p.id, modalSize().label, modalState.qty); toast(`${p.title} — добавлено в список`); closeProduct(); }
  else if (m === "wa") window.open(waLink(modalOrderText()), "_blank", "noopener");
  else if (m === "fav") { b.classList.toggle("on", toggleFavorite(p.id)); }
  else if (m === "sim") openProduct(b.dataset.id);
  else if (m === "share") {
    const url = siteBase() + location.pathname + "?p=" + p.id;
    const data = { title: `TutiBreath — ${p.title}`, text: `${p.marka ? p.marka + " " : ""}${p.title} — TutiBreath`, url };
    if (navigator.share) { try { await navigator.share(data); } catch (_) {} }
    else toast((await copyText(url)) ? "Ссылка скопирована" : "Не удалось скопировать");
  }
});
