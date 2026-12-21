/* =====================================================
   quiz.js — «Подбор аромата» за 3 вопроса
   ===================================================== */
const QUIZ = [
  { key: "who", title: "Для кого аромат?", sub: "Выберите, и мы подберём подходящие варианты.",
    opts: [["women", "Для неё"], ["men", "Для него"], ["unisex", "Унисекс", "подойдёт всем"], ["any", "Не важно"]] },
  { key: "style", title: "Какой он, ваш аромат?", sub: "Выберите настроение, которое ближе всего.",
    opts: [["свежие", "Свежий и лёгкий", "цитрус, вода, зелень"], ["сладкие", "Сладкий и уютный", "ваниль, фрукты, карамель"],
           ["цветочные", "Цветочный и нежный", "жасмин, роза, пион"], ["восточные", "Тёплый и пряный", "амбра, специи, табак"],
           ["древесные", "Древесный и глубокий", "сандал, ветивер, кедр"], ["мускусные", "Чистый и мягкий", "мускус, «аромат кожи»"], ["any", "Удивите меня"]] },
  { key: "budget", title: "Какой бюджет?", sub: "Цена указана за самый маленький объём (10 мл).",
    opts: [["500", "До 500 ₽", "попробовать недорого"], ["1500", "До 1 500 ₽"], ["99999", "Без ограничений", "покажите лучшее"]] }
];
let qz = { step: 0, a: {} };

function quizPick(a) {
  const pool = PRODUCTS.filter(p => p.type === "perfume" && ["на_разлив", "original"].includes(p.category) && p.minPrice && p.image);
  const max = Number(a.budget) || 99999;
  return pool.map(p => {
    let s = 0;
    if (a.who !== "any") { if (p.gender === a.who) s += 4; else if (p.gender === "unisex") s += 2; else return null; }
    if (a.style !== "any") s += p.family === a.style ? 6 : 0;
    s += p.minPrice <= max ? 3 : -4;
    if (p.badges.includes("hit")) s += 1;
    return { p, s };
  }).filter(Boolean).sort((x, y) => y.s - x.s || x.p._order - y.p._order).slice(0, 3).map(o => o.p);
}
function quizText() {
  const L = id => (QUIZ.find(q => q.key === id).opts.find(o => o[0] === qz.a[id]) || [])[1] || "—";
  return `Здравствуйте! Прошла(ёл) подбор аромата на сайте TutiBreath.\nДля кого: ${L("who")}\nХарактер: ${L("style")}\nБюджет: ${L("budget")}\nПодскажите, что выбрать?`;
}
function renderQuiz() {
  const box = $("#quizModal .qbox"); if (!box) return;
  const prog = `<div class="qprog">${[0, 1, 2].map(i => `<i class="${i <= Math.min(qz.step, 2) ? "on" : ""}"></i>`).join("")}</div>`;
  const close = `<button class="mclose" data-qclose aria-label="Закрыть">${icon("x")}</button>`;
  if (qz.step < QUIZ.length) {
    const q = QUIZ[qz.step];
    box.innerHTML = `${close}${prog}<h3>${q.title}</h3><p>${q.sub}</p>
      <div class="qopts">${q.opts.map(o => `<button class="qopt" data-qv="${o[0]}">${o[1]}${o[2] ? `<small>${o[2]}</small>` : ""}</button>`).join("")}</div>
      ${qz.step ? '<button class="qback" data-qback>← Назад</button>' : ""}`;
  } else {
    const res = quizPick(qz.a);
    box.innerHTML = `${close}${prog}<h3>Ваши ароматы</h3><p>Подобрали по вашим ответам. Объём можно выбрать прямо в карточке.</p>
      <div class="qres" id="qres">${res.map(p => productCard(p, true)).join("")}</div>
      <div class="macts"><a class="btn wa" target="_blank" rel="noopener" href="${waLink(quizText())}">${icon("chat")} Спросить совета в WhatsApp</a>
      <button class="btn" data-qreset>Пройти заново</button></div>`;
  }
}
function openQuiz() {
  if (typeof closeOverlays === "function") closeOverlays();
  qz = { step: 0, a: {} }; renderQuiz();
  $("#quizModal").classList.add("open"); document.body.classList.add("lock");
}
function closeQuiz() {
  const m = $("#quizModal"); if (!m) return;
  m.classList.remove("open");
  if (!$$(".modal.open,.drawer.open,.sover.open").length) document.body.classList.remove("lock");
}
document.addEventListener("click", e => {
  const m = $("#quizModal"); if (!m || !m.classList.contains("open")) return;
  if (e.target.closest("[data-qclose]") || e.target.classList.contains("mback")) return closeQuiz();
  const v = e.target.closest("[data-qv]");
  if (v) { qz.a[QUIZ[qz.step].key] = v.dataset.qv; qz.step++; renderQuiz(); m.querySelector(".qbox").scrollTop = 0; }
  if (e.target.closest("[data-qback]")) { qz.step = Math.max(0, qz.step - 1); renderQuiz(); }
  if (e.target.closest("[data-qreset]")) { qz = { step: 0, a: {} }; renderQuiz(); }
});
document.addEventListener("click", e => { if (e.target.closest("[data-quiz]")) { e.preventDefault(); openQuiz(); } });
