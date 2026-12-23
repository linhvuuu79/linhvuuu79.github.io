/* Trang chủ: chùm móc khoá cắt từ một ảnh thành từng lớp trong thư mục key/, mỗi món lắc quanh điểm treo của nó.
   Mọi toạ độ bên dưới là toạ độ trong ảnh gốc 1344 x 756. */
const build = async () => {
  const cv = $("#gl"), g = cv.getContext("2d");
  const STRAP = 1.09;                  /* strap to hơn ảnh gốc một chút; đổi số này để chỉnh */
  const load = (name, x, y) => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok({ im, x, y, w: im.width / 2, h: im.height / 2 }); im.onerror = () => no(new Error(name)); im.src = `key/${name}.webp`; });
  const [top, tag, chain, bones, band] = await Promise.all([load("top", 584, 56), load("contact", 406, 260), load("chain", 698, 236), load("fish", 734, 294), load("strap", 610, 302)]);
  /* điểm treo, trục dọc và nửa bề rộng của từng món; side: món nằm bên nào của strap */
  const charms = [
    { id: "contact", px: 604, py: 269, ex: 452, ey: 548, half: 52, k: 1, side: -1, mass: 1.5, rest: .008 },
    { id: "work", px: 677, py: 304.5, ex: 717, ey: 698, half: 60, k: STRAP, side: 0, mass: 1.2, rest: 0 },
    { id: "about", px: 706, py: 247, ex: 866, ey: 522, half: 46, k: 1, side: 1, mass: 1.4, rest: -.035 }
  ].map(c => ({ ...c, a: c.rest, v: 0, turn: 0, tv: 0, big: 0, lean: Math.atan2(c.px - c.ex, c.ey - c.py) })), [cTag, cBand, cFish] = charms;

  $("#hint").textContent = C.hint[touch ? 1 : 0];
  let w = 0, h = 0, dpr = 1, S = 1, ox = 0, oy = 0, lift = 0, tilt = 0, mx = 0, px = -1, py = -1, inside = false, raf = 0, prev = 0, m = view === "work" ? 1 : 0, push = 0, away = 0, ax = 0, ay = 0, flex = 0, fv = 0, lively = 0, tail = 0, tailV = 0;
  const size = () => {
    w = cv.clientWidth; h = cv.clientHeight; if (!w || !h) return; dpr = Math.min(devicePixelRatio || 1, 2.5); cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    /* vùng nhìn thấy giữa menu và chân trang: cả chùm cao 645, rộng 545 */
    const see = Math.max(150, h - 130 - (w > 640 && w < 821 ? 120 : 0)); S = Math.min(see / 645, w / 545, w > 820 ? w / 1850 : 9); ox = w / 2 - 664 * S; oy = 70 + (see - 645 * S) / 2 - 98 * S; if (w < 821) oy = 70 - 94 * S;
    /* LINH VU và PORTFOLIO nằm trên đường giữa màn hình; chùm móc dịch nhẹ về giữa khoảng trống của hai tên */
    const box = stage.getBoundingClientRect(), all = $("#home").getBoundingClientRect(); root.style.setProperty("--mid", all.top + all.height / 2 - box.top + "px");
    if (w > 820) ox += (($("#who").getBoundingClientRect().left + $("#who h1").offsetWidth + role.getBoundingClientRect().left) / 2 - w / 2) * .6;
    /* gợi ý bấm nằm ở khoảng trống dưới thẻ CONTACT, sát bên trái strap */
    const d = R().top - stage.getBoundingClientRect().top; Object.assign($("#hint").style, { left: ox + (w < 641 ? 612 : 594) * S + "px", top: oy + d + 664 * S + "px" }); wakeLoop();
  };

  /* ===== chuột ===== */
  const R = () => cv.getBoundingClientRect(), toRest = (c, x, y) => { const r = R(), X = (x - r.left - ox) / S - c.px, Y = (y - r.top - oy) / S - c.py, a = -(c.a + tilt), k = c.k * (1 + c.big * .04); return [(X * Math.cos(a) - Y * Math.sin(a)) / k, (X * Math.sin(a) + Y * Math.cos(a)) / k]; };
  const off = (c, x, y) => { const [X, Y] = toRest(c, x, y), dx = c.ex - c.px, dy = c.ey - c.py, l = Math.hypot(dx, dy), along = (X * dx + Y * dy) / l, across = Math.abs(X * dy - Y * dx) / l; return along < -6 || along > l + 14 ? 9 : across / c.half; };
  const charmAt = (x, y) => { let best = "", d = 1.12; for (const c of charms) { const o = off(c, x, y); if (c.id === hot && o < 1.12) return hot; if (o < d) { d = o; best = c.id; } } return best; };
  const nudge = id => { if (!pick(id) || !id || still) return; const c = charms.find(c => c.id === id), way = Math.random() < .5 ? -1 : 1; c.tv += way * 5; c.v += way * (id === "work" ? .75 : 1.7); if (id === "work") { lively = 1; fv += way * 260; } if (id === "about") tailV += way * 2.4;
    /* rê vào strap: hai món bên cạnh văng ra hai phía rồi đung đưa tắt dần; đặt vận tốc chứ không cộng dồn nên rê ra vào liên tục cũng không giật */
    if (id === "work") for (const s of [cTag, cFish]) { s.v = -s.side * Math.max(2.6, -s.side * s.v); s.tv += s.side * 3; } else cBand.v += c.side * .6; };
  const track = t => {
    if (page.open || view === "work" || m > .2) return; const key = document.activeElement && document.activeElement.matches("#hot button:focus-visible");
    if (!inside) { if (hot && !key && !touch) nudge(""); return; }
    /* món đang chọn được giữ khi chuột đứng yên, dù nó lắc ra khỏi con trỏ: không bị rè */
    const id = charmAt(px, py), near = hot && Math.hypot(px - ax, py - ay) < 26; if (id === hot) { away = t; if (id) { ax = px; ay = py; } } else if (!near && (!hot || t - away > 110)) { nudge(id); away = t; ax = px; ay = py; } stage.style.cursor = hot ? "pointer" : "";
  };
  addEventListener("pointermove", ev => { const nx = ev.clientX / innerWidth * 2 - 1; push += Math.max(-.4, Math.min(.4, nx - mx)); mx = nx; if (ev.pointerType === "mouse") { px = ev.clientX; py = ev.clientY; inside = $("#home").contains(ev.target) && !ev.target.closest("button,a"); } });
  document.documentElement.addEventListener("pointerleave", () => inside = false);
  let tapped = "";
  stage.addEventListener("click", ev => { if (view === "work" || page.open || ev.target.closest("button")) return; const id = inside && hot || charmAt(ev.clientX, ev.clientY); if (touch && id !== tapped) { tapped = id; if (id && on) wake().then(() => play(NOISE[id]), () => {}); return nudge(id); } if (!id) return; tapped = ""; visit(id, id === "work" ? null : rectOf(id)); });
  document.querySelectorAll("#hot button").forEach(b => { b.onfocus = () => { if (b.matches(":focus-visible")) nudge(b.dataset.to); }; b.onblur = () => { if (!inside) nudge(""); }; });
  rectOf = id => { const c = charms.find(c => c.id === id), r = R(), a = c.a + tilt, k = c.k * S, dx = c.ex - c.px, dy = c.ey - c.py, l = Math.hypot(dx, dy), nx = dy / l * c.half, ny = -dx / l * c.half, X = [], Y = []; for (const [u, v] of [[0, 1], [0, -1], [1, 1], [1, -1]]) { const x = (u * dx + v * nx) * k, y = (u * dy + v * ny) * k; X.push(r.left + ox + c.px * S + x * Math.cos(a) - y * Math.sin(a)); Y.push(r.top + oy + c.py * S + x * Math.sin(a) + y * Math.cos(a)); } return { left: Math.min(...X), right: Math.max(...X), top: Math.min(...Y), bottom: Math.max(...Y) }; };

  /* ===== vẽ ===== */
  const put = l => g.drawImage(l.im, l.x, l.y, l.w, l.h);
  /* xoay quanh điểm treo; món vừa được chạm còn hơi quay mặt quanh trục dọc của nó */
  const hang = (c, draw) => { const k = c.k * (1 + c.big * .04); g.save(); g.translate(c.px, c.py); g.rotate(c.a + c.lean); g.scale(Math.cos(c.turn) * k, k); g.rotate(-c.lean); g.translate(-c.px, -c.py); draw(); g.restore(); };
  /* strap vải: cắt thành dải ngang mỏng, càng xuống dưới càng đung đưa nhiều */
  const cloth = t => { const n = band.im.height, step = 3; for (let y = 0; y < n; y += step) { const v = Math.max(0, (y / 2 - 40) / (band.h - 40)), dx = flex * v * v + lively * 5 * Math.sin(v * 9 - t / 110) * v, hh = Math.min(step + 1, n - y); g.drawImage(band.im, 0, y, band.im.width, hh, band.x + dx, band.y + y / 2, band.w, hh / 2); } };
  const frame = t => {
    raf = 0; const dt = Math.min(.034, Math.max(.004, (t - prev) / 1000 || .016)); prev = t; const live = still ? 0 : 1, goal = view === "work" ? 1 : 0;
    m = still || Math.abs(goal - m) < .001 ? goal : m + (goal - m) * (1 - Math.exp(-dt * 5)); lift = -m * m * h * 1.7; const k = 1 - Math.exp(-dt * 5), kick = push / dt * live; push = 0;
    const lit = charms.find(c => c.id === hot); $("#hint").classList.toggle("off", !!lit);
    /* cả chùm tự đung đưa nhẹ, mỗi món một nhịp */
    tilt = (Math.sin(t / 1350) * .032 + Math.sin(t / 2300 + 1) * .016) * live;
    charms.forEach((c, i) => {
      /* món bên cạnh né ra một chút khi có món đang được chọn */
      const goA = c.side * -.022 + (lit && lit !== c ? (c.side ? -c.side * (lit.side ? .5 : 1.6) : Math.sign(lit.side)) * .06 : 0) + (Math.sin(t / [760, 980, 690][i] + i * 2.1) * [.1, .055, .12][i] + Math.sin(t / 2900 + i) * .014) * (c === lit ? .5 : 1) * live, acc = (goA - c.a) * 26 / c.mass - c.v * 1.25 - kick * .55 / c.mass;
      c.v += acc * dt; c.a = still ? goA : c.a + c.v * dt; const lim = c.side ? (c.a * c.side < 0 ? .46 : .3) : .3; if (Math.abs(c.a) > lim) { c.a = Math.sign(c.a) * lim; c.v *= -.3; }
      c.tv += (-c.turn * 40 - c.tv * 2.6) * dt; c.turn = Math.max(-.7, Math.min(.7, c.turn + c.tv * dt * live)); c.big += ((c === lit ? 1 : 0) - c.big) * k * 1.4;
    });
    tailV += (-tail * 60 - tailV * 3.2 - cFish.v * 1.6) * dt; tail = Math.max(-.09, Math.min(.09, tail + tailV * dt * live));
    fv += (-flex * 34 - fv * 2.4 + cBand.v * 120 + kick * 14) * dt; flex = Math.max(-46, Math.min(46, flex + fv * dt * live)); lively *= Math.exp(-dt * 1.7);
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
    if (m < .97) {
      g.imageSmoothingQuality = "high"; g.translate(ox, oy + lift); g.scale(S, S); g.translate(664, 70); g.rotate(tilt); g.translate(-664, -70);
      put(top); hang(cTag, () => put(tag));
      hang(cFish, () => { g.save(); g.translate(758, 311); g.rotate(tail); g.translate(-758, -311); put(bones); g.restore(); put(chain); });
      hang(cBand, () => cloth(t));
    }
    track(t); if (document.activeElement && document.activeElement.parentNode.id === "hot") { const b = document.activeElement, r = rectOf(b.dataset.to), o = stage.getBoundingClientRect(); Object.assign(b.style, { left: r.left - o.left + "px", top: r.top - o.top + "px", width: r.right - r.left + "px", height: r.bottom - r.top + "px" }); }
    if ((!page.open || closing) && !(goal && m > .985)) raf = requestAnimationFrame(frame);
  };
  wakeLoop = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener("resize", size); size(); document.fonts.ready.then(size); window.__spot = rectOf;
};
/* nếu không tải được ảnh móc khoá thì hiện menu chữ thường */
build().catch(err => { console.warn("The keychain pictures did not load, using the plain menu", err); root.classList.add("flat"); });
