/* =========================================================
   ULIS HEALTHY BITES: HÒM GACHA MÓN ĂN
   Quay chọn ngân sách, mở hòm, bốc ngẫu nhiên 1 món.
   Nhạc nền hộp nhạc dễ thương được tạo bằng Web Audio
   (giai điệu tự sáng tác, không cần file nhạc).
   Đổi các mức ngân sách: js/data.js → GACHA_BUDGETS
   ========================================================= */
(() => {
  const U = window.UHB;
  if (!U) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const modal = $("#gachaModal");
  const wheel = $("#budgetWheel");
  const chest = $("#chest");
  const result = $("#gachaResult");
  const B = GACHA_BUDGETS;
  const seg = 360 / B.length;

  let budget = null, rotation = 0, spinning = false, opening = false, lastDish = null;

  /* ---------- Vòng quay ---------- */
  wheel.style.background = `conic-gradient(${B.map((b, i) => `${b.color} ${i * seg}deg ${(i + 1) * seg}deg`).join(",")})`;
  wheel.innerHTML = B.map((b, i) => `<span class="wl" style="transform:rotate(${i * seg + seg / 2}deg)"><b>${U.esc(b.label)}</b></span>`).join("");
  $("#budgetPick").innerHTML = B.map((b, i) => `<button data-b="${i}" style="--c:${b.color}">${U.esc(b.label)}</button>`).join("");

  function setBudget(i) {
    budget = i;
    $$("#budgetPick button").forEach((b) => b.classList.toggle("on", +b.dataset.b === i));
  }
  function spinTo(i, done) {
    if (spinning) return;
    spinning = true;
    Sound.start();
    const center = i * seg + seg / 2;
    const base = Math.ceil(rotation / 360) * 360;
    rotation = base + 360 * 4 + (360 - center) + (Math.random() * seg * 0.5 - seg * 0.25);
    wheel.style.transition = "transform 2.6s cubic-bezier(.17,.89,.32,1)";
    wheel.style.transform = `rotate(${rotation}deg)`;
    let t = 0; const ticks = [];
    for (let k = 0; k < 18; k++) { t += 40 + k * k * 0.9; ticks.push(setTimeout(() => Sound.tick(), t)); }
    setTimeout(() => { spinning = false; setBudget(i); Sound.ding(); done && done(); }, 2650);
  }
  $("#spinBudget").addEventListener("click", () => spinTo(Math.floor(Math.random() * B.length)));
  $("#budgetPick").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b || spinning) return;
    spinTo(+b.dataset.b);
  });

  /* ---------- Mở hòm ---------- */
  function pickDish() {
    const b = B[budget];
    let pool = MENU.filter((d) => d.price >= b.min && d.price <= b.max);
    if (pool.length > 1) pool = pool.filter((d) => d.id !== lastDish);
    return pool[Math.floor(Math.random() * pool.length)];
  }
  function resetChest() {
    chest.classList.remove("shake", "open");
    result.hidden = true; result.innerHTML = "";
    chest.parentElement.classList.remove("has-result");
    $("#openChest").innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Mở hòm!';
    opening = false;
  }
  function openChest() {
    if (opening || spinning) return;
    if (!chest.classList.contains("open") && budget === null) {
      return spinTo(Math.floor(Math.random() * B.length), openChest);
    }
    if (chest.classList.contains("open")) resetChest();
    opening = true;
    Sound.start();
    chest.classList.add("shake");
    Sound.rattle();
    setTimeout(() => {
      const d = pickDish(); if (!d) { opening = false; return; }
      lastDish = d.id;
      chest.classList.remove("shake"); chest.classList.add("open");
      Sound.fanfare();
      const stars = 3 + Math.floor(Math.random() * 3);
      result.innerHTML = `
        <div class="gr-card">
          <span class="gr-tag">Bạn bốc được ${"★".repeat(stars)}</span>
          <div class="gr-img">${U.dishImage(d)}</div>
          <h4>${U.esc(d.name)}</h4>
          <p><b>${U.money(d.price)}</b> · ${d.kcal} kcal</p>
          <div class="gr-btns">
            <button class="btn btn-primary" data-g-add="${d.id}"><i class="fa-solid fa-cart-plus"></i> Thêm vào giỏ</button>
            <button class="btn btn-ghost" data-g-view="${d.id}">Xem món</button>
          </div>
        </div>`;
      result.hidden = false;
      setTimeout(() => chest.parentElement.classList.add("has-result"), 250);
      $("#openChest").innerHTML = '<i class="fa-solid fa-rotate"></i> Mở hòm khác';
      opening = false;
    }, 950);
  }
  $("#openChest").addEventListener("click", openChest);
  chest.addEventListener("click", openChest);
  result.addEventListener("click", (e) => {
    const a = e.target.closest("[data-g-add]");
    if (a) { U.addToCart(a.dataset.gAdd, 1, U.defaultOptions()); U.flyFrom(a); Sound.pop(); return; }
    const v = e.target.closest("[data-g-view]");
    if (v) { U.closeModal(modal); U.openDish(v.dataset.gView); }
  });

  /* ---------- Mở / đóng ---------- */
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-open-gacha]")) return;
    e.preventDefault();
    resetChest();
    U.openModal("gachaModal");
    Sound.start();
  });
  new MutationObserver(() => { if (!modal.classList.contains("open")) Sound.stop(); })
    .observe(modal, { attributes: true, attributeFilter: ["class"] });

  /* ---------- Âm thanh ---------- */
  const Sound = (() => {
    let ctx = null, master = null, timer = null, nextTime = 0, step = 0;
    let muted = false;
    try { muted = localStorage.getItem("uhb-gacha-mute") === "1"; } catch (e) { /* bỏ qua */ }
    const btn = $("#musicBtn");
    const paintBtn = () => { btn.classList.toggle("off", muted); btn.innerHTML = muted ? '<i class="fa-solid fa-volume-xmark"></i>' : '<i class="fa-solid fa-music"></i>'; };
    paintBtn();

    const N = (n) => 440 * Math.pow(2, (n - 69) / 12); // số MIDI → tần số
    // Giai điệu hộp nhạc (nốt MIDI, 0 = nghỉ), mỗi ô = 1 móc đơn
    const MEL = [76, 79, 81, 79, 76, 74, 72, 74, 76, 79, 84, 81, 79, 0, 76, 0,
                 74, 76, 79, 76, 74, 72, 69, 72, 74, 76, 74, 72, 72, 0, 0, 0];
    const BASS = [48, 0, 55, 0, 45, 0, 52, 0, 41, 0, 48, 0, 43, 0, 43, 0,
                  48, 0, 55, 0, 45, 0, 52, 0, 41, 0, 43, 0, 48, 0, 0, 0];
    const BEAT = 60 / 116 / 2;

    function ensure() {
      if (ctx) return true;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
      return true;
    }
    function bell(freq, t, dur, vol, type = "sine") {
      const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.value = freq;
      o2.type = "sine"; o2.frequency.value = freq * 2;
      const g2 = ctx.createGain(); g2.gain.value = 0.25;
      o.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
    }
    function schedule() {
      while (nextTime < ctx.currentTime + 0.12) {
        const i = step % MEL.length;
        if (MEL[i]) bell(N(MEL[i]), nextTime, 0.55, 0.11);
        if (BASS[i]) bell(N(BASS[i]), nextTime, 0.4, 0.06, "triangle");
        if (i % 4 === 2) bell(N(96), nextTime, 0.05, 0.012); // tiếng lắc nhẹ
        nextTime += BEAT; step++;
      }
    }
    return {
      start() {
        if (muted || !ensure()) return;
        if (ctx.state === "suspended") ctx.resume();
        if (timer) return;
        nextTime = ctx.currentTime + 0.08; step = 0;
        timer = setInterval(schedule, 30);
      },
      stop() { clearInterval(timer); timer = null; },
      toggle() {
        muted = !muted;
        try { localStorage.setItem("uhb-gacha-mute", muted ? "1" : "0"); } catch (e) { /* bỏ qua */ }
        paintBtn();
        muted ? this.stop() : this.start();
      },
      tick() { if (muted || !ensure()) return; bell(N(91), ctx.currentTime, 0.06, 0.05, "square"); },
      ding() { if (muted || !ensure()) return; const t = ctx.currentTime; bell(N(84), t, 0.5, 0.1); bell(N(88), t + 0.09, 0.6, 0.1); },
      rattle() { if (muted || !ensure()) return; for (let k = 0; k < 7; k++) bell(N(67 + (k % 2) * 5), ctx.currentTime + k * 0.12, 0.08, 0.05, "triangle"); },
      fanfare() { if (muted || !ensure()) return; const t = ctx.currentTime; [72, 76, 79, 84, 88].forEach((n, k) => bell(N(n), t + k * 0.08, 0.7, 0.11)); },
      pop() { if (muted || !ensure()) return; bell(N(86), ctx.currentTime, 0.15, 0.08); },
    };
  })();
  $("#musicBtn").addEventListener("click", () => Sound.toggle());
})();
