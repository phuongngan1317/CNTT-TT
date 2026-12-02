/* =========================================================
   ULIS HEALTHY BITES – XỬ LÝ TƯƠNG TÁC
   (thực đơn, bộ lọc, giỏ hàng, đặt món demo, đánh giá)
   Dữ liệu nằm ở js/data.js
   ========================================================= */
(() => {
  "use strict";

  /* ---------- Tiện ích ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = (n) => n.toLocaleString("vi-VN") + "đ";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* bỏ qua */ } },
  };
  const dishById = (id) => MENU.find((m) => m.id === id);
  const partnerById = (id) => PARTNERS.find((p) => p.id === id);

  const MEAL_NAME = { sang: "Bữa sáng", chinh: "Trưa / Tối", phu: "Bữa phụ" };
  const TAG_NAME = { "ban-chay": "⭐ Bán chạy", "it-calo": "🔥 Ít calo", "giau-dam": "💪 Giàu đạm", chay: "🌱 Chay", moi: "✨ Mới" };
  const PH_COLORS = ["#e3f1cc", "#fbe6c8", "#f9dcd6", "#dcefe4", "#efe6d3", "#e7f0c3"];

  function tierOf(d) {
    if (d.meal !== "chinh") return { cls: "t0", name: MEAL_NAME[d.meal] };
    if (d.price <= 40000) return { cls: "t1", name: "Tiết kiệm" };
    if (d.price <= 50000) return { cls: "t2", name: "Tiêu chuẩn" };
    return { cls: "t3", name: "Cao cấp" };
  }

  /* Ảnh món: nếu file ảnh chưa có → hiện ảnh minh họa emoji */
  function dishImage(d, i = 0) {
    const color = PH_COLORS[(MENU.indexOf(d) + i) % PH_COLORS.length];
    return `<img src="${esc(d.img)}" alt="${esc(d.name)}" loading="lazy"
      onerror="this.outerHTML='<div class=&quot;ph&quot; style=&quot;--ph:${color}&quot;>${d.emoji}</div>'">`;
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.innerHTML = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
  }

  /* =========================================================
     1. THỰC ĐƠN + BỘ LỌC
     ========================================================= */
  const filter = { meal: "all", min: 15000, max: 80000, q: "", partner: "all", tags: new Set(), sort: "default" };

  // Đặt giới hạn thanh giá theo dữ liệu thực tế
  const allPrices = MENU.map((m) => m.price);
  const PMIN = Math.floor(Math.min(...allPrices, 15000) / 1000) * 1000;
  const PMAX = Math.ceil(Math.max(...allPrices, 80000) / 1000) * 1000;
  const minIn = $("#priceMin"), maxIn = $("#priceMax");
  [minIn, maxIn].forEach((el) => { el.min = PMIN; el.max = PMAX; });
  minIn.value = filter.min = PMIN; maxIn.value = filter.max = PMAX;

  function renderPartnerOptions() {
    $("#partnerFilter").innerHTML = `<option value="all">Tất cả bếp đối tác</option>` +
      PARTNERS.map((p) => `<option value="${p.id}">${esc(p.short)}</option>`).join("");
  }

  function updateRangeUI() {
    let a = +minIn.value, b = +maxIn.value;
    if (a > b - 2000) { if (document.activeElement === minIn) a = minIn.value = b - 2000; else b = maxIn.value = a + 2000; }
    filter.min = a; filter.max = b;
    const left = ((a - PMIN) / (PMAX - PMIN)) * 100, right = ((b - PMIN) / (PMAX - PMIN)) * 100;
    $("#rangeFill").style.left = left + "%";
    $("#rangeFill").style.width = right - left + "%";
    $("#priceText").textContent = `${money(a)} – ${money(b)}`;
    $$(".price-presets button").forEach((btn) => {
      const [x, y] = btn.dataset.range.split(",").map(Number);
      btn.classList.toggle("on", x === a && y === b);
    });
  }

  function filteredMenu() {
    const q = filter.q.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");
    let list = MENU.filter((d) => {
      if (filter.meal !== "all" && d.meal !== filter.meal) return false;
      if (d.price < filter.min || d.price > filter.max) return false;
      if (filter.partner !== "all" && d.partner !== filter.partner) return false;
      for (const t of filter.tags) if (!d.tags.includes(t)) return false;
      if (q) {
        const hay = (d.name + " " + d.desc + " " + d.ingredients.join(" ")).toLowerCase()
          .normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    const s = filter.sort;
    if (s === "price-asc") list.sort((a, b) => a.price - b.price);
    if (s === "price-desc") list.sort((a, b) => b.price - a.price);
    if (s === "kcal-asc") list.sort((a, b) => a.kcal - b.kcal);
    if (s === "protein-desc") list.sort((a, b) => b.protein - a.protein);
    return list;
  }

  function renderMenu() {
    const list = filteredMenu();
    $("#resultCount").textContent = `Tìm thấy ${list.length} món`;
    $("#menuEmpty").hidden = list.length > 0;
    $("#menuGrid").innerHTML = list.map((d, i) => {
      const tier = tierOf(d);
      const partner = partnerById(d.partner);
      const badges = d.tags.filter((t) => ["ban-chay", "moi", "chay"].includes(t))
        .map((t) => `<span class="badge ${t}">${TAG_NAME[t]}</span>`).join("");
      return `
      <article class="dish" style="animation-delay:${i * 40}ms">
        <div class="dish-img" data-detail="${d.id}">
          ${dishImage(d)}
          <div class="badges">${badges}</div>
          <span class="kcal-pill"><i class="fa-solid fa-fire-flame-curved"></i> ${d.kcal} kcal</span>
        </div>
        <div class="dish-info">
          <div class="dish-meta"><span class="tier ${tier.cls}">${tier.name}</span><span>${partner ? esc(partner.short) : ""}</span></div>
          <h3 data-detail="${d.id}">${esc(d.name)}</h3>
          <p>${esc(d.desc)}</p>
          <div class="macros">
            <span><b>${d.protein}g</b>Đạm</span><span><b>${d.carb}g</b>Tinh bột</span><span><b>${d.fat}g</b>Béo</span>
          </div>
          <div class="dish-foot">
            <span class="price">${money(d.price)}</span>
            <button class="add-btn" data-quick-add="${d.id}" aria-label="Thêm ${esc(d.name)} vào giỏ"><i class="fa-solid fa-plus"></i></button>
          </div>
        </div>
      </article>`;
    }).join("");
  }

  function bindFilters() {
    $("#mealTabs").addEventListener("click", (e) => {
      const b = e.target.closest(".tab"); if (!b) return;
      $$(".tab").forEach((t) => t.classList.toggle("active", t === b));
      filter.meal = b.dataset.meal; renderMenu();
    });
    [minIn, maxIn].forEach((el) => el.addEventListener("input", () => { updateRangeUI(); renderMenu(); }));
    $$(".price-presets button").forEach((b) => b.addEventListener("click", () => {
      const [x, y] = b.dataset.range.split(",").map(Number);
      minIn.value = Math.max(x, PMIN); maxIn.value = Math.min(y, PMAX);
      updateRangeUI(); renderMenu();
    }));
    $("#search").addEventListener("input", (e) => { filter.q = e.target.value; renderMenu(); });
    $("#partnerFilter").addEventListener("change", (e) => { filter.partner = e.target.value; renderMenu(); });
    $("#sortBy").addEventListener("change", (e) => { filter.sort = e.target.value; renderMenu(); });
    $("#tagChips").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      const t = b.dataset.tag;
      filter.tags.has(t) ? filter.tags.delete(t) : filter.tags.add(t);
      b.classList.toggle("on"); renderMenu();
    });
    $("#resetFilters").addEventListener("click", resetFilters);
  }

  function resetFilters() {
    Object.assign(filter, { meal: "all", q: "", partner: "all", sort: "default" });
    filter.tags.clear();
    minIn.value = PMIN; maxIn.value = PMAX;
    $("#search").value = ""; $("#partnerFilter").value = "all"; $("#sortBy").value = "default";
    $$("#tagChips button").forEach((b) => b.classList.remove("on"));
    $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.meal === "all"));
    updateRangeUI(); renderMenu();
  }

  /* =========================================================
     2. CHI TIẾT MÓN (kiểu Salady: thành phần + dinh dưỡng + tùy chỉnh)
     ========================================================= */
  let current = null, curQty = 1;

  function openModal(id) { const m = $("#" + id); m.classList.add("open"); m.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; }
  function closeModal(m) { m.classList.remove("open"); m.setAttribute("aria-hidden", "true"); if (!$(".modal.open") && !$("#cart.open")) document.body.style.overflow = ""; }

  function openDish(id) {
    const d = dishById(id); if (!d) return;
    current = d; curQty = 1;
    const p = partnerById(d.partner);
    $("#dishMedia").innerHTML = dishImage(d);
    $("#dishTags").innerHTML = `<span class="badge">${tierOf(d).name}</span>` +
      d.tags.map((t) => `<span class="badge ${t}">${TAG_NAME[t]}</span>`).join("");
    $("#dishName").textContent = d.name;
    $("#dishDesc").textContent = d.desc;
    $("#dishPartner").innerHTML = p ? `<i class="fa-solid fa-store"></i> Nấu bởi <b>${esc(p.name)}</b>` : "";
    $("#dishIngredients").innerHTML = d.ingredients.map((x) => `<span>${esc(x)}</span>`).join("");
    const pct = (v, max) => Math.min(100, Math.round((v / max) * 100));
    $("#dishNutri").innerHTML = `
      <div><b>${d.kcal}</b><small>kcal</small><div class="bar"><i style="width:${pct(d.kcal, 700)}%"></i></div></div>
      <div><b>${d.protein}g</b><small>Đạm</small><div class="bar"><i style="width:${pct(d.protein, 40)}%"></i></div></div>
      <div><b>${d.carb}g</b><small>Tinh bột</small><div class="bar"><i style="width:${pct(d.carb, 70)}%"></i></div></div>
      <div><b>${d.fat}g</b><small>Chất béo</small><div class="bar"><i style="width:${pct(d.fat, 30)}%"></i></div></div>`;
    $$("#dishModal .seg").forEach((seg) => $$("button", seg).forEach((b, i) => b.classList.toggle("on", i === 0)));
    updateDishTotal();
    openModal("dishModal");
  }
  function updateDishTotal() { $("#dishQty").textContent = curQty; $("#dishTotal").textContent = money(current.price * curQty); }
  function currentOptions() {
    const o = {};
    $$("#dishModal .seg").forEach((seg) => { o[seg.dataset.opt] = $("button.on", seg).textContent; });
    return o;
  }

  function bindDishModal() {
    document.addEventListener("click", (e) => {
      const det = e.target.closest("[data-detail]"); if (det) return openDish(det.dataset.detail);
      const qa = e.target.closest("[data-quick-add]");
      if (qa) { addToCart(qa.dataset.quickAdd, 1, defaultOptions()); flyFrom(qa); }
    });
    $$("#dishModal .seg").forEach((seg) => seg.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      $$("button", seg).forEach((x) => x.classList.toggle("on", x === b));
    }));
    $$("#dishModal [data-qty]").forEach((b) => b.addEventListener("click", () => {
      curQty = Math.max(1, Math.min(20, curQty + +b.dataset.qty)); updateDishTotal();
    }));
    $("#dishAdd").addEventListener("click", () => {
      addToCart(current.id, curQty, currentOptions());
      closeModal($("#dishModal"));
    });
    // Đóng modal: nút X, bấm nền, phím Esc
    $$(".modal").forEach((m) => m.addEventListener("click", (e) => {
      if (e.target === m || e.target.closest("[data-close]")) closeModal(m);
    }));
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      const m = $(".modal.open"); if (m) return closeModal(m);
      if ($("#cart.open")) closeCart();
    });
  }
  const defaultOptions = () => ({ cay: "Không cay", rau: "Bình thường", sot: "Để riêng" });

  /* Hiệu ứng chấm bay vào giỏ */
  function flyFrom(el) {
    const target = $(".fab-cart.visible") || $(window.innerWidth > 900 ? ".sidebar-cart" : ".cart-icon");
    if (!target) return;
    const a = el.getBoundingClientRect(), b = target.getBoundingClientRect();
    const dot = document.createElement("div");
    Object.assign(dot.style, {
      position: "fixed", left: a.left + a.width / 2 - 10 + "px", top: a.top + a.height / 2 - 10 + "px", width: "20px", height: "20px",
      borderRadius: "50%", background: "var(--green)", zIndex: 300, transition: "all .7s cubic-bezier(.5,-0.4,.7,1)", pointerEvents: "none",
    });
    document.body.appendChild(dot);
    requestAnimationFrame(() => {
      dot.style.left = b.left + b.width / 2 - 6 + "px"; dot.style.top = b.top + b.height / 2 - 6 + "px";
      dot.style.width = dot.style.height = "12px"; dot.style.opacity = ".3";
    });
    setTimeout(() => dot.remove(), 750);
  }

  /* =========================================================
     3. GIỎ HÀNG
     ========================================================= */
  // Mỗi dòng: { key, id, qty, opts, combo? }
  let cart = store.get("uhb-cart", []).filter((l) => (l.combo ? COMBOS.find((c) => c.id === l.combo) : dishById(l.id)));
  let coupon = null;

  const lineKey = (id, opts) => id + "|" + Object.values(opts || {}).join("|");

  function addToCart(id, qty, opts) {
    const key = lineKey(id, opts);
    const line = cart.find((l) => l.key === key);
    line ? (line.qty += qty) : cart.push({ key, id, qty, opts });
    saveCart();
    toast(`<i class="fa-solid fa-circle-check"></i> Đã thêm <b>${esc(dishById(id).name)}</b> vào giỏ`);
  }
  function addCombo(cid) {
    const key = "combo|" + cid;
    const line = cart.find((l) => l.key === key);
    line ? line.qty++ : cart.push({ key, combo: cid, qty: 1 });
    saveCart();
    toast(`<i class="fa-solid fa-circle-check"></i> Đã thêm <b>${esc(COMBOS.find((c) => c.id === cid).name)}</b>`);
  }
  function saveCart() { store.set("uhb-cart", cart); renderCart(); bumpCount(); }

  function lineInfo(l) {
    if (l.combo) {
      const c = COMBOS.find((x) => x.id === l.combo);
      const dishes = c.items.map(dishById).filter(Boolean);
      const sum = (k) => dishes.reduce((s, d) => s + d[k], 0);
      return { name: c.name, sub: dishes.map((d) => d.name).join(" + "), price: c.price, kcal: sum("kcal"),
        protein: sum("protein"), carb: sum("carb"), fat: sum("fat"), thumb: `<div class="ph" style="--ph:#fbe6c8">${c.emoji}</div>` };
    }
    const d = dishById(l.id);
    return { name: d.name, sub: Object.values(l.opts || {}).join(" · "), price: d.price, kcal: d.kcal,
      protein: d.protein, carb: d.carb, fat: d.fat, thumb: dishImage(d) };
  }

  function totals() {
    let sub = 0, kcal = 0, protein = 0, carb = 0, fat = 0, count = 0;
    cart.forEach((l) => {
      const i = lineInfo(l);
      sub += i.price * l.qty; kcal += i.kcal * l.qty; protein += i.protein * l.qty; carb += i.carb * l.qty; fat += i.fat * l.qty; count += l.qty;
    });
    let discount = 0;
    if (coupon) discount = coupon.type === "percent" ? Math.round((sub * coupon.value) / 100 / 1000) * 1000 : Math.min(coupon.value, sub);
    return { sub, discount, grand: sub - discount, kcal, protein, carb, fat, count };
  }

  function bumpCount() {
    $$("[data-cart-count]").forEach((c) => { c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); });
  }

  function renderCart() {
    const t = totals();
    $$("[data-cart-count]").forEach((c) => (c.textContent = t.count));
    $("#cartEmpty").hidden = cart.length > 0;
    $("#cartFilled").hidden = cart.length === 0;
    $("#cartList").innerHTML = cart.map((l) => {
      const i = lineInfo(l);
      return `<li class="cart-item">
        <div class="cart-thumb">${i.thumb}</div>
        <div><b>${esc(i.name)}</b><small>${esc(i.sub)}</small><small>${i.kcal} kcal / phần</small>
          <span class="line-price">${money(i.price * l.qty)}</span></div>
        <div class="cart-side">
          <div class="qty"><button data-line="${esc(l.key)}" data-d="-1" aria-label="Giảm">−</button><span>${l.qty}</span><button data-line="${esc(l.key)}" data-d="1" aria-label="Tăng">+</button></div>
          <button class="remove" data-remove="${esc(l.key)}"><i class="fa-solid fa-trash-can"></i> Xóa</button>
        </div></li>`;
    }).join("");

    // Calo: so với mức tham khảo ~2000 kcal/ngày
    $("#kcalTotal").textContent = t.kcal.toLocaleString("vi-VN") + " kcal";
    const pct = Math.min(100, Math.round((t.kcal / 2000) * 100));
    $("#kcalFill").style.width = pct + "%";
    $("#kcalNote").textContent = `≈ ${pct}% nhu cầu năng lượng tham khảo 2.000 kcal/ngày`;
    $("#mProtein").textContent = t.protein; $("#mCarb").textContent = t.carb; $("#mFat").textContent = t.fat;

    $("#subTotal").textContent = money(t.sub);
    $("#discountRow").hidden = !t.discount;
    $("#discount").textContent = "-" + money(t.discount);
    $("#grandTotal").textContent = money(t.grand);
  }

  function openCart() { $("#cart").classList.add("open"); $("#cartBackdrop").classList.add("open"); $("#cart").setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; }
  function closeCart() { $("#cart").classList.remove("open"); $("#cartBackdrop").classList.remove("open"); $("#cart").setAttribute("aria-hidden", "true"); if (!$(".modal.open")) document.body.style.overflow = ""; }

  function bindCart() {
    $$("[data-open-cart]").forEach((b) => b.addEventListener("click", () => { closeNav(); openCart(); }));
    $$("[data-close-cart]").forEach((b) => b.addEventListener("click", closeCart));
    $("#cartBackdrop").addEventListener("click", closeCart);
    $("#cartList").addEventListener("click", (e) => {
      const q = e.target.closest("[data-line]");
      if (q) {
        const l = cart.find((x) => x.key === q.dataset.line);
        l.qty += +q.dataset.d;
        if (l.qty <= 0) cart = cart.filter((x) => x !== l);
        return saveCart();
      }
      const r = e.target.closest("[data-remove]");
      if (r) { cart = cart.filter((x) => x.key !== r.dataset.remove); saveCart(); }
    });

    // Ngày nhận, điểm nhận, khung giờ
    const days = [0, 1, 2].map((n) => {
      const d = new Date(); d.setDate(d.getDate() + n);
      const label = n === 0 ? "Hôm nay" : n === 1 ? "Ngày mai" : "Ngày kia";
      return `${label}, ${d.toLocaleDateString("vi-VN", { weekday: "long", day: "2-digit", month: "2-digit" })}`;
    });
    $("#daySelect").innerHTML = days.map((d) => `<option>${d}</option>`).join("");
    $("#pointSelect").innerHTML = PICKUP_POINTS.map((p) => `<option>${esc(p)}</option>`).join("");
    $("#slotList").innerHTML = TIME_SLOTS.map((s) => `<button type="button">${esc(s)}</button>`).join("");
    $("#slotList").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      $$("#slotList button").forEach((x) => x.classList.toggle("on", x === b));
      $("#slotList").classList.remove("invalid");
    });

    // Mã giảm giá
    $("#applyCoupon").addEventListener("click", () => {
      const code = $("#couponInput").value.trim().toUpperCase();
      const msg = $("#couponMsg");
      if (COUPONS[code]) { coupon = COUPONS[code]; msg.textContent = "✓ " + coupon.label; msg.className = "coupon-msg ok"; }
      else { coupon = null; msg.textContent = code ? "Mã không hợp lệ. Thử ULIS10 hoặc HEALTHY5" : ""; msg.className = "coupon-msg err"; }
      renderCart();
    });

    $("#checkoutForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = e.target;
      let ok = true;
      const name = f.name.value.trim(), phone = f.phone.value.replace(/\s/g, "");
      f.name.classList.toggle("invalid", !name); if (!name) ok = false;
      const phoneOk = /^0\d{9}$/.test(phone);
      f.phone.classList.toggle("invalid", !phoneOk); if (!phoneOk) ok = false;
      const slot = $("#slotList button.on");
      $("#slotList").classList.toggle("invalid", !slot); if (!slot) ok = false;
      if (!ok) return toast(`<i class="fa-solid fa-triangle-exclamation"></i> Vui lòng điền tên, số điện thoại (10 số) và chọn khung giờ`);
      placeOrder({ name, phone, day: f.day.value, point: f.point.value, slot: slot.textContent, pay: f.pay.value, note: f.note.value.trim() });
      f.reset(); $$("#slotList button").forEach((x) => x.classList.remove("on"));
    });
  }

  function placeOrder(info) {
    const t = totals();
    const code = "UHB" + Date.now().toString().slice(-6);
    $("#orderCode").textContent = code;
    $("#orderSummary").innerHTML = `
      ${cart.map((l) => { const i = lineInfo(l); return `<div><span>${l.qty} × ${esc(i.name)}</span><b>${money(i.price * l.qty)}</b></div>`; }).join("")}
      <hr />
      <div><span>Người nhận</span><b>${esc(info.name)} · ${esc(info.phone)}</b></div>
      <div><span>Nhận lúc</span><b>${esc(info.slot)}</b></div>
      <div><span>Ngày</span><b>${esc(info.day)}</b></div>
      <div><span>Tại</span><b>${esc(info.point)}</b></div>
      <div><span>Thanh toán</span><b>${esc(info.pay)}</b></div>
      <div><span>Năng lượng</span><b>${t.kcal} kcal</b></div>
      <hr />
      <div><span>Tổng cộng</span><b>${money(t.grand)}</b></div>`;
    // Mã QR minh họa (không phải mã thanh toán thật)
    if (info.pay !== "Tiền mặt") {
      let seed = [...code].reduce((s, c) => s + c.charCodeAt(0), 0);
      const cells = Array.from({ length: 144 }, (_, i) => {
        const r = Math.floor(i / 12), c = i % 12;
        const corner = (r < 3 && c < 3) || (r < 3 && c > 8) || (r > 8 && c < 3);
        seed = (seed * 9301 + 49297) % 233280;
        return `<i class="${corner || seed / 233280 > 0.55 ? "b" : ""}"></i>`;
      }).join("");
      $("#qrDemo").innerHTML = `<div class="qr">${cells}</div><span>Mã QR ${esc(info.pay)} minh họa</span>`;
    } else $("#qrDemo").innerHTML = "";
    cart = []; coupon = null; $("#couponInput").value = ""; $("#couponMsg").textContent = "";
    saveCart(); closeCart();
    openModal("successModal");
    confetti();
  }

  function confetti() {
    const box = $("#confetti"); box.innerHTML = "";
    const colors = ["#8cc63f", "#3f6f2a", "#f2a65a", "#f2b33a", "#b6dc7e"];
    for (let i = 0; i < 60; i++) {
      const c = document.createElement("i");
      c.style.left = Math.random() * 100 + "%";
      c.style.background = colors[i % colors.length];
      c.style.animationDelay = Math.random() * 0.6 + "s";
      c.style.transform = `rotate(${Math.random() * 360}deg)`;
      box.appendChild(c);
    }
  }

  /* =========================================================
     4. COMBO
     ========================================================= */
  function renderCombos() {
    $("#comboGrid").innerHTML = COMBOS.map((c) => {
      const dishes = c.items.map(dishById).filter(Boolean);
      const retail = dishes.reduce((s, d) => s + d.price, 0);
      const kcal = dishes.reduce((s, d) => s + d.kcal, 0);
      return `<article class="combo reveal">
        ${c.badge ? `<span class="ribbon">${esc(c.badge)}</span>` : ""}
        <div class="combo-emoji">${c.emoji}</div>
        <h3>${esc(c.name)}</h3>
        <p>${esc(c.desc)}</p>
        <ul>${dishes.map((d) => `<li><span>${d.emoji} ${esc(d.name)}</span><small>${d.kcal} kcal</small></li>`).join("")}</ul>
        <div class="combo-price"><b>${money(c.price)}</b>${retail > c.price ? `<s>${money(retail)}</s>` : ""}<span>${kcal} kcal</span></div>
        <button class="btn btn-primary btn-block" data-combo="${c.id}"><i class="fa-solid fa-cart-plus"></i> Thêm combo</button>
      </article>`;
    }).join("");
    $("#comboGrid").addEventListener("click", (e) => {
      const b = e.target.closest("[data-combo]"); if (b) { addCombo(b.dataset.combo); flyFrom(b); }
    });
  }

  /* =========================================================
     5. ĐỐI TÁC BẾP
     ========================================================= */
  function renderPartners() {
    $("#partnerGrid").innerHTML = PARTNERS.map((p) => {
      const count = MENU.filter((m) => m.partner === p.id).length;
      const initial = p.short.replace(/[^A-Za-zÀ-ỹ0-9]/g, "").charAt(0) || "?";
      return `<article class="partner reveal">
        <div class="partner-top">
          <div class="partner-logo" style="background:${p.color}">
            <img src="${esc(p.logo)}" alt="Logo ${esc(p.name)}" onerror="this.remove()" />${esc(initial)}${p.short.match(/\d+/)?.[0] ?? ""}
          </div>
          <div><h3>${esc(p.name)}</h3><span class="signed"><i class="fa-solid fa-file-signature"></i> Đã ký hợp đồng</span></div>
        </div>
        <p><i class="fa-solid fa-utensils"></i> ${esc(p.specialty)}</p>
        <p><i class="fa-solid fa-location-dot"></i> ${esc(p.address)}</p>
        <p><i class="fa-solid fa-calendar-check"></i> ${esc(p.since)}</p>
        <div class="certs">${p.certs.map((c) => `<span>✓ ${esc(c)}</span>`).join("")}</div>
        <span class="count">${count} món đang bán trên ULIS Healthy Bites</span>
        <button class="btn btn-ghost btn-block" data-partner="${p.id}">Xem món của bếp này <i class="fa-solid fa-arrow-right"></i></button>
      </article>`;
    }).join("");
    $("#partnerGrid").addEventListener("click", (e) => {
      const b = e.target.closest("[data-partner]"); if (!b) return;
      resetFilters();
      filter.partner = b.dataset.partner; $("#partnerFilter").value = filter.partner;
      renderMenu();
      $("#thuc-don").scrollIntoView({ behavior: "smooth" });
    });
  }

  /* =========================================================
     6. ĐÁNH GIÁ
     ========================================================= */
  let myReviews = store.get("uhb-reviews", []);
  let starValue = 5;

  function starsHTML(n) {
    const full = Math.round(n);
    return "★".repeat(full) + `<span class="off">${"★".repeat(5 - full)}</span>`;
  }
  function renderReviews() {
    const all = [...myReviews.map((r) => ({ ...r, mine: true })), ...REVIEWS];
    const avg = all.reduce((s, r) => s + r.stars, 0) / (all.length || 1);
    $("#avgScore").textContent = avg.toFixed(1);
    $("#avgStars").innerHTML = starsHTML(avg);
    $("#reviewTotal").textContent = `${all.length} đánh giá`;
    const colors = ["#8cc63f", "#f2a65a", "#6aa8a0", "#d9706b", "#3f6f2a"];
    $("#reviewGrid").innerHTML = all.map((r, i) => `
      <article class="review">
        <div class="review-head">
          <div class="avatar" style="background:${colors[i % colors.length]}">${esc(r.name.trim().charAt(0).toUpperCase())}</div>
          <div><b>${esc(r.name)}${r.sample ? '<span class="tag-sample">Minh họa</span>' : ""}${r.mine ? '<span class="tag-mine">Của bạn</span>' : ""}</b>
          <div class="stars">${starsHTML(r.stars)}</div></div>
        </div>
        <p>${esc(r.text)}</p>
        <span class="dish-name">🍽 ${esc(r.dish)}</span>
      </article>`).join("");
  }
  function bindReviews() {
    $("#reviewDish").innerHTML = [...MENU.map((m) => m.name), ...COMBOS.map((c) => c.name)].map((n) => `<option>${esc(n)}</option>`).join("");
    const paint = () => $$("#starInput button").forEach((b) => b.classList.toggle("on", +b.dataset.v <= starValue));
    paint();
    $("#starInput").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { starValue = +b.dataset.v; paint(); } });
    $("#openReviewForm").addEventListener("click", () => openModal("reviewModal"));
    $("#reviewForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = e.target;
      if (!f.name.value.trim() || !f.text.value.trim()) return toast("Vui lòng điền tên và cảm nhận nhé!");
      myReviews.unshift({ name: f.name.value.trim(), dish: f.dish.value, text: f.text.value.trim(), stars: starValue });
      store.set("uhb-reviews", myReviews);
      f.reset(); starValue = 5; paint();
      closeModal($("#reviewModal"));
      renderReviews();
      toast(`<i class="fa-solid fa-heart"></i> Cảm ơn bạn đã đánh giá!`);
      $("#danh-gia").scrollIntoView({ behavior: "smooth" });
    });
  }

  /* =========================================================
     7. MENU, CUỘN TRANG, HIỆU ỨNG
     ========================================================= */
  function closeNav() { $("#sidebar").classList.remove("open"); $("#navBackdrop").classList.remove("open"); }
  function bindNav() {
    $("#menuToggle").addEventListener("click", () => { $("#sidebar").classList.add("open"); $("#navBackdrop").classList.add("open"); });
    $("#navBackdrop").addEventListener("click", closeNav);
    $$("#nav a").forEach((a) => a.addEventListener("click", closeNav));

    // Tô sáng mục menu theo phần đang xem
    const links = $$("#nav a");
    const sections = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => spy.observe(s));

    // Hiện nút giỏ hàng nổi sau khi cuộn qua hero
    const fab = $(".fab-cart");
    const onScroll = () => fab.classList.toggle("visible", window.scrollY > window.innerHeight * 0.6 && window.innerWidth > 900);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
  }

  function bindReveal() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("show");
        // Đếm số trong phần khảo sát
        $$("[data-count]", en.target).forEach((el) => {
          const end = parseFloat(el.dataset.count); const start = performance.now();
          const step = (now) => {
            const k = Math.min(1, (now - start) / 1200);
            el.textContent = (end * (1 - Math.pow(1 - k, 3))).toFixed(1).replace(".", ",");
            if (k < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
        io.unobserve(en.target);
      });
    }, { threshold: 0.15 });
    $$(".reveal").forEach((el) => io.observe(el));
  }

  /* ---------- Khởi động ---------- */
  renderPartnerOptions();
  updateRangeUI();
  renderMenu();
  renderCombos();
  renderPartners();
  renderReviews();
  renderCart();
  bindFilters();
  bindDishModal();
  bindCart();
  bindReviews();
  bindNav();
  bindReveal();
})();
