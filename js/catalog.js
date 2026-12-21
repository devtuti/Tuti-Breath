/* =====================================================
   catalog.js — каталог: фильтры, поиск, сортировка
   (пол · тип · характер/ноты · объём · цена · скидки)
   ===================================================== */
(function () {
  const mode = document.body.dataset.catalog;            // perfume | jewelry
  const pool = PRODUCTS.filter(p => mode === "jewelry" ? p.type === "jewelry" : p.type === "perfume");
  const PAGE = 24;
  const S = { q: "", gender: "all", kind: "all", size: "all", price: "all", family: "all", sale: false, sort: "pop", limit: PAGE };

  const qs = new URLSearchParams(location.search);
  ["q", "gender", "kind", "size", "price", "family", "sort"].forEach(k => { if (qs.has(k)) S[k] = qs.get(k); });
  if (qs.get("sale") === "1") S.sale = true;

  const PRICE = { all: null, lt500: [0, 500], mid: [500, 1500], high: [1500, 3000], top: [3000, Infinity] };
  const sizeNum = l => parseInt(l);
  const refPrice = p => {
    if (S.size !== "all") { const s = p.sizes.find(x => x.ml === +S.size && x.price > 0); return s ? priceInfo(p, s).now : 0; }
    const f = fromInfo(p); return f ? f.now : 0;
  };

  /* ---------- панель фильтров ---------- */
  function chips(key, items) {
    return items.map(([v, label]) => `<button class="chip ${String(S[key]) === v ? "on" : ""}" data-f="${key}" data-v="${v}">${label}</button>`).join("");
  }
  function buildPanel() {
    const panel = $("#fpanel"); if (!panel) return;
    const fams = Object.keys(FAMILY_LABEL).filter(f => pool.some(p => p.family === f));
    const sizes = [10, 20, 30, 50, 100].filter(n => pool.some(p => p.sizes.some(s => s.ml === n && s.price > 0)));
    panel.innerHTML = `
      <div class="fgroup"><label>Для кого</label>${chips("gender", [["all", "Все"], ["women", "Женские"], ["men", "Мужские"], ["unisex", "Унисекс"]])}</div>
      <div class="fgroup"><label>Тип</label>${chips("kind", [["all", "Все"], ["на_разлив", "На разлив"], ["original", "Оригинал"], ["junior", "Детские"], ["car", "Для машины"], ["box", "Наборы"]])}</div>
      <div class="fgroup"><label>Характер</label>${chips("family", [["all", "Любой"], ...fams.map(f => [f, FAMILY_LABEL[f]])])}</div>
      <div class="fgroup"><label>Объём</label>${chips("size", [["all", "Любой"], ...sizes.map(n => [String(n), n + " мл"])])}</div>
      <div class="fgroup"><label>Цена</label>${chips("price", [["all", "Любая"], ["lt500", "до 500 ₽"], ["mid", "500–1500 ₽"], ["high", "1500–3000 ₽"], ["top", "от 3000 ₽"]])}
        <button class="chip sale-chip ${S.sale ? "on" : ""}" data-f="sale" data-v="toggle">Только со скидкой</button>
        <button class="freset" id="fReset">Сбросить всё</button></div>`;
  }

  /* ---------- фильтрация ---------- */
  function filtered() {
    const tokens = S.q.toLowerCase().split(/\s+/).filter(Boolean);
    let list = pool.filter(p => {
      if (tokens.length && !tokens.every(t => p.search.includes(t))) return false;
      if (S.gender !== "all" && p.gender !== S.gender) return false;
      if (S.kind !== "all" && p.category !== S.kind) return false;
      if (S.family !== "all" && p.family !== S.family) return false;
      if (S.size !== "all" && !p.sizes.some(s => s.ml === +S.size && s.price > 0)) return false;
      if (S.sale && !p.salePct) return false;
      const r = PRICE[S.price];
      if (r) { const v = refPrice(p); if (!v || v < r[0] || v >= r[1]) return false; }
      return true;
    });
    const pr = p => refPrice(p) || Infinity;
    const rank = p => (p.badges.includes("hit") ? 0 : p.featured ? 1 : 2);
    list.sort({
      pop: (a, b) => (b.salePct > 0) - (a.salePct > 0) || rank(a) - rank(b) || a._order - b._order,
      new: (a, b) => (b.badges.includes("new")) - (a.badges.includes("new")) || a._order - b._order,
      "price-asc": (a, b) => pr(a) - pr(b),
      "price-desc": (a, b) => (pr(b) === Infinity ? -1 : pr(a) === Infinity ? 1 : pr(b) - pr(a))
    }[S.sort] || (() => 0));
    return list;
  }

  /* ---------- вывод ---------- */
  function render(resetLimit) {
    if (resetLimit) S.limit = PAGE;
    const list = filtered(), shown = list.slice(0, S.limit);
    if (S.size !== "all") shown.forEach(p => { const s = p.sizes.find(x => x.ml === +S.size); if (s) selSize[p.id] = s.label; });
    const grid = $("#catalogGrid");
    renderGrid(grid, shown, `<div class="empty"><b>Ничего не найдено</b>Попробуйте убрать часть фильтров или пройдите подбор аромата.<br>
      <button class="btn amber" id="emptyReset">Сбросить фильтры</button> <button class="btn" data-quiz>Подобрать аромат</button></div>`);
    $("#resCount").textContent = list.length ? `Найдено: ${list.length}` : "";
    const more = $("#loadMore");
    if (list.length > S.limit) { more.hidden = false; more.querySelector("button").textContent = `Показать ещё (${list.length - S.limit})`; } else more.hidden = true;
    const active = ["gender", "kind", "size", "price", "family"].filter(k => S[k] !== "all").length + (S.sale ? 1 : 0);
    const fc = $("#fCount"); if (fc) fc.textContent = active ? ` · ${active}` : "";
    $$("#fpanel .chip").forEach(c => { const k = c.dataset.f; c.classList.toggle("on", k === "sale" ? S.sale : String(S[k]) === c.dataset.v); });
    // адрес с фильтрами можно отправить другу
    const u = new URL(location.href);
    ["q", "gender", "kind", "size", "price", "family", "sort"].forEach(k => { (S[k] && S[k] !== "all" && !(k === "sort" && S[k] === "pop")) ? u.searchParams.set(k, S[k]) : u.searchParams.delete(k); });
    S.sale ? u.searchParams.set("sale", "1") : u.searchParams.delete("sale");
    history.replaceState(null, "", u);
  }
  function reset() { Object.assign(S, { q: "", gender: "all", kind: "all", size: "all", price: "all", family: "all", sale: false, sort: "pop", limit: PAGE }); $("#catQ").value = ""; const s = $("#sortSel"); if (s) s.value = "pop"; render(); }

  /* ---------- события ---------- */
  buildPanel();
  document.addEventListener("click", e => {
    const c = e.target.closest("#fpanel [data-f]");
    if (c) { const k = c.dataset.f; if (k === "sale") S.sale = !S.sale; else S[k] = c.dataset.v; render(true); return; }
    if (e.target.id === "fReset" || e.target.id === "emptyReset") reset();
    if (e.target.closest("#loadMore button")) { S.limit += PAGE; render(); }
  });
  $("#catQ").value = S.q;
  $("#catQ").oninput = e => { S.q = e.target.value.trim(); render(true); };
  $("#catQx").onclick = () => { $("#catQ").value = ""; S.q = ""; render(true); };
  const sort = $("#sortSel"); if (sort) { sort.value = S.sort; sort.onchange = e => { S.sort = e.target.value; render(true); }; }
  const fb = $("#fToggle"); if (fb) fb.onclick = () => $("#fpanel").classList.toggle("open");
  if (qs.has("gender") || qs.has("kind") || qs.has("family") || qs.has("size") || qs.has("price") || qs.get("sale") === "1") $("#fpanel")?.classList.add("open");
  render();

  /* ---------- schema.org: список товаров для поисковиков ---------- */
  const items = pool.filter(p => p.minPrice && p.image).slice(0, 60).map((p, i) => ({
    "@type": "ListItem", position: i + 1,
    item: { "@type": "Product", name: (p.marka ? p.marka + " " : "") + p.title, image: SITE.url + "/" + p.image,
      brand: p.marka ? { "@type": "Brand", name: p.marka } : undefined,
      offers: { "@type": "Offer", priceCurrency: "RUB", price: String(priceInfo(p, fromInfo(p).size).now), availability: "https://schema.org/InStock", url: SITE.url + location.pathname + "?p=" + p.id } }
  }));
  if (items.length) { const s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", itemListElement: items }); document.head.appendChild(s); }
})();
