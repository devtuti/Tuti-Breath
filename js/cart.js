/* =====================================================
   cart.js — «Список заказа»: всё уходит одним сообщением
   в WhatsApp / Telegram / MAX (без сервера)
   ===================================================== */
const CART_KEY = "tb_cart", PROMO_KEY = "tb_promo";
let cart = store.get(CART_KEY, []);

function cartCount() { return cart.reduce((a, i) => a + i.qty, 0); }
function saveCart() { store.set(CART_KEY, cart); refreshCounts(); renderCart(); }
function cartAdd(id, label, qty = 1) {
  const it = cart.find(x => x.id === id && x.label === label);
  if (it) it.qty = Math.min(99, it.qty + qty); else cart.push({ id, label, qty });
  saveCart();
}
function cartSetQty(id, label, qty) {
  const it = cart.find(x => x.id === id && x.label === label); if (!it) return;
  it.qty = qty; if (it.qty <= 0) cart = cart.filter(x => x !== it);
  saveCart();
}
function cartClear() { cart = []; saveCart(); }
function promoActive() { return store.get(PROMO_KEY, "") === SITE.promo.code; }

function cartLines() {
  return cart.map(it => {
    const p = byId(it.id); if (!p) return null;
    const s = p.sizes.find(x => x.label === it.label) || p.sizes[0];
    const pi = priceInfo(p, s);
    return { ...it, p, s, unit: pi.now, old: pi.old, pct: pi.pct };
  }).filter(Boolean);
}
function cartTotals() {
  const L = cartLines();
  const sub = L.reduce((a, l) => a + l.unit * l.qty, 0);
  const full = L.reduce((a, l) => a + (l.old || l.unit) * l.qty, 0);
  const onRequest = L.filter(l => !l.unit).length;
  let promo = 0;
  if (promoActive()) {
    const base = SITE.promo.stackWithSale ? sub : L.filter(l => !l.pct).reduce((a, l) => a + l.unit * l.qty, 0);
    promo = Math.round(base * SITE.promo.percent / 100);
  }
  return { L, sub, full, saleSave: full - sub, promo, total: sub - promo, onRequest };
}
function lineTitle(l) { return (l.p.marka ? l.p.marka + " — " : "") + l.p.title; }

function buildOrderText() {
  const T = cartTotals();
  const name = ($("#cName") || {}).value?.trim(), note = ($("#cNote") || {}).value?.trim();
  let t = "Здравствуйте! Хочу оформить заказ с сайта TutiBreath:\n\n";
  T.L.forEach((l, i) => {
    const sum = l.unit ? ` = ${fmt(l.unit * l.qty)}` : " (цену уточнить)";
    t += `${i + 1}. ${lineTitle(l)}, ${l.s.label} × ${l.qty}${sum}\n`;
  });
  t += "\n";
  if (T.saleSave > 0) t += `Скидки на товары: −${fmt(T.saleSave)}\n`;
  if (T.promo > 0) t += `Промокод ${SITE.promo.code} (−${SITE.promo.percent}%): −${fmt(T.promo)}\n`;
  t += `Итого: ${fmt(T.total)}${T.onRequest ? " + позиции по запросу" : ""}\n`;
  if (promoActive() && SITE.promo.giftMl) t += `Подарок новому клиенту: ${SITE.promo.giftMl} мл\n`;
  if (name) t += `\nИмя: ${name}`;
  if (note) t += `\nКомментарий: ${note}`;
  return t.trim();
}

function claimPromo(silent) {
  store.set(PROMO_KEY, SITE.promo.code);
  copyText(SITE.promo.code);
  renderCart();
  if (!silent) toast(`Промокод ${SITE.promo.code} скопирован и применён`);
}

function renderCart() {
  const body = $("#cartBody"), foot = $("#cartFoot"); if (!body) return;
  const T = cartTotals();
  const keepNote = ($("#cNote") || {}).value || "", keepName = ($("#cName") || {}).value;
  if (!T.L.length) {
    body.innerHTML = `<div class="cart-empty"><b>Список пуст</b>Выберите аромат и нажмите «В список».<br>Всё, что добавите, уйдёт одним сообщением.</div>`;
    foot.innerHTML = `<div class="promo-row"><input id="promoIn" placeholder="Промокод" value="${promoActive() ? esc(SITE.promo.code) : ""}" autocomplete="off"><button class="btn" id="promoBtn">Применить</button></div>
      <a class="btn amber block" href="${ROOT}pages/perfume.html">Перейти в каталог</a>`;
    bindPromo(); return;
  }
  body.innerHTML = T.L.map(l => `
    <div class="citem">
      <div class="im ${l.p.isCover ? "cover" : ""}">${l.p.image ? `<img src="${esc(asset(l.p.image))}" alt="" loading="lazy">` : ""}</div>
      <div><b>${esc(lineTitle(l))}</b><small>${esc(l.s.label)}</small><br>
        <span class="mini-qty"><button data-cq="-1" data-id="${esc(l.id)}" data-l="${esc(l.label)}" aria-label="Меньше">−</button><span>${l.qty}</span><button data-cq="1" data-id="${esc(l.id)}" data-l="${esc(l.label)}" aria-label="Больше">+</button></span>
        <button class="rm" data-cq="rm" data-id="${esc(l.id)}" data-l="${esc(l.label)}">Убрать</button></div>
      <div class="pr">${l.unit ? fmt(l.unit * l.qty) : "по запросу"}${l.old ? `<s>${fmt(l.old * l.qty)}</s>` : ""}</div>
    </div>`).join("");
  const hasMax = !!SITE.maxUrl;
  foot.innerHTML = `
    <div class="promo-row"><input id="promoIn" placeholder="Промокод" value="${promoActive() ? esc(SITE.promo.code) : ""}" autocomplete="off"><button class="btn" id="promoBtn">${promoActive() ? "Применён ✓" : "Применить"}</button></div>
    <div class="sum-line"><span>Товары</span><span>${fmt(T.sub)}${T.onRequest ? " + по запросу" : ""}</span></div>
    ${T.saleSave > 0 ? `<div class="sum-line disc"><span>Скидки на товары</span><span>−${fmt(T.saleSave)}</span></div>` : ""}
    ${T.promo > 0 ? `<div class="sum-line disc"><span>Промокод −${SITE.promo.percent}%</span><span>−${fmt(T.promo)}</span></div>` : ""}
    <div class="sum-line big"><span>Итого</span><span>${fmt(T.total)}</span></div>
    ${promoActive() && SITE.promo.giftMl ? `<div class="gift-line">🎁 Новым клиентам в подарок ${SITE.promo.giftMl} мл — напомним в сообщении</div>` : ""}
    <input class="field" id="cName" placeholder="Ваше имя (необязательно)" value="${esc(store.get("tb_name", ""))}">
    <textarea class="field" id="cNote" placeholder="Комментарий: город, пожелания"></textarea>
    <div class="send-row">
      <button class="btn wa" data-send="wa">${icon("chat")} Отправить в WhatsApp</button>
      <button class="btn" data-send="tg">${icon("send")} Telegram</button>
      ${hasMax ? `<button class="btn" data-send="max">${icon("chat")} MAX</button>` : `<button class="btn" data-send="copy">${icon("copy")} Копировать</button>`}
      ${hasMax ? `<button class="btn" data-send="copy" style="grid-column:1/-1">${icon("copy")} Скопировать список</button>` : ""}
    </div>`;
  if ($("#cNote")) $("#cNote").value = keepNote;
  if ($("#cName") && keepName !== undefined) $("#cName").value = keepName;
  bindPromo();
}
function bindPromo() {
  const b = $("#promoBtn"); if (!b) return;
  b.onclick = () => {
    const v = ($("#promoIn").value || "").trim().toUpperCase();
    if (v === SITE.promo.code.toUpperCase()) { claimPromo(); }
    else if (!v) { store.set(PROMO_KEY, ""); renderCart(); }
    else toast("Такого промокода нет");
  };
}
async function sendOrder(kind) {
  if (!cart.length) return toast("Список пуст");
  const nm = ($("#cName") || {}).value?.trim(); if (nm) store.set("tb_name", nm);
  const text = buildOrderText();
  if (kind === "wa") { window.open(waLink(text), "_blank", "noopener"); return; }
  const ok = await copyText(text);
  if (kind === "copy") return toast(ok ? "Список скопирован" : "Не удалось скопировать");
  toast("Список скопирован — вставьте его в чат");
  const url = kind === "tg" ? `https://t.me/${SITE.telegram}` : SITE.maxUrl;
  setTimeout(() => window.open(url, "_blank", "noopener"), 500);
}
document.addEventListener("click", e => {
  const q = e.target.closest("[data-cq]");
  if (q) {
    const it = cart.find(x => x.id === q.dataset.id && x.label === q.dataset.l); if (!it) return;
    if (q.dataset.cq === "rm") cartSetQty(it.id, it.label, 0); else cartSetQty(it.id, it.label, it.qty + Number(q.dataset.cq));
    return;
  }
  const s = e.target.closest("[data-send]"); if (s) sendOrder(s.dataset.send);
});
