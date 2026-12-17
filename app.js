/* Sort the Christmas Chaos v2 — app */
(function () {
  "use strict";
  var D = window.CHAOS_DATA;
  var KEY = "sort-christmas-chaos-v2";
  var app = document.getElementById("app");
  var S = load() || fresh();
  var selected = null;      // selected suspect card id (not persisted)
  var lastFeedback = {};    // per chapter feedback {text, kind}
  var toastTimer = null;

  function fresh() {
    return { v: 2, started: false, screen: "home", ch: 0, tab: {}, chapters: {}, items: {}, cookies: [], fortuneCursor: 0, mistakes: 0, correct: 0, stolen: 0, hw: {}, reflection: {} };
  }
  function load() {
    try { var raw = localStorage.getItem(KEY); if (!raw) return null; var s = JSON.parse(raw); return s && s.v === 2 ? s : null; } catch (e) { return null; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); status("Сохранено ✓"); } catch (e) { status("Не удалось сохранить"); }
  }
  function status(t) { var el = document.getElementById("saveStatus"); el.textContent = t; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function chs(i) { var k = D.chapters[i].id; if (!S.chapters[k]) S.chapters[k] = { placed: {}, sortDone: false, checkDone: false }; return S.chapters[k]; }
  function it(id) { if (!S.items[id]) S.items[id] = { done: false, wrong: [], built: [], sel: null, val: null }; return S.items[id]; }
  function unlocked(i) { return i === 0 || chs(i - 1).checkDone; }
  function allDone() { return chs(D.chapters.length - 1).checkDone; }
  function words(s) { return s.trim().split(/\s+/); }
  function norm(s) { return s.toLowerCase().replace(/[’]/g, "'").replace(/\s+/g, " ").trim(); }

  /* ---------- cookies & elves ---------- */
  function reward(extra) {
    var idx = S.fortuneCursor % D.fortunes.length;
    S.fortuneCursor += 1; S.cookies.push(idx); S.correct += 1;
    var f = D.fortunes[idx];
    toast(true, "+1 🍪 Добрый эльф дарит печенюшку!", "🥠 «" + f[0] + "»", f[1] + (extra ? "<br>" + extra : ""));
    updateHud(true);
  }
  function penalty(why) {
    S.mistakes += 1;
    var line = D.grumpyLines[S.mistakes % D.grumpyLines.length];
    var took = S.cookies.length > 0;
    if (took) { S.cookies.pop(); S.stolen += 1; }
    toast(false, (took ? "−1 🍪 " : "") + "Ворчливый эльф: " + line, "Почему? " + why, took ? "" : "Печенюшек пока нет — эльфу нечего забрать!");
    updateHud(true);
  }
  function updateHud(bump) {
    document.getElementById("cookieCount").textContent = S.cookies.length;
    if (bump) { var b = document.getElementById("cookieBtn"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
    document.getElementById("mapBtn").hidden = !S.started || S.screen === "map";
  }
  function toast(good, head, body, ru) {
    var host = document.getElementById("toastHost");
    clearTimeout(toastTimer);
    host.innerHTML = '<div class="toast ' + (good ? "good" : "bad") + '" role="status" data-elf="' + (good ? "good" : "grumpy") + '">' +
      '<img src="assets/' + (good ? "elf-good.webp" : "elf-grumpy.webp") + '" alt="' + (good ? "Добрый эльф с печенюшкой" : "Ворчливый эльф уносит печенюшку") + '">' +
      '<div><div class="t-head">' + esc(head) + '</div><div class="t-body">' + esc(body) + '</div>' + (ru ? '<div class="t-ru">' + ru + '</div>' : "") + '</div>' +
      '<button class="t-close" type="button" aria-label="Закрыть">×</button></div>';
    host.querySelector(".t-close").onclick = function () { host.innerHTML = ""; };
    toastTimer = setTimeout(function () { host.innerHTML = ""; }, good ? 3200 : 7000);
  }
  function openJar() {
    var list = S.cookies.slice().reverse().map(function (i) { var f = D.fortunes[i]; return '<div class="fortune">🥠 ' + esc(f[0]) + '<small>' + esc(f[1]) + '</small></div>'; }).join("");
    var host = document.getElementById("modalHost");
    host.innerHTML = '<div class="modal-back"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="jarTitle">' +
      '<h2 id="jarTitle">🍪 Банка с печенюшками</h2><p>Печенюшек: <b>' + S.cookies.length + '</b>. Ворчливый эльф утащил: <b>' + S.stolen + '</b>.</p>' +
      (list || '<p class="fortune">Пока пусто. Отвечай верно — и добрый эльф принесёт печенюшку с предсказанием!</p>') +
      '<div class="row-actions" style="margin-top:14px"><button class="primary-button" type="button" id="jarClose">Закрыть</button></div></div></div>';
    var close = function () { host.innerHTML = ""; document.getElementById("cookieBtn").focus(); };
    document.getElementById("jarClose").onclick = close;
    host.querySelector(".modal-back").onclick = function (e) { if (e.target === e.currentTarget) close(); };
    document.getElementById("jarClose").focus();
  }

  /* ---------- navigation ---------- */
  function go(screen, ch) { S.screen = screen; if (typeof ch === "number") S.ch = ch; selected = null; save(); render(); window.scrollTo(0, 0); }
  function render() {
    updateHud(false);
    if (S.screen === "map") renderMap();
    else if (S.screen === "chapter") renderChapter();
    else if (S.screen === "homework" && allDone()) renderHomework();
    else if (S.screen === "final" && allDone()) renderFinal();
    else renderHome();
  }

  function renderHome() {
    var cont = S.started;
    app.innerHTML = '<section class="screen card-surface home-screen">' +
      '<div class="home-copy"><p class="eyebrow">✧ A CHRISTMAS EVE MYSTERY ✧</p><h1>Sort the<br><em>Christmas</em><br>Chaos!</h1>' +
      '<p class="home-lead">The golden star is gone from the village tree! Help Detective Pip check every suspect’s story and find the star before Christmas morning.</p>' +
      '<p class="home-lead" style="margin-top:0">Читай мини-истории подозреваемых, отправляй каждого в нужное место, а одного — в «лишние». Потом проверь себя на <b>was / were</b>. За верные ответы добрый эльф дарит печенюшки с предсказаниями, а за ошибки ворчливый эльф их утаскивает!</p>' +
      '<div class="home-facts"><span>6 глав</span><span>38 подозреваемых</span><span>4 места + 1 лишний</span><span>WAS / WERE</span><span>🍪 предсказания</span></div>' +
      '<div class="home-actions">' + (cont ? '<button class="primary-button" id="contBtn" type="button">Продолжить расследование →</button>' : '<button class="primary-button" id="startBtn" type="button">Начать расследование →</button>') + '</div></div>' +
      '<div class="home-art"><img src="assets/hero.webp" alt="Два весёлых эльфа в рождественской мастерской"></div></section>';
    var b = document.getElementById(cont ? "contBtn" : "startBtn");
    b.onclick = function () { S.started = true; go("map"); };
    app.querySelector(".home-art").onclick = function () { b.click(); };
  }

  function renderMap() {
    var parts = [];
    var dividers = { 1: "div-1", 2: "div-2", 4: "div-3", 5: "div-4" };
    D.chapters.forEach(function (c, i) {
      var st = chs(i), un = unlocked(i);
      var placed = Object.keys(st.placed).length, done = c.check.items.filter(function (q) { return it(q.id).done; }).length;
      parts.push('<button class="map-item" type="button" data-ch="' + i + '"' + (un ? "" : " disabled") + '>' +
        '<img src="' + c.img + '" alt="" loading="lazy"><div><div class="ttl">Глава ' + (i + 1) + '. ' + esc(c.title) + '</div><small>' + esc(c.ru) + ' · ' + c.cards.length + ' подозреваемых · ' + c.check.items.length + ' заданий was/were</small>' +
        '<div class="map-badges"><span class="badge' + (st.sortDone ? " ok" : "") + '">Этап 1: ' + placed + '/' + c.cards.length + '</span><span class="badge' + (st.checkDone ? " ok" : "") + '">Этап 2: ' + done + '/' + c.check.items.length + '</span></div></div>' +
        '<span class="map-status" aria-hidden="true">' + (st.checkDone ? "✅" : un ? "▶️" : "🔒") + '</span></button>');
      if (dividers[i]) parts.push('<div class="divider" aria-hidden="true"><img src="assets/' + dividers[i] + '.webp" alt="" loading="lazy"></div>');
    });
    var fin = allDone();
    var hwDone = D.homework.items.every(function (q) { return it(q.id).done; });
    var hwCount = D.homework.items.filter(function (q) { return it(q.id).done; }).length;
    parts.push('<button class="map-item" type="button" id="finalItem"' + (fin ? "" : " disabled") + '><div class="map-thumb">⭐</div><div><div class="ttl">Финал: тайна звезды, код и рефлексия</div><small>Откроется после главы 6</small></div><span class="map-status">' + (fin ? (S.reflectionDone ? "✅" : "▶️") : "🔒") + '</span></button>');
    parts.push('<button class="map-item" type="button" id="hwItem"' + (fin ? "" : " disabled") + '><div class="map-thumb">🏠</div><div><div class="ttl">Домашняя миссия · Home Mission</div><small>6 tasks + bonus code · откроется после главы 6</small><div class="map-badges"><span class="badge' + (hwDone ? " ok" : "") + '">' + hwCount + '/6</span></div></div><span class="map-status">' + (hwDone ? "✅" : fin ? "▶️" : "🔒") + '</span></button>');
    app.innerHTML = '<section class="screen card-surface map-screen"><div class="map-head"><div><p class="eyebrow">КАРТА РАССЛЕДОВАНИЯ</p><h2>The Christmas Chaos map</h2>' +
      '<p>В каждой главе два этапа: 1) распредели подозреваемых по 4 местам и найди лишнего; 2) мини-проверка was / were. Главы открываются по порядку.</p></div></div>' +
      '<div class="map-list">' + parts.join("") + '</div></section>';
    app.querySelectorAll("[data-ch]").forEach(function (b) { b.onclick = function () { go("chapter", +b.dataset.ch); }; });
    document.getElementById("finalItem").onclick = function () { go("final"); };
    document.getElementById("hwItem").onclick = function () { go("homework"); };
  }

  /* ---------- chapter ---------- */
  function renderChapter() {
    var i = S.ch, c = D.chapters[i];
    if (!c || !unlocked(i)) { go("map"); return; }
    var st = chs(i);
    var tab = S.tab[c.id] || (st.sortDone ? 2 : 1);
    if (!st.sortDone) tab = 1;
    var html = '<section class="screen card-surface chapter-screen">' +
      '<div class="story-row"><img src="' + c.img + '" alt="Иллюстрация к главе ' + (i + 1) + '"><div><p class="eyebrow">ГЛАВА ' + (i + 1) + ' ИЗ 6 · ' + esc(c.ru.toUpperCase()) + '</p><h2>' + esc(c.title) + '</h2><p class="story-text">' + esc(c.story) + '</p></div></div>' +
      '<div class="tabs" role="tablist"><button class="tab' + (tab === 1 ? " active" : "") + '" id="tab1" type="button" role="tab" aria-selected="' + (tab === 1) + '">Этап 1 · Где кто был?' + (st.sortDone ? " ✓" : "") + '</button>' +
      '<button class="tab' + (tab === 2 ? " active" : "") + '" id="tab2" type="button" role="tab" aria-selected="' + (tab === 2) + '"' + (st.sortDone ? "" : " disabled") + '>' + (st.sortDone ? "" : "🔒 ") + 'Этап 2 · Проверка was / were' + (st.checkDone ? " ✓" : "") + '</button></div>' +
      '<div id="stage"></div></section>';
    app.innerHTML = html;
    document.getElementById("tab1").onclick = function () { S.tab[c.id] = 1; save(); renderChapter(); };
    document.getElementById("tab2").onclick = function () { if (!st.sortDone) return; S.tab[c.id] = 2; save(); renderChapter(); };
    if (tab === 1) renderSort(i); else renderCheck(i);
  }

  function renderSort(i) {
    var c = D.chapters[i], st = chs(i), stage = document.getElementById("stage");
    var left = c.cards.filter(function (k) { return !st.placed[k.id]; });
    var nameOf = {}; c.cards.forEach(function (k) { nameOf[k.id] = k; });
    function placedIn(pid) { return Object.keys(st.placed).filter(function (id) { return st.placed[id] === pid; }).map(function (id) { return '<span class="chip-placed">' + nameOf[id].icon + ' ' + esc(nameOf[id].name) + '</span>'; }).join(""); }
    var cards = left.map(function (k) {
      return '<div class="suspect' + (selected === k.id ? " selected" : "") + '" role="button" tabindex="0" draggable="true" data-card="' + k.id + '" aria-pressed="' + (selected === k.id) + '">' +
        '<span class="who"><span class="ico" aria-hidden="true">' + k.icon + '</span>' + esc(k.name) + '</span><span class="tale">' + esc(k.story) + '</span></div>';
    }).join("");
    var zones = c.places.map(function (p) {
      return '<button class="zone' + (selected ? " ready" : "") + '" type="button" data-place="' + p.id + '"><span class="z-ico" aria-hidden="true">' + p.icon + '</span><span class="z-en">' + esc(p.en) + '</span><span class="z-ru">' + esc(p.ru) + '</span><span class="chips-placed">' + placedIn(p.id) + '</span></button>';
    }).join("");
    var fb = lastFeedback[c.id] || (st.sortDone ? { text: "Все подозреваемые на своих местах! Переходи к этапу 2.", kind: "ok" } : { text: "Нажми на карточку подозреваемого, а потом — на место, где он был. Можно и перетащить карточку мышкой.", kind: "" });
    stage.innerHTML = '<p class="task-note">🔎 <b>Задание:</b> прочитай мини-историю каждого подозреваемого и отправь его туда, где он был вечером. В каждой главе один подозреваемый <b>не был ни в одном из 4 мест</b> — отправь его в зону «Лишний подозреваемый».</p>' +
      '<div class="board"><div><div class="cards-grid" aria-label="Карточки подозреваемых">' + (cards || '<div class="cards-done">🎉 Все карточки разложены!</div>') + '</div>' +
      '<div class="feedback ' + fb.kind + '" role="status">' + esc(fb.text) + '</div>' +
      (st.sortDone ? '<div class="done-banner"><b>Этап 1 пройден! 🎄</b><button class="primary-button" type="button" id="toStage2">К этапу 2: was / were →</button></div>' : "") + '</div>' +
      '<div class="zones"><div class="zone-grid">' + zones + '</div>' +
      '<button class="zone extra' + (selected ? " ready" : "") + '" type="button" data-place="extra"><span class="z-en">🕵️ Лишний подозреваемый</span><span class="z-ru">не был ни в одном из 4 мест</span><span class="chips-placed">' + placedIn("extra") + '</span></button></div></div>';
    stage.querySelectorAll("[data-card]").forEach(function (b) {
      b.onclick = function () { selected = selected === b.dataset.card ? null : b.dataset.card; if (selected) lastFeedback[c.id] = { text: "Выбрано: " + nameOf[selected].name + ". Теперь нажми на место (или «Лишний подозреваемый»).", kind: "" }; renderSort(i); };
      b.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); b.click(); } };
      b.ondragstart = function (e) { e.dataTransfer.setData("text/plain", b.dataset.card); e.dataTransfer.effectAllowed = "move"; selected = b.dataset.card; };
    });
    stage.querySelectorAll("[data-place]").forEach(function (z) {
      z.onclick = function () {
        if (!selected) { lastFeedback[c.id] = { text: "Сначала выбери карточку подозреваемого, потом нажми на место.", kind: "" }; renderSort(i); return; }
        place(i, selected, z.dataset.place);
      };
      z.ondragover = function (e) { e.preventDefault(); z.classList.add("drag-over"); };
      z.ondragleave = function () { z.classList.remove("drag-over"); };
      z.ondrop = function (e) { e.preventDefault(); z.classList.remove("drag-over"); var id = e.dataTransfer.getData("text/plain") || selected; if (id) place(i, id, z.dataset.place); };
    });
    var t2 = document.getElementById("toStage2");
    if (t2) t2.onclick = function () { S.tab[c.id] = 2; save(); renderChapter(); };
  }

  function place(i, cardId, pid) {
    var c = D.chapters[i], st = chs(i);
    var card = c.cards.filter(function (k) { return k.id === cardId; })[0];
    if (!card || st.placed[cardId]) return;
    var pName = pid === "extra" ? "«Лишний подозреваемый»" : c.places.filter(function (p) { return p.id === pid; })[0].en;
    if (card.place === pid) {
      st.placed[cardId] = pid; selected = null;
      lastFeedback[c.id] = { text: "✅ Верно! " + card.name + " → " + pName + ". " + card.why, kind: "ok" };
      reward();
      if (Object.keys(st.placed).length === c.cards.length) { st.sortDone = true; lastFeedback[c.id] = { text: "🎉 Все подозреваемые на своих местах! Теперь мини-проверка was / were.", kind: "ok" }; }
      save(); renderSort(i);
      if (st.sortDone) renderChapterTabsOnly();
    } else {
      var hint;
      if (card.place === "extra") hint = "Перечитай историю: такого места нет среди 4 мест на доске. Может быть, это лишний подозреваемый?";
      else if (pid === "extra") hint = "Этот подозреваемый был в одном из 4 мест. Найди в истории слово-подсказку о месте.";
      else hint = "Это не " + pName + ". Найди в истории слова-подсказки о месте и подумай ещё.";
      selected = null;
      lastFeedback[c.id] = { text: "❌ Почему? " + hint, kind: "bad" };
      penalty(hint);
      save(); renderSort(i);
      var el = document.querySelector('[data-card="' + cardId + '"]'); if (el) { el.classList.add("shake"); }
    }
  }
  function renderChapterTabsOnly() { var t = document.getElementById("tab2"); if (t) { t.disabled = false; t.textContent = "Этап 2 · Проверка was / were"; } var t1 = document.getElementById("tab1"); if (t1) t1.textContent = "Этап 1 · Где кто был? ✓"; }

  /* ---------- stage 2 ---------- */
  var BANK = ["were", "wasn't", "was", "weren't"];
  function bankFor(idx, answer) { var b = BANK.slice(idx % 4).concat(BANK.slice(0, idx % 4)); if (b[0] === answer) { var t = b[0]; b[0] = b[1]; b[1] = t; } return b; }
  function sentWithGap(text, fill, ok) { return esc(text).replace("___", '<span class="gap' + (ok ? " ok" : "") + '">' + (fill ? esc(fill) : "&nbsp;?&nbsp;") + '</span>'); }

  function renderCheck(i) {
    var c = D.chapters[i], st = chs(i), stage = document.getElementById("stage"), ck = c.check;
    var body = ck.items.map(function (q, n) { return itemHtml(q, n, ck.format === "report" ? q.kind : ck.format); }).join("");
    var done = ck.items.every(function (q) { return it(q.id).done; });
    var last = i === D.chapters.length - 1;
    stage.innerHTML = '<h3>' + esc(ck.title) + '</h3><p class="task-note" style="margin-top:8px">✏️ ' + esc(ck.intro) + '</p><div class="items">' + body + '</div>' +
      (done ? '<div class="done-banner"><b>' + (last ? "🌟 Тайна раскрыта: звезду никто не крал — она упала в сугроб!" : "Глава " + (i + 1) + " раскрыта! 🎄") + '</b><button class="primary-button" type="button" id="nextCh">' + (last ? "К финалу и коду →" : "Глава " + (i + 2) + " →") + '</button></div>' : "");
    bindItems(stage, ck.items, ck.format, function () {
      var nowDone = ck.items.every(function (q) { return it(q.id).done; });
      if (nowDone && !st.checkDone) { st.checkDone = true; save(); }
      renderCheck(i);
    });
    var nx = document.getElementById("nextCh");
    if (nx) nx.onclick = function () { if (last) go("final"); else { go("chapter", i + 1); } };
  }

  function itemHtml(q, n, fmt) {
    var s = it(q.id), h = '<div class="item' + (s.done ? " done" : "") + '" data-item="' + q.id + '"><span class="num">' + (n + 1) + '</span>';
    if (fmt === "chips" || fmt === "bank") {
      var opts = fmt === "bank" ? bankFor(n + 1, q.answer) : q.options;
      h += '<span class="sent">' + sentWithGap(q.text, s.done ? q.answer : null, s.done) + '</span>' + (fmt === "bank" ? '<div class="bank-label">WORD BANK</div>' : "") + '<div class="opts">' +
        opts.map(function (o) { return '<button class="opt' + (s.done && o === q.answer ? " right" : s.wrong.indexOf(o) >= 0 ? " wrong" : "") + '" type="button" data-opt="' + esc(o) + '"' + (s.done ? " disabled" : "") + '>' + esc(o) + '</button>'; }).join("") + '</div>';
    } else if (fmt === "dialogue") {
      var a = q.line.indexOf("___") >= 0, fill = s.done ? q.answer : null;
      h += '<div class="dlg"><div class="ln"><b>' + q.a + ':</b> ' + (a ? sentWithGap(q.line, fill, s.done) : esc(q.line)) + '</div><div class="ln b"><b>' + q.b + ':</b> ' + (!a ? sentWithGap(q.reply, fill, s.done) : esc(q.reply)) + '</div></div>' +
        '<div class="bank-label">PHRASE BANK</div><div class="opts">' + q.options.map(function (o) { return '<button class="opt' + (s.done && o === q.answer ? " right" : s.wrong.indexOf(o) >= 0 ? " wrong" : "") + '" type="button" data-opt="' + esc(o) + '"' + (s.done ? " disabled" : "") + '>' + esc(o) + '</button>'; }).join("") + '</div>';
    } else if (fmt === "tiles") {
      var built = s.done ? null : s.built;
      h += '<span class="sent">' + esc(q.ru) + '</span>';
      if (s.done) h += '<div class="build"><b style="color:var(--ok)">✅ ' + esc(q.answer) + '</b></div>';
      else {
        h += '<div class="build' + (built.length ? "" : " empty") + '" aria-label="Твой вопрос">' + built.map(function (ti, pos) { return '<button class="tile" type="button" data-unbuild="' + pos + '">' + esc(q.tiles[ti]) + '</button>'; }).join("") + '</div>' +
          '<div class="bank-label">TILES</div><div class="opts">' + q.tiles.map(function (t, ti) { return '<button class="tile' + (built.indexOf(ti) >= 0 ? " used" : "") + '" type="button" data-tile="' + ti + '"' + (built.indexOf(ti) >= 0 ? " disabled tabindex=\"-1\"" : "") + '>' + esc(t) + '</button>'; }).join("") + '</div>' +
          '<div class="row-actions"><button class="small-btn fill" type="button" data-check' + (built.length === q.tiles.length ? "" : " disabled") + '>Проверить</button><button class="small-btn" type="button" data-clear' + (built.length ? "" : " disabled") + '>↺ Убрать плитки</button></div>';
      }
    } else if (fmt === "fix") {
      var ws = words(q.text);
      h += '<span class="sent">' + ws.map(function (w, wi) {
        if (s.done && wi === q.wrong) return '<span class="word fixed">' + esc(q.answer) + '</span>';
        return '<button class="word' + (s.sel === wi ? " sel" : "") + '" type="button" data-word="' + wi + '"' + (s.done ? " disabled" : "") + '>' + esc(w) + '</button>';
      }).join(" ") + '</span>' +
        (s.done ? "" : '<div class="bank-label">' + (s.sel === null ? "1) НАЖМИ НА ОШИБКУ · 2) ВЫБЕРИ ИСПРАВЛЕНИЕ" : "ИСПРАВЬ НА:") + '</div><div class="opts">' + bankFor(n + 2, q.answer).map(function (o) { return '<button class="opt" type="button" data-opt="' + esc(o) + '">' + esc(o) + '</button>'; }).join("") + '</div>');
    } else if (fmt === "tf" || fmt === "match" || fmt === "odd") {
      h += '<div class="hw-task">' + esc(q.task) + '</div><span class="sent">' + esc(q.text) + '</span><div class="opts">' +
        q.options.map(function (o) { return '<button class="opt' + (s.done && o === q.answer ? " right" : s.wrong.indexOf(o) >= 0 ? " wrong" : "") + '" type="button" data-opt="' + esc(o) + '"' + (s.done ? " disabled" : "") + '>' + esc(o) + '</button>'; }).join("") + '</div>';
    } else if (fmt === "me") {
      var v = s.val || {};
      h += '<div class="hw-task">' + esc(q.task) + '</div><span class="sent">' + esc(q.prefix) + ' <span class="gap' + (s.done ? " ok" : "") + '">' + esc(v.verb || " ? ") + '</span> <span class="gap' + (s.done ? " ok" : "") + '">' + esc(v.place || " ? ") + '</span></span>' +
        '<div class="bank-label">VERB</div><div class="opts">' + q.verbs.map(function (o) { return '<button class="opt' + (v.verb === o ? " right" : "") + (s.wrong.indexOf(o) >= 0 ? " wrong" : "") + '" type="button" data-verb="' + o + '"' + (s.done ? " disabled" : "") + '>' + o + '</button>'; }).join("") + '</div>' +
        '<div class="bank-label">PLACE</div><div class="opts">' + q.places.map(function (o) { return '<button class="opt' + (v.place === o ? " right" : "") + '" type="button" data-placeopt="' + esc(o) + '"' + (s.done ? " disabled" : "") + '>' + esc(o) + '</button>'; }).join("") + '</div>' +
        (s.done ? "" : '<div class="row-actions"><button class="small-btn fill" type="button" data-check' + (v.verb && v.place ? "" : " disabled") + '>Check</button></div>');
    }
    if (s.lastWhy && !s.done) h += '<div class="why">❌ Почему? ' + esc(s.lastWhy) + '</div>';
    if (s.done) h += '<div class="why ok">✅ ' + esc(q.why) + '</div>';
    return h + '</div>';
  }

  function bindItems(root, items, format, rerender) {
    items.forEach(function (q) {
      var el = root.querySelector('[data-item="' + q.id + '"]'); if (!el) return;
      var s = it(q.id), fmt = format === "report" || format === "hw" ? q.kind : format;
      function ok() { s.done = true; s.lastWhy = null; reward(); save(); rerender(); }
      function bad(why, mark) { if (mark && s.wrong.indexOf(mark) < 0) s.wrong.push(mark); s.lastWhy = why; penalty(why); save(); rerender(); }
      if (fmt === "tiles") {
        el.querySelectorAll("[data-tile]").forEach(function (b) { b.onclick = function () { s.built.push(+b.dataset.tile); s.lastWhy = null; save(); rerender(); }; });
        el.querySelectorAll("[data-unbuild]").forEach(function (b) { b.onclick = function () { s.built.splice(+b.dataset.unbuild, 1); save(); rerender(); }; });
        var cl = el.querySelector("[data-clear]"); if (cl) cl.onclick = function () { s.built = []; save(); rerender(); };
        var chk = el.querySelector("[data-check]");
        if (chk) chk.onclick = function () {
          if (s.built.length !== q.tiles.length) return;
          var got = s.built.map(function (ti) { return q.tiles[ti]; });
          var want = words(q.answer);
          var same = got.length === want.length && got.every(function (w, k) { return norm(w) === norm(want[k]); });
          if (same) ok(); else bad(q.why);
        };
      } else if (fmt === "fix") {
        el.querySelectorAll("[data-word]").forEach(function (b) { b.onclick = function () { s.sel = +b.dataset.word; save(); rerender(); }; });
        el.querySelectorAll("[data-opt]").forEach(function (b) {
          b.onclick = function () {
            if (s.sel === null) { s.lastWhy = "Сначала нажми на слово с ошибкой в предложении."; save(); rerender(); return; }
            if (s.sel !== q.wrong) { s.sel = null; bad("Это слово верное. Ищи ошибку в глаголе was / were / wasn't / weren't. " + q.why); return; }
            if (b.dataset.opt !== q.answer) { bad(q.why); return; }
            ok();
          };
        });
      } else if (fmt === "me") {
        el.querySelectorAll("[data-verb]").forEach(function (b) { b.onclick = function () { s.val = s.val || {}; s.val.verb = b.dataset.verb; save(); rerender(); }; });
        el.querySelectorAll("[data-placeopt]").forEach(function (b) { b.onclick = function () { s.val = s.val || {}; s.val.place = b.dataset.placeopt; save(); rerender(); }; });
        var c2 = el.querySelector("[data-check]");
        if (c2) c2.onclick = function () { var v = s.val || {}; if (!v.verb || !v.place) return; if (v.verb === q.verb) ok(); else { var w = v.verb; s.val.verb = null; bad(q.why, w); } };
      } else {
        el.querySelectorAll("[data-opt]").forEach(function (b) {
          b.onclick = function () { if (s.done) return; if (b.dataset.opt === q.answer) ok(); else bad(q.why, b.dataset.opt); };
        });
      }
    });
  }

  /* ---------- homework / final ---------- */
  function renderHomework() {
    var hw = D.homework, done = hw.items.every(function (q) { return it(q.id).done; });
    app.innerHTML = '<section class="screen card-surface hw-screen"><p class="eyebrow">ДОМАШНЯЯ МИССИЯ</p><h2>🏠 ' + esc(hw.title) + '</h2><p class="task-note" style="margin-top:10px">' + esc(hw.intro) + '</p><div class="items">' +
      hw.items.map(function (q, n) { return itemHtml(q, n, q.kind); }).join("") + '</div>' +
      (done ? '<div class="done-banner"><div><b>Great job, detective! Your bonus code:</b><br><span class="code-box">' + esc(D.bonusCode) + '</span></div><button class="secondary-button" type="button" id="hwMap">🗺 Back to the map</button></div>' : "") + '</section>';
    bindItems(app, hw.items, "hw", renderHomework);
    var b = document.getElementById("hwMap"); if (b) b.onclick = function () { go("map"); };
  }

  function renderFinal() {
    var total = S.correct + S.mistakes, acc = total ? Math.round(S.correct / total * 100) : 100;
    var rq = D.reflection.map(function (r) {
      return '<div><div class="q">' + esc(r.q) + '</div><div class="opts">' + r.options.map(function (o) { return '<button class="opt' + (S.reflection[r.id] === o ? " right" : "") + '" type="button" data-r="' + r.id + '" data-o="' + esc(o) + '" aria-pressed="' + (S.reflection[r.id] === o) + '">' + esc(o) + '</button>'; }).join("") + '</div></div>';
    }).join("");
    var rDone = D.reflection.every(function (r) { return S.reflection[r.id]; });
    app.innerHTML = '<section class="screen card-surface final-screen"><img src="assets/div-4.webp" alt="Золотая звезда в сугробе под ёлкой и пёс Бисквит"><div class="final-copy">' +
      '<p class="eyebrow">THE MYSTERY IS SOLVED</p><h2>You saved <em>Christmas!</em></h2><p class="story-text">The golden star wasn’t stolen. It was in a soft snowdrift under the great fir, and Biscuit the dog was right next to it! Now the star is back on the tree.</p>' +
      '<p style="margin:12px 0 0"><b>Код завершения урока:</b></p><div class="code-box" id="endCode">' + esc(D.endingCode) + '</div>' +
      '<div class="stats"><span>🍪 Печенюшек: ' + S.cookies.length + '</span><span>✅ Верных ответов: ' + S.correct + '</span><span>🎯 Точность: ' + acc + '%</span></div>' +
      '<h3 style="margin-top:14px">🪞 Рефлексия</h3><div class="refl">' + rq + '</div>' +
      (rDone ? '<div class="why ok">Спасибо! Ты настоящий детектив. Не забудь про домашнюю миссию 🏠</div>' : "") +
      '<div class="row-actions" style="margin-top:14px"><button class="primary-button" type="button" id="toHw">🏠 Домашняя миссия →</button><button class="secondary-button" type="button" id="toMap">🗺 Карта урока</button></div></div></section>';
    app.querySelectorAll("[data-r]").forEach(function (b) { b.onclick = function () { S.reflection[b.dataset.r] = b.dataset.o; S.reflectionDone = D.reflection.every(function (r) { return S.reflection[r.id]; }); save(); renderFinal(); }; });
    document.getElementById("toHw").onclick = function () { go("homework"); };
    document.getElementById("toMap").onclick = function () { go("map"); };
  }

  /* ---------- init ---------- */
  document.getElementById("cookieBtn").onclick = openJar;
  document.getElementById("mapBtn").onclick = function () { go("map"); };
  document.getElementById("resetBtn").onclick = function () {
    if (!window.confirm("Начать заново? Весь прогресс, ответы и печенюшки будут удалены.")) return;
    try { localStorage.removeItem(KEY); } catch (e) {}
    S = fresh(); selected = null; lastFeedback = {}; document.getElementById("toastHost").innerHTML = ""; status("Прогресс сброшен");
    render(); window.scrollTo(0, 0);
  };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { var m = document.getElementById("jarClose"); if (m) m.click(); } });
  status(load() ? "Прогресс сохранён на этом устройстве" : "Прогресс сохраняется на этом устройстве");
  render();
})();
