/* =====================================================
   layout.js — шапка, меню, футер, поиск, корзина, окна.
   Одна точка правки вместо копирования кода в каждую страницу.
   ===================================================== */
(function () {
  const page = document.body.dataset.page || "";
  const L = {
    home: ROOT + "index.html", perfume: ROOT + "pages/perfume.html", jewelry: ROOT + "pages/jewelry.html",
    fav: ROOT + "pages/favorites.html", delivery: ROOT + "pages/delivery.html", contact: ROOT + "pages/contact.html",
    sales: ROOT + "index.html#sales"
  };
  const act = k => page === k ? " active" : "";

  /* ---------- контакты ---------- */
  function contactItems() {
    return [
      { cls: "wa", ic: "chat", l: "WhatsApp*", v: fmtPhone(SITE.whatsapp), h: `https://wa.me/${SITE.whatsapp}` },
      { ic: "send", l: "Telegram", v: "@" + SITE.telegram, h: `https://t.me/${SITE.telegram}` },
      SITE.maxUrl && { ic: "chat", l: "MAX", v: "Написать в MAX", h: SITE.maxUrl },
      { ic: "camera", l: "Instagram*", v: "@" + SITE.instagram, h: `https://instagram.com/${SITE.instagram}` }
    ].filter(Boolean);
  }
  const contactHTML = () => contactItems().map(c => `<a class="cbox ${c.cls || ""}" href="${c.h}" target="_blank" rel="noopener"><span class="ci">${icon(c.ic)}</span><span><small>${c.l}</small><b>${c.v}</b></span></a>`).join("");

  /* ---------- сборка ---------- */
  const ann = SITE.announce || [];
  const html = `
  <div class="announce" id="announce" role="button" tabindex="0" aria-label="Забрать скидку">${ann.map((t, i) => `<span class="${i ? "" : "on"}">${esc(t)}</span>`).join("")}</div>
  <header class="header">
    <a class="logo" href="${L.home}" aria-label="TutiBreath — главная"><img src="${ROOT}images/logo/logo-300.webp" alt="" width="44" height="44"><span class="logo-t"><b>TutiBreath</b><small>PARFUME</small></span></a>
    <nav class="nav" aria-label="Основное меню">
      <a class="${act("perfume")}" href="${L.perfume}">Парфюм</a>
      <a class="${act("jewelry")}" href="${L.jewelry}">Бижутерия</a>
      <a class="hot" href="${L.sales}"><i class="pulse"></i>Скидки</a>
      <a class="${act("delivery")}" href="${L.delivery}">Доставка</a>
      <a class="${act("contact")}" href="${L.contact}">Контакты</a>
    </nav>
    <button class="hbtn" id="btnSearch" aria-label="Поиск">${icon("search")}</button>
    <button class="hbtn" id="btnTheme" aria-label="Сменить тему"><span class="sun">${icon("sun")}</span><span class="moon">${icon("moon")}</span></button>
    <a class="hbtn fav-h" href="${L.fav}" aria-label="Избранное">${icon("heart")}<i class="cnt js-fav-count"></i></a>
    <button class="hbtn cart-h" id="btnCart" aria-label="Список заказа">${icon("bag")}<i class="cnt js-cart-count"></i></button>
    <button class="hbtn burger" id="btnMenu" aria-label="Меню">${icon("menu")}</button>
  </header>
  <div class="mmenu" id="mmenu">
    <button class="hbtn mclose2" id="btnMenuX" aria-label="Закрыть">${icon("x")}</button>
    <a href="${L.perfume}">Парфюм</a><a href="${L.jewelry}">Бижутерия</a>
    <a class="hot" href="${L.sales}">Скидки</a>
    <a href="#" data-quiz>Подбор аромата</a>
    <a href="${L.fav}">Избранное</a><a href="${L.delivery}">Доставка</a><a href="${L.contact}">Контакты</a>
  </div>
  <nav class="bottom-nav" aria-label="Быстрая навигация">
    <a class="bn${act("home")}" href="${L.home}">${icon("home")}<span>Главная</span></a>
    <a class="bn${act("perfume")}" href="${L.perfume}">${icon("sparkle")}<span>Парфюм</span></a>
    <a class="bn hot" href="${L.sales}">${icon("tag")}<span>Скидки</span></a>
    <a class="bn${act("favorites")}" href="${L.fav}">${icon("heart")}<span>Избранное</span><i class="cnt js-fav-count"></i></a>
    <button class="bn" id="btnCart2">${icon("bag")}<span>Список</span><i class="cnt js-cart-count"></i></button>
  </nav>`;
  document.body.insertAdjacentHTML("afterbegin", html);

  const footer = `
  <footer class="footer"><div class="in">
    <div><a class="logo" href="${L.home}"><img src="${ROOT}images/logo/logo-300.webp" alt="" width="44" height="44"><span class="logo-t"><b>TutiBreath</b><small>PARFUME</small></span></a>
      <p style="color:var(--muted);font-size:14px;max-width:24em">Парфюмерия на разлив и оригинальные ароматы, бижутерия из глины и бусин. ${SITE.city}, доставка по России.</p></div>
    <div><h4>Каталог</h4><a href="${L.perfume}">Парфюм</a><a href="${L.jewelry}">Бижутерия</a><a href="${L.sales}">Скидки</a><a href="${L.fav}">Избранное</a><a href="${L.delivery}">Доставка</a></div>
    <div><h4>Связаться</h4>${contactItems().map(c => `<a href="${c.h}" target="_blank" rel="noopener">${c.l}: ${c.v}</a>`).join("")}</div>
    <p class="note">© ${new Date().getFullYear()} TutiBreath. Все права защищены.<br>* Принадлежит компании Meta, признанной в Российской Федерации экстремистской организацией и запрещённой.</p>
  </div></footer>

  <div class="modal" id="productModal"></div>
  <div class="modal" id="quizModal"><div class="mback"></div><div class="qbox"></div></div>
  <div class="drawer" id="cartDrawer">
    <div class="mback" data-dclose></div>
    <aside class="dbox" role="dialog" aria-modal="true" aria-label="Список заказа">
      <div class="dhead"><h3>Список заказа</h3><button class="hbtn" data-dclose aria-label="Закрыть">${icon("x")}</button></div>
      <div class="dbody" id="cartBody"></div><div class="dfoot" id="cartFoot"></div>
    </aside>
  </div>
  <div class="sover" id="searchOver">
    <div class="spanel" role="dialog" aria-label="Поиск">
      <div class="sbox">${icon("search")}<input id="gSearch" placeholder="Название, бренд, нота…" autocomplete="off"><button class="x" id="gSearchX">Закрыть</button></div>
      <div class="sres" id="gRes"></div>
    </div>
  </div>
  <div class="lbx" id="lightbox"><img alt=""></div>
  <div class="popup" id="popup" role="dialog" aria-label="Подарок новым клиентам">
    <button class="x" id="popX" aria-label="Закрыть">${icon("x")}</button>
    <div class="pnum">−${SITE.promo.percent}%</div><h4>На первый заказ</h4>
    <p>${SITE.promo.giftMl ? `И ${SITE.promo.giftMl} мл в подарок новым клиентам. ` : ""}Промокод <b>${esc(SITE.promo.code)}</b> применится сам.</p>
    <div class="row"><button class="btn amber" id="popGo">Забрать скидку</button><button class="btn ghost" id="popLater">Позже</button></div>
  </div>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>`;
  document.body.insertAdjacentHTML("beforeend", footer);
  $$("[data-contacts]").forEach(el => el.innerHTML = contactHTML());

  /* ---------- закрытие окон ---------- */
  window.closeOverlays = function () { closeSearch(); closeCart(); closeQuiz(); closeMenu(); };
  const unlock = () => { if (!$$(".modal.open,.drawer.open,.sover.open").length) document.body.classList.remove("lock"); };

  /* меню */
  function closeMenu() { $("#mmenu").classList.remove("open"); unlock(); }
  $("#btnMenu").onclick = () => { $("#mmenu").classList.add("open"); document.body.classList.add("lock"); };
  $("#btnMenuX").onclick = closeMenu;
  $("#mmenu").addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });

  /* тема */
  $("#btnTheme").onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");

  /* корзина */
  function openCart() { closeSearch(); closeQuiz(); closeProduct(); renderCart(); $("#cartDrawer").classList.add("open"); document.body.classList.add("lock"); }
  function closeCart() { $("#cartDrawer").classList.remove("open"); unlock(); }
  window.openCart = openCart;
  $("#btnCart").onclick = openCart; $("#btnCart2").onclick = openCart;
  $("#cartDrawer").addEventListener("click", e => { if (e.target.closest("[data-dclose]")) closeCart(); });

  /* поиск */
  function openSearch() { closeCart(); closeQuiz(); closeProduct(); $("#searchOver").classList.add("open"); document.body.classList.add("lock"); $("#gSearch").value = ""; renderSearch(""); setTimeout(() => $("#gSearch").focus(), 40); }
  function closeSearch() { $("#searchOver").classList.remove("open"); unlock(); }
  function renderSearch(q) {
    const box = $("#gRes"), tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) { box.innerHTML = '<div class="sr-hint">Начните вводить: Dior, ваниль, мужской…</div>'; return; }
    const res = PRODUCTS.filter(p => tokens.every(t => p.search.includes(t)));
    if (!res.length) { box.innerHTML = '<div class="sr-hint">Ничего не нашли. Попробуйте другое слово или <a class="sr-more" style="display:inline;padding:0" href="#" data-quiz>пройдите подбор аромата</a>.</div>'; return; }
    box.innerHTML = res.slice(0, 8).map(p => {
      const f = fromInfo(p);
      return `<button class="sr-item" data-id="${esc(p.id)}"><div class="im ${p.isCover ? "cover" : ""}">${p.image ? `<img src="${esc(asset(p.image))}" alt="" loading="lazy">` : ""}</div><div><b>${esc(p.title)}</b><small>${esc(p.brand)}${f ? " · от " + fmt(f.now) : ""}</small></div></button>`;
    }).join("") + (res.length > 8 ? `<a class="sr-more" href="${L.perfume}?q=${encodeURIComponent(q)}">Показать все (${res.length})</a>` : "");
  }
  $("#btnSearch").onclick = openSearch; $("#gSearchX").onclick = closeSearch;
  $("#gSearch").oninput = e => renderSearch(e.target.value.trim());
  $("#searchOver").addEventListener("click", e => {
    if (e.target.id === "searchOver") return closeSearch();
    const it = e.target.closest(".sr-item"); if (it) { closeSearch(); openProduct(it.dataset.id); }
  });
  $("#gSearch").addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.value.trim()) location.href = `${L.perfume}?q=${encodeURIComponent(e.target.value.trim())}`;
  });

  /* лайтбокс отзывов */
  document.addEventListener("click", e => {
    const im = e.target.closest("[data-zoom]");
    if (im) { $("#lightbox img").src = im.dataset.zoom; $("#lightbox").classList.add("open"); }
    else if (e.target.closest("#lightbox")) $("#lightbox").classList.remove("open");
  });

  /* Esc */
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    $("#lightbox").classList.remove("open"); closeProduct(); closeQuiz(); closeCart(); closeSearch(); closeMenu();
  });

  /* ---------- бегущая строка + промокод ---------- */
  const spans = $$("#announce span");
  if (spans.length > 1 && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
    let i = 0; setInterval(() => { spans[i].classList.remove("on"); i = (i + 1) % spans.length; spans[i].classList.add("on"); }, 4500);
  }
  const goPromo = () => { claimPromo(); if (page === "home") $("#sales")?.scrollIntoView({ behavior: "smooth" }); };
  $("#announce").onclick = goPromo;
  $("#announce").onkeydown = e => { if (e.key === "Enter") goPromo(); };
  document.addEventListener("click", e => { if (e.target.closest("[data-claim]")) { e.preventDefault(); claimPromo(); const t = e.target.closest("[data-claim]").dataset.claim; if (t === "go") location.href = L.perfume; } });

  /* ---------- всплывающая скидка ---------- */
  (function popup() {
    const c = SITE.popup || {}; if (!c.enabled || promoActive()) return;
    const last = store.get("tb_popup_ts", 0);
    if (Date.now() - last < (c.repeatDays || 7) * 864e5) return;
    const el = $("#popup"), hide = () => el.classList.remove("show");
    setTimeout(() => {
      if ($$(".modal.open,.drawer.open,.sover.open").length || promoActive()) return;
      el.classList.add("show"); store.set("tb_popup_ts", Date.now());
    }, (c.delaySec || 8) * 1000);
    $("#popX").onclick = hide; $("#popLater").onclick = hide;
    $("#popGo").onclick = () => { claimPromo(); hide(); };
  })();

  refreshCounts(); renderCart();
  document.addEventListener("tb:favchange", refreshCounts);

  /* ссылка на товар: ?p=ID */
  const pid = new URLSearchParams(location.search).get("p");
  if (pid && byId(pid)) openProduct(pid);
})();
