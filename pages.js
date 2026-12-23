/* Dựng trang chủ, các folder và trang hồ sơ từ content.js */
/* cài đặt của người xem, nhớ lại ở lần vào sau: âm thanh, cỡ chữ, sáng tối, ngôn ngữ */
const PREF = { sound: "on", size: "1", theme: "dark", lang: "en" };
const ALLOW = { sound: ["on", "off"], size: ["0.9", "1", "1.15", "1.3"], theme: ["dark", "light"], lang: ["en", "vi"] };
for (const k in PREF) try { const v = localStorage.getItem(k); if (ALLOW[k].includes(v)) PREF[k] = v; } catch {}
/* t: dịch một câu theo content-vi.js; swap: dịch cả khối nội dung, chừa lại mã, link và đường dẫn ảnh */
const t = s => PREF.lang === "vi" && Object.hasOwn(VIET, s) ? VIET[s] : s, KEEP = ["id", "skin", "url", "handle", "photo", "email"];
const swap = o => typeof o === "string" ? t(o) : Array.isArray(o) ? o.map(swap) : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, KEEP.includes(k) ? v : swap(v)])) : o;
let C = swap(CONTENT);
const touch = matchMedia("(hover:none)").matches, $ = (s, e = document) => e.querySelector(s);
const e = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const CLIP = `<svg class="clip" viewBox="0 0 40 96" aria-hidden="true"><defs><linearGradient id="cg"><stop stop-color="#77777d"/><stop offset=".35" stop-color="#fff"/><stop offset=".6" stop-color="#9a9aa1"/><stop offset="1" stop-color="#ececf0"/></linearGradient></defs><path d="M30 24v46a11 11 0 0 1-22 0V18a8 8 0 0 1 16 0v48a4 4 0 0 1-8 0V28" fill="none" stroke="url(#cg)" stroke-width="3.6" stroke-linecap="round"/></svg>`;
/* các loại giấy: tờ thường, tờ sổ còng, giấy kẻ ô, thẻ ghi chú, tờ bill */
const sheet = (cls, html, clip) => `<section class="sheet ${cls}">${clip ? CLIP : ""}${html}</section>`;
const pic = ([src, cap]) => `<button class="pic" data-src="${e(src)}" data-cap="${e(cap)}"><img src="${e(src)}" alt="${e(cap)}"><span>${e(cap)}</span></button>`;
const title = (t, sub = "") => `<header class="title"><h1>${e(t)}</h1>${sub}</header>`;
const bills = (a, from) => `<div class="bills" style="--n:${a.length}">${a.map(([n, t], i) => `<div class="bill"><small>${e(from)}<i>no. 0${i + 1}</i></small><b>${e(n)}</b><p>${e(t)}</p><s></s></div>`).join("")}</div>`;
const nums = a => `<div class="nums">${a.map(m => `<p><span>${e(m[0])}</span><b>${e(m[1])}</b><i>${e(m[2])}</i></p>`).join("")}</div>`;
const steps = a => `<div class="part"><h2>${t("Workflow")}</h2><ol class="steps">${a.map((s, i) => `<li class="sheet card"><small>${t("step")} ${i + 1}</small><h3>${e(s[0])}</h3><p>${e(s[1])}</p></li>`).join("")}</ol></div>`;
const wall = (a, r, cls = "") => `<div class="wall ${cls}" style="--n:${a.length};--a:${r}">${a.map(pic).join("")}</div>`;
const meta = (w, t) => `<p class="meta"><a href="${e(w.url)}" target="_blank" rel="noopener">${e(w.handle)}</a><span>${e(t)}</span></p>`;
const proof = p => sheet("scan", pic(p), 1);
const kit = (n, a) => `<div><h2>${n}</h2><div>${a.map(([t, i]) => `<div class="stick"><img src="${e(i)}" alt="">${e(t)}</div>`).join("")}</div></div>`;
const list = a => `<div class="list">${a.map(i => `<div><h3>${e(i[0])}</h3><p>${e(i[1])}</p></div>`).join("")}</div>`;
const RINGS = `<i class="rings" aria-hidden="true"><b></b><b></b><b></b></i>`;
const LINKEDIN = `<svg class="in" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2zm1.6 9v11.4h3.5V9zM5.3 3.5a2 2 0 1 0 0 4.1 2 2 0 0 0 0-4.1zM9.3 9v11.4h3.5v-5.6c0-1.5.3-2.9 2.1-2.9s1.9 1.7 1.9 3v5.5h3.6v-6.2c0-3.1-.7-5.4-4.3-5.4-1.7 0-2.9.9-3.3 1.8V9z"/></svg>`;
const ways = () => `<div class="ways"><button data-copy="${e(C.email)}"><small>${t("copy email")}</small>${e(C.email)}</button><a href="${e(C.linkedin.url)}" target="_blank" rel="noopener"><small>linkedin</small>${LINKEDIN}${e(C.linkedin.handle)}</a><a href="${e(C.threads.url)}" target="_blank" rel="noopener"><small>threads</small>${e(C.threads.handle)}</a><a href="${e(C.tiktok.url)}" target="_blank" rel="noopener"><small>tiktok</small>${e(C.tiktok.handle)}</a></div>`;
/* một trang có nhiều phần: hàng nút nhảy tới từng phần, và tên lớn đầu mỗi phần */
const jump = a => `<p class="jump">${a.map(([id, n]) => `<button data-part="${id}">${e(n)}</button>`).join("")}</p>`;
const chap = (id, d, sub = "") => `<header class="chap" id="part-${id}"><h2>${e(d.title)}</h2>${sub}<p class="lead">${e(d.text)}</p></header>`;
const cards = a => `<ol class="steps" style="--c:${a.length}">${a.map(([n, t]) => `<li class="sheet card"><h3>${e(n)}</h3><p>${e(t)}</p></li>`).join("")}</ol>`;
/* tên cũ của các mục đã gộp: link cũ vẫn mở đúng phần */
const MOVED = { tiktok: "social-media", "top-video": "social-media", threads: "social-media", photography: "creative-hobby", design: "creative-hobby" };
const PAGES = {
  about: () => `<div class="book">${sheet("lined tall", `${RINGS}${pic([C.about.photo, C.signature])}`)}<div>${title(C.about.title)}${sheet("", C.about.text.map(t => `<p class="lead">${e(t)}</p>`).join(""), 1)}</div></div>`,
  education: () => { const d = C.education; return `${title(d.title)}${bills(d.big, t("education"))}<div class="two"><div class="campus">${pic([d.photo, d.photoCredit])}</div>${sheet("lined", `${RINGS}<h3>${e(d.school.name)}</h3><p>${e(d.school.text)}</p><h3>${t("Languages")}</h3><p>${d.languages.map(([n, t]) => e(n + ": " + t)).join("<br>")}</p>`)}</div><div class="part"><h2>${t("Certifications")}</h2>${cards(d.certifications)}</div>`; },
  experience: () => { const d = C.experience; return `${title(d.title, `<p class="meta"><span>${e(d.role)}</span><span>${e(d.time)}</span></p>`)}${bills(d.big, "luce")}${sheet("", list(d.items), 1)}${d.proofs.map(([t, p]) => `<div class="part"><h2>${e(t)}</h2>${proof(p)}</div>`).join("")}`; },
  "social-media": () => { const d = C.social, v = d.top_video, k = d.tiktok, h = d.threads, m = Math.max(...k.days.map(x => x[1])); return `${title(d.title, jump([["top-video", v.name], ["tiktok", k.name], ["threads", h.name]]))}
    <div class="book flip" id="part-top-video"><div><h2>${e(v.title)}</h2><p class="huge">${e(v.number)}</p><p class="lead">${e(v.unit)}</p></div><div class="hero">${CLIP}${pic([v.photo, v.quote.join(" ")])}</div></div>
    ${chap("tiktok", k, meta(C.tiktok, k.time))}${bills(k.big, "tiktok")}
    <div class="two">${sheet("slip", `<h2>${e(k.period)}</h2>${nums(k.metrics)}`)}${sheet("grid", `<h2>${t("Post views per day")}</h2><div class="chart">${k.days.map(([n, y]) => `<div class="${y === m ? "max" : ""}"><b>${y}K</b><i style="height:${y / m * 78}%"></i>${e(n)}</div>`).join("")}</div><small>${t("Daily values are approximate, read from the TikTok Analytics chart.")}</small>`)}</div>${wall(k.gallery, "3/4")}
    ${chap("threads", h, meta(C.threads, h.time))}${bills(h.big, "threads")}${wall(h.gallery, "1/1", "one")}`; },
  skills: () => { const d = C.skills; return `${title(d.title)}${bills(d.big, t("skills"))}${sheet("", list(d.items), 1)}${sheet("kit", kit(t("Tools"), d.tools) + kit(t("Platforms"), d.platforms))}${steps(d.steps)}<div class="two">${d.proofs.map(proof).join("")}</div>`; },
  "creative-hobby": () => { const d = C.hobby, a = d.photography, b = d.design; return `${title(d.title, jump([["photography", a.name], ["design", b.name]]))}${chap("photography", a)}${wall(a.photos, "4/3.4", "one")}${chap("design", b)}${wall(b.photos, "3/4", "one")}`; },
  contact: () => `<div class="book flip"><div>${title(C.contact.title)}<p class="lead">${e(C.contact.text)}</p>${sheet("", ways(), 1)}<p class="sign">${e(C.signature)}</p></div><div class="hero">${CLIP}${pic([C.about.photo, C.signature])}</div></div>`
};
/* khối contact nằm cuối mọi trang */
const endContact = () => sheet("end", `<h2>${e(C.contact.title)}</h2>${ways()}`);

/* tên folder xếp thành nhiều nhất hai dòng, tên ngắn thì một dòng */
const lines = n => { const w = n.split(" "), k = Math.ceil(w.length / 2); return w.length < 2 || n.length < 9 ? [n] : [w.slice(0, k).join(" "), w.slice(k).join(" ")]; };
/* bảng cài đặt: mỗi hàng là một nhóm lựa chọn, cỡ chữ có ô xem trước */
const SIZES = [["0.9", "small"], ["1", "normal"], ["1.15", "large"], ["1.3", "extra large"]];
const opts = (key, a) => `<div class="opts ${key}" role="group" aria-label="${t({ sound: "sound", size: "text size", theme: "theme", lang: "language" }[key])}">${a.map(([v, html, name]) => `<button data-set="${key}" data-val="${v}" aria-pressed="${PREF[key] === v}"${name ? ` aria-label="${name}" title="${name}"` : ""}>${html}</button>`).join("")}</div>`;
const settings = () => `<header><h2>${t("settings")}</h2><button data-shut>${t("close")}</button></header>
  <p>${t("sound")}</p>${opts("sound", [["on", t("on")], ["off", t("off")]])}
  <p>${t("text size")}</p>${opts("size", SIZES.map(([v, n], i) => [v, `<b style="font-size:${15 + i * 4}px">Aa</b>`, t(n)]))}
  <div class="try" style="--p:${PREF.size}"><small>${t("preview")}: <span>${t(SIZES.find(s => s[0] === PREF.size)[1])}</span></small><div><h3>${e(C.about.title)}</h3><p>${t("This is how the text on every page will look.")}</p></div></div>
  <p>${t("theme")}</p>${opts("theme", [["dark", `<i></i>${t("dark")}`], ["light", `<i></i>${t("light")}`]])}
  <p>${t("language")}</p>${opts("lang", [["en", "English"], ["vi", "Tiếng Việt"]])}`;
const SLIDERS = `<svg viewBox="0 0 20 16" aria-hidden="true"><path d="M0 3h20M0 8h20M0 13h20"/><path d="M6 0v6M14 5v6M9 10v6"/></svg>`;

/* dựng lại mọi chữ ngoài trang hồ sơ; gọi lại mỗi khi đổi ngôn ngữ */
const panel = document.createElement("section"); panel.id = "set"; panel.hidden = true;
const draw = () => {
  C = swap(CONTENT); const spot = panel.parentNode; panel.remove(); document.documentElement.lang = PREF.lang;
  document.querySelectorAll(".top").forEach(b => b.innerHTML = `<button class="brand" data-to="home">${C.heading.map(e).join("<br>")}</button><nav aria-label="Main"><button data-to="home">${t("home")}</button><button data-to="work">${t("work")}</button><button data-to="about">${t("about me")}</button><button data-to="contact">${t("contact")}</button></nav><button class="gear" aria-expanded="false">${SLIDERS}<span>${t("settings")}</span></button>`);
  panel.setAttribute("aria-label", t("settings")); panel.innerHTML = settings(); if (spot) { spot.append(panel); $(".gear", spot).setAttribute("aria-expanded", !panel.hidden); }
  $("#sub").innerHTML = C.folders.map(f => `<button data-to="${f.id}">${e(f.name)}</button>`).join("");
  $("#who").innerHTML = `<h1>${e(C.signature)}</h1><p>${e(C.city)}</p>`;
  $("#role").innerHTML = `<p>${C.roles.map(e).join("<br>")}</p><small>${e(C.available)}</small><div id="say" role="status"></div>`;
  $("#hint").textContent = C.hint[touch ? 1 : 0];
  /* ba nút ẩn trên móc khoá chỉ tạo một lần vì scene.js gắn sự kiện vào chúng */
  const hot = $("#hot"); if (!hot.children.length) hot.innerHTML = Object.entries(C.charms).map(([id, k]) => `<button data-to="${id}">${e(k.mark)}</button>`).join("");
  for (const b of hot.children) { const k = C.charms[b.dataset.to]; b.setAttribute("aria-label", `${k.name}: ${k.note}`); }
  const wide = Math.max(10, ...C.folders.flatMap(f => lines(f.name)).map(s => s.length));
  $("#folders").innerHTML = C.folders.map((f, i) => `<button class="folder ${f.skin}" data-to="${f.id}" style="--i:${i};--fs:${158 / wide}cqw"><img class="back" src="tex/${f.skin}-back.webp" alt=""><i class="insert"></i><i class="blank"></i><span class="snap"><img src="${e(f.photo)}" alt=""></span><img class="old" src="tex/ledger.webp" alt=""><img class="front" src="tex/${f.skin}-front.webp" alt=""><span class="name"><small>(0${i + 1})</small><strong>${lines(f.name).map(e).join("<br>")}</strong></span></button>`).join("");
  $("#home footer").innerHTML = `<button data-copy="${e(C.email)}">${e(C.email)}</button><a href="${e(C.linkedin.url)}" target="_blank" rel="noopener" aria-label="LinkedIn: ${e(C.linkedin.handle)}">${LINKEDIN}${e(C.linkedin.handle)}</a>`;
  $("#prev").textContent = t("previous"); $("#next").textContent = t("next"); $("#close").textContent = t("close");
};
draw();
