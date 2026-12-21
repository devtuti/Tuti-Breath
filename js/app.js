/* =====================================================
   app.js — главная страница
   ===================================================== */
(function () {
  const perfumes = PRODUCTS.filter(p => p.type === "perfume");
  const razliv = perfumes.filter(p => ["на_разлив", "original"].includes(p.category) && p.image);

  /* ---------- Аромат дня (меняется каждый день сам) ---------- */
  (function scentOfDay() {
    if (!razliv.length) return;
    const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
    const p = (SITE.scentOfDay && byId(SITE.scentOfDay)) || razliv[day % razliv.length];
    const f = fromInfo(p);
    $("#sotdImg").src = asset(p.image); $("#sotdImg").alt = `${p.brand} ${p.title}`;
    $("#sotdName").textContent = (p.marka ? p.marka + " " : "") + p.title;
    $("#sotdPrice").textContent = f ? `от ${fmt(f.now)} · ${f.size.label}` : "Аромат дня";
    $("#sotd").onclick = () => openProduct(p.id);
  })();

  /* ---------- акция: подставляем значения из data/config.js ---------- */
  $$("[data-promo-code]").forEach(e => e.textContent = SITE.promo.code);
  $$("[data-promo-pct]").forEach(e => e.textContent = SITE.promo.percent);
  $$("[data-promo-gift]").forEach(e => e.textContent = SITE.promo.giftMl);
  if (!SITE.promo.giftMl) $$("[data-gift-block]").forEach(e => e.remove());

  /* ---------- сетки ---------- */
  const hits = perfumes.filter(p => p.badges.includes("hit"));
  renderGrid($("#gridHits"), (hits.length ? hits : perfumes.filter(p => p.featured)).slice(0, 8));
  const news = perfumes.filter(p => p.badges.includes("new"));
  if (news.length) renderGrid($("#gridNew"), news.slice(0, 4)); else $("#secNew").remove();

  const sales = PRODUCTS.filter(p => p.salePct);
  if (sales.length) renderGrid($("#gridSale"), sales.slice(0, 8)); else $("#secSale").remove();

  const jew = PRODUCTS.filter(p => p.type === "jewelry" && p.image).sort((a, b) => (b.featured | 0) - (a.featured | 0) || a._order - b._order);
  if (jew.length) renderGrid($("#gridJewelry"), jew.slice(0, 4)); else $("#secJewelry").remove();

  /* ---------- отзывы (скрыты, пока список пуст) ---------- */
  const rv = (typeof REVIEWS !== "undefined" ? REVIEWS : []).filter(r => r.image || r.text);
  if (rv.length) {
    $("#reviewsRow").innerHTML = rv.map(r => `<figure class="review" style="margin:0">
      ${r.image ? `<img src="${esc(asset(r.image))}" alt="Отзыв клиента${r.name ? " — " + esc(r.name) : ""}" loading="lazy" data-zoom="${esc(asset(r.image))}">` : ""}
      <div>${r.name ? `<b>${esc(r.name)}</b>` : ""}${r.text ? esc(r.text) : ""}</div></figure>`).join("");
  } else $("#secReviews").remove();

  /* ---------- schema.org ---------- */
  const ld = {
    "@context": "https://schema.org", "@type": "Store", name: "TutiBreath Parfume", url: SITE.url,
    image: SITE.url + "/images/logo/og.jpg", telephone: "+" + SITE.whatsapp,
    description: "Парфюмерия на разлив и оригинальные ароматы, бижутерия из глины и бусин. Доставка по России.",
    address: { "@type": "PostalAddress", addressLocality: SITE.city, addressCountry: "RU" }
  };
  const s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(ld); document.head.appendChild(s);
})();
