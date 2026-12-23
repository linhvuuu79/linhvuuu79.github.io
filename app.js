/* Âm thanh, điều hướng, folder và trang hồ sơ */
/* ---------- âm thanh, tạo trực tiếp bằng Web Audio ---------- */
let ac = null, noise, bus, dry, on = PREF.sound !== "off", made = 0;
const wake = () => {
  if (!ac) {
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return Promise.reject(); ac = new A();
    const n = ac.sampleRate, fill = (b, f) => { const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = f(i); return b; };
    noise = fill(ac.createBuffer(1, n * 2, n), () => Math.random() * 2 - 1);
    /* một căn phòng nhỏ để tiếng nghe gần và có độ vang nhẹ */
    const room = ac.createConvolver(), wet = ac.createGain(), out = ac.createDynamicsCompressor(); room.buffer = fill(ac.createBuffer(1, n * .7, n), i => (Math.random() * 2 - 1) * Math.exp(-i / n * 9)); wet.gain.value = .16;
    bus = ac.createGain(); dry = ac.createGain(); dry.connect(out); bus.connect(out); bus.connect(room); room.connect(wet).connect(out); out.connect(ac.destination);
  }
  return ac.resume();
};
/* một luồng nhiễu đã lọc: vải, giấy, tiếng chạm */
const hush = (t, type, f0, f1, q, len, vol, attack = .3) => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f0, t); b.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + len * attack); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(b).connect(g).connect(bus); s.start(t, Math.random() * 1.2, len + .02); };
/* hai miếng nhựa cứng chạm nhau: một cú gõ khô, trầm, tắt ngay, không ngân */
const clack = (t, p, vol) => {
  const s = ac.createBufferSource(), g = ac.createGain(), mix = ac.createGain(); s.buffer = noise; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + .011); s.connect(g); mix.connect(dry);
  for (const [f, q, v] of [[430, 5, 2.4], [980, 7, 2], [1650, 8, 1.3], [2700, 5, .5]]) { const b = ac.createBiquadFilter(), k = ac.createGain(); b.type = "bandpass"; b.frequency.value = f * p; b.Q.value = q; k.gain.value = v; g.connect(b).connect(k).connect(mix); }
  s.start(t, Math.random() * 1.5, .014);
};
const rnd = (a, b) => a + Math.random() * (b - a);
const play = kind => {
  if (!on || !ac || ac.state !== "running") return; const t = ac.currentTime + .004; made++;
  if (kind === "cloth") { let q = t; for (let i = 0; i < 4; i++) { const l = rnd(.1, .2); hush(q, "bandpass", rnd(1500, 2300), rnd(2800, 4400), .8, l, rnd(.16, .3), .45); hush(q + .01, "highpass", 5200, 6800, .6, l * .8, .05, .5); q += l * rnd(.6, .95); } for (let i = 0; i < 16; i++) hush(t + rnd(0, .5), "bandpass", rnd(3000, 6500), 3000, 3, .012, rnd(.03, .12), .1); }
  if (kind === "letters") { const p = rnd(.8, .9); clack(t, p, 1); clack(t + rnd(.05, .07), p * 1.12, .7); clack(t + rnd(.12, .16), p * .94, .5); clack(t + rnd(.21, .26), p * 1.08, .22); }
  if (kind === "bones") { let q = t; for (let i = 0; i < 6; i++) { clack(q, rnd(1.1, 1.4), .8 - i * .11); q += rnd(.028, .055); } }
  if (kind === "snap") { clack(t, 1.05, .9); clack(t + .06, 1.25, .5); }
  if (kind === "paper") { hush(t, "highpass", 2600, 4200, .5, .2, .06, .4); for (let i = 0; i < 20; i++) hush(t + rnd(0, .24), "bandpass", rnd(2400, 7500), 2600, 1.6, rnd(.006, .02), rnd(.05, .24), .1); }
  if (kind === "file") { hush(t, "bandpass", 900, 3600, .7, .34, .2, .7); for (let i = 0; i < 18; i++) hush(t + rnd(.04, .36), "bandpass", rnd(2200, 6000), 2400, 1.4, .014, rnd(.06, .2), .1); hush(t + .32, "lowpass", 340, 120, .8, .14, .7, .05); }
  if (kind === "tick") hush(t, "bandpass", 3600, 2600, 2, .014, .22, .1);
};
const sing = kind => { if (on) wake().then(() => play(kind), () => {}); };

/* ---------- trang chủ ---------- */
const still = matchMedia("(prefers-reduced-motion:reduce)").matches, root = document.body, stage = $("#stage"), role = $("#role"), page = $("#page"), body = $("#body");
const NOISE = { contact: "letters", work: "cloth", about: "bones" }, find = id => [...C.folders, { id: "about", name: t("about me"), skin: "black" }, { id: "contact", name: t("contact"), skin: "wine" }].find(f => f.id === id);
let view = "home", hot = "", shown = "", closing = false, from = null, wakeLoop = () => {}, rectOf = () => null;
const caption = id => { const k = C.charms[id]; role.classList.toggle("tell", !!k); if (k) $("#say").innerHTML = `<h2>${e(k.name)}</h2><p>${e(k.note)}</p><small>${t(touch ? "tap again to open" : "click to open")}</small>`; };
const pick = id => { if (id === hot) return false; hot = id; caption(id); $("#hot").dataset.on = id; if (id) play(NOISE[id]); return true; };
for (const ev of ["pointerup", "keydown"]) addEventListener(ev, () => { if (on && (!ac || ac.state !== "running")) wake().catch(() => {}); }, true);
const setHash = h => { try { history.replaceState(null, "", h ? "#" + h : location.pathname + location.search); } catch {} };
const mark = () => { const id = page.open ? shown : view, at = C.folders.some(f => f.id === id) ? "work" : id; document.querySelectorAll("nav [data-to]").forEach(b => { b.classList.toggle("on", b.dataset.to === at); b.dataset.to === at ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"); }); document.querySelectorAll("#sub button").forEach(b => b.classList.toggle("on", b.dataset.to === id)); };
const go = v => { view = v; pick(""); root.classList.toggle("work", v === "work"); $("#folders").inert = v !== "work"; $("#folders").scrollTop = 0; setHash(v === "work" ? "work" : ""); mark(); wakeLoop(); };

/* ---------- mở và đóng hồ sơ ---------- */
const inset = r => `inset(${Math.max(0, r.top)}px ${Math.max(0, innerWidth - r.right)}px ${Math.max(0, innerHeight - r.bottom)}px ${Math.max(0, r.left)}px round 12px)`, full = "inset(0px 0px 0px 0px round 0px)";
const fill = (id, quiet) => {
  const f = find(id), i = C.folders.indexOf(f), next = C.folders[(i + 1) % C.folders.length]; shown = id; page.setAttribute("aria-label", f.name); $("#sub").hidden = i < 0;
  body.innerHTML = `<article class="file ${f.skin}"><p class="tab">${i < 0 ? "" : `(0${i + 1}) `}${e(f.name)}</p>${PAGES[id]()}${id === "contact" ? "" : endContact()}</article>${i < 0 ? "" : `<button class="next" data-to="${next.id}"><small>${t("next folder")}</small>${e(next.name)}</button>`}`;
  page.scrollTop = 0; setHash(id); mark(); const here = $("#sub .on"); if (here) $("#sub").scrollLeft = here.offsetLeft - innerWidth / 3;
  if (!still && !quiet) [...$(".file", body).children].forEach((s, k) => k < 7 && s.animate({ transform: [`translateY(${70 + k * 34}px) rotate(${k % 2 ? 2.5 : -2.5}deg)`, "none"], opacity: [0, 1] }, { duration: 560, delay: 60 + k * 60, easing: "cubic-bezier(.2,.9,.25,1)", fill: "backwards" }));
};
/* cuộn tới một phần trong trang, ví dụ TikTok nằm trong social media */
const toPart = (part, soft) => { const t = part && $("#part-" + part, body); if (t) page.scrollTo({ top: $(".file", body).offsetTop + t.offsetTop - 30, behavior: soft && !still ? "smooth" : "auto" }); };
const open = (id, r) => { if (MOVED[id]) { open(MOVED[id], r); toPart(id); const y = page.scrollTop, img = [...body.querySelectorAll("img")]; Promise.allSettled(img.map(i => i.decode())).then(() => { if (Math.abs(page.scrollTop - y) < 3) toPart(id); }); return; } if (page.open) return fill(id); from = r; page.showModal(); fill(id); body.focus({ preventScroll: true }); if (r && !still) page.animate({ clipPath: [inset(r), full] }, { duration: 560, easing: "cubic-bezier(.7,0,.15,1)" }); };
const shut = then => {
  if (!page.open || closing) return; const end = () => { closing = false; page.close(); pick(""); if (then) go(then); else { setHash(view === "work" ? "work" : ""); mark(); } wakeLoop(); };
  sing("paper"); if (still) return end(); closing = true; wakeLoop(); const c = view === "work" && !then && $(`#folders [data-to="${shown}"]`), r = c ? c.getBoundingClientRect() : from || { top: innerHeight / 2, bottom: innerHeight / 2, left: innerWidth / 2, right: innerWidth / 2 };
  page.animate({ clipPath: [full, inset(r)] }, { duration: 380, easing: "cubic-bezier(.7,0,.2,1)" }).onfinish = end;
};
page.addEventListener("cancel", ev => { if (ev.target === page) { ev.preventDefault(); if (panel.hidden) shut(); else tuck(); } });
const visit = (to, r) => { tuck(); if (to === "home" || to === "work") { if (page.open) return shut(to); sing(to === "work" ? "cloth" : "snap"); return go(to); } sing("file"); open(to, r); };

/* ---------- bảng cài đặt ---------- */
const tuck = focus => { if (panel.hidden) return; const g = $(".gear", panel.parentNode); panel.hidden = true; g.setAttribute("aria-expanded", false); if (focus) g.focus(); };
/* đổi cỡ chữ hay ngôn ngữ làm trang dài ngắn khác đi: giữ người đọc ở đúng chỗ đang xem */
const hold = change => { const y = page.scrollTop / (page.scrollHeight || 1); change(); if (page.open) page.scrollTop = y * page.scrollHeight; dispatchEvent(new Event("resize")); };
const look = () => { const d = document.documentElement; d.dataset.look = PREF.theme; d.style.setProperty("--f", PREF.size); };
const setPref = (key, val) => {
  if (PREF[key] === val) return; PREF[key] = val; try { localStorage.setItem(key, val); } catch {}
  if (key === "sound") { on = val === "on"; if (!on && ac) ac.suspend(); }
  hold(() => { look(); if (key === "lang") { draw(); if (page.open) fill(shown, true); mark(); caption(hot); } });
  panel.querySelectorAll(`[data-set="${key}"]`).forEach(b => b.setAttribute("aria-pressed", b.dataset.val === val)); sing("snap");
};
/* rê vào một cỡ chữ thì ô xem trước đổi theo, bấm mới áp dụng cho cả trang */
const trySize = val => { const b = $(".try", panel); b.style.setProperty("--p", val); $("span", b).textContent = t(SIZES.find(s => s[0] === val)[1]); };
for (const ev of ["pointerover", "focusin"]) panel.addEventListener(ev, x => { const b = x.target.closest("[data-set=size]"); trySize(b ? b.dataset.val : PREF.size); });
panel.addEventListener("pointerleave", () => trySize(PREF.size));
document.addEventListener("click", ev => {
  const g = ev.target.closest(".gear"), s = ev.target.closest("[data-set]");
  if (g) { if (!panel.hidden) return tuck(); g.after(panel); panel.hidden = false; g.setAttribute("aria-expanded", true); trySize(PREF.size); sing("paper"); }
  else if (s) { const { set: k, val } = s.dataset; setPref(k, val); $(`[data-set="${k}"][data-val="${val}"]`, panel).focus({ preventScroll: true }); if (k === "size") trySize(val); }
  else if (ev.target.closest("[data-shut]")) { tuck(true); sing("tick"); }
  else if (!panel.contains(ev.target)) tuck();
});
addEventListener("keydown", ev => { if (ev.key === "Escape" && !panel.hidden) { ev.preventDefault(); ev.stopImmediatePropagation(); tuck(true); } }, true);
look();

/* ---------- phóng to ảnh, chép liên hệ, bấm liên kết ---------- */
const box = $("#box"); let set = [], at = 0;
const show = i => { box.classList.remove("zoom"); at = (i + set.length) % set.length; const d = set[at].dataset; $("img", box).src = d.src; $("img", box).alt = d.cap; $("p", box).textContent = d.cap; };
document.addEventListener("click", ev => {
  const n = ev.target.closest("[data-to]"), b = ev.target.closest("[data-src]"), c = ev.target.closest("[data-copy]");
  const part = ev.target.closest("[data-part]"); if (part) { sing("tick"); toPart(part.dataset.part, true); }
  if (n) visit(n.dataset.to, n.getBoundingClientRect());
  if (b) { sing("paper"); set = b.closest(".wall") ? [...b.closest(".wall").children] : [b]; $("#prev").hidden = $("#next").hidden = set.length < 2; show(set.indexOf(b)); box.showModal(); }
  if (c) { sing("tick"); const v = c.dataset.copy, s = $("small", c) || c, old = s.dataset.old || (s.dataset.old = s.textContent), tell = m => { s.textContent = m; setTimeout(() => s.textContent = old, 1600); }; (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(() => tell(t("copied")), () => tell(s === c ? v : t("select and copy"))); }
  if (ev.target === box) box.close();
});
document.addEventListener("pointerover", ev => { if (ev.pointerType !== "mouse") return; const b = ev.target.closest(".folder,.pic,.sheet,nav button,#sub button,.jump button,#set button"); if (b && !b.contains(ev.relatedTarget)) play(b.matches(".folder,.pic") ? "paper" : b.matches(".sheet") ? "" : "tick"); });
$("#box img").onclick = () => box.classList.toggle("zoom"); $("#prev").onclick = () => show(at - 1); $("#next").onclick = () => show(at + 1); $("#close").onclick = () => box.close();
box.addEventListener("keydown", ev => { if (ev.key === "ArrowLeft") show(at - 1); if (ev.key === "ArrowRight") show(at + 1); });
addEventListener("keydown", ev => { if (ev.key === "Escape" && view === "work" && !page.open && !box.open) visit("home"); });
/* mép giấy xé: vài đường ngẫu nhiên dùng chung cho mọi tờ giấy */
for (let v = 0; v < 4; v++) { const p = [], j = () => rnd(0, 5).toFixed(1) + "px", N = 46; for (let i = 0; i <= N; i++) p.push(`${i / N * 100}% ${j()}`); for (let i = 1; i < N; i++) p.push(`calc(100% - ${(+j().slice(0, -2) * .5).toFixed(1)}px) ${i / N * 100}%`); for (let i = N; i >= 0; i--) p.push(`${i / N * 100}% calc(100% - ${j()})`); for (let i = N - 1; i > 0; i--) p.push(`${(+j().slice(0, -2) * .5).toFixed(1)}px ${i / N * 100}%`); document.documentElement.style.setProperty("--t" + v, `polygon(${p.join(",")})`); }

const route = () => { const n = location.hash.slice(1); if (find(n) || MOVED[n]) { if (n !== shown || !page.open) open(n); } else if (page.open) shut(n === "work" ? "work" : "home"); else if ((n === "work") !== (view === "work")) go(n === "work" ? "work" : "home"); };
const first = location.hash.slice(1); go(first === "work" ? "work" : "home"); if (find(first) || MOVED[first]) open(first);
addEventListener("hashchange", route);
window.__sounds = () => made;
