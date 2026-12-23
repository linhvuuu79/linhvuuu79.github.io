/* Dựng trang chủ, các folder và trang hồ sơ từ content.js */
const C = CONTENT, $ = (s, e = document) => e.querySelector(s);
const e = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const CLIP = `<svg class="clip" viewBox="0 0 40 96" aria-hidden="true"><defs><linearGradient id="cg"><stop stop-color="#77777d"/><stop offset=".35" stop-color="#fff"/><stop offset=".6" stop-color="#9a9aa1"/><stop offset="1" stop-color="#ececf0"/></linearGradient></defs><path d="M30 24v46a11 11 0 0 1-22 0V18a8 8 0 0 1 16 0v48a4 4 0 0 1-8 0V28" fill="none" stroke="url(#cg)" stroke-width="3.6" stroke-linecap="round"/></svg>`;
/* các loại giấy: tờ thường, tờ sổ còng, giấy kẻ ô, thẻ ghi chú, tờ bill */
const sheet = (cls, html, clip) => `<section class="sheet ${cls}">${clip ? CLIP : ""}${html}</section>`;
const pic = ([src, cap]) => `<button class="pic" data-src="${e(src)}" data-cap="${e(cap)}"><img src="${e(src)}" alt="${e(cap)}"><span>${e(cap)}</span></button>`;
const title = (t, sub = "") => `<header class="title"><h1>${e(t)}</h1>${sub}</header>`;
const bills = (a, from) => `<div class="bills" style="--n:${a.length}">${a.map(([n, t], i) => `<div class="bill"><small>${e(from)}<i>no. 0${i + 1}</i></small><b>${e(n)}</b><p>${e(t)}</p><s></s></div>`).join("")}</div>`;
const nums = a => `<div class="nums">${a.map(m => `<p><span>${e(m[0])}</span><b>${e(m[1])}</b><i>${e(m[2])}</i></p>`).join("")}</div>`;
const steps = a => `<div class="part"><h2>Workflow</h2><ol class="steps">${a.map((s, i) => `<li class="sheet card"><small>step ${i + 1}</small><h3>${e(s[0])}</h3><p>${e(s[1])}</p></li>`).join("")}</ol></div>`;
const wall = (a, r, cls = "") => `<div class="wall ${cls}" style="--n:${a.length};--a:${r}">${a.map(pic).join("")}</div>`;
const meta = (w, t) => `<p class="meta"><a href="${e(w.url)}" target="_blank" rel="noopener">${e(w.handle)}</a><span>${e(t)}</span></p>`;
const proof = p => sheet("scan", pic(p), 1);
const kit = (n, a) => `<div><h2>${n}</h2><div>${a.map(([t, i]) => `<div class="stick"><img src="${e(i)}" alt="">${e(t)}</div>`).join("")}</div></div>`;
const list = a => `<div class="list">${a.map(i => `<div><h3>${e(i[0])}</h3><p>${e(i[1])}</p></div>`).join("")}</div>`;
const RINGS = `<i class="rings" aria-hidden="true"><b></b><b></b><b></b></i>`;
const ways = () => `<div class="ways"><button data-copy="${e(C.email)}"><small>copy email</small>${e(C.email)}</button><button data-copy="${e(C.phone)}"><small>copy phone</small>${e(C.phone)}</button><a href="${e(C.threads.url)}" target="_blank" rel="noopener"><small>threads</small>${e(C.threads.handle)}</a><a href="${e(C.tiktok.url)}" target="_blank" rel="noopener"><small>tiktok</small>${e(C.tiktok.handle)}</a></div>`;
/* một trang có nhiều phần: hàng nút nhảy tới từng phần, và tên lớn đầu mỗi phần */
const jump = a => `<p class="jump">${a.map(([id, n]) => `<button data-part="${id}">${e(n)}</button>`).join("")}</p>`;
const chap = (id, d, sub = "") => `<header class="chap" id="part-${id}"><h2>${e(d.title)}</h2>${sub}<p class="lead">${e(d.text)}</p></header>`;
const cards = a => `<ol class="steps" style="--c:${a.length}">${a.map(([n, t]) => `<li class="sheet card"><h3>${e(n)}</h3><p>${e(t)}</p></li>`).join("")}</ol>`;
/* tên cũ của các mục đã gộp: link cũ vẫn mở đúng phần */
const MOVED = { tiktok: "social-media", "top-video": "social-media", threads: "social-media", photography: "creative-hobby", design: "creative-hobby" };
const PAGES = {
  about: () => `<div class="book">${sheet("lined tall", `${RINGS}${pic([C.about.photo, C.signature])}`)}<div>${title(C.about.title)}${sheet("", C.about.text.map(t => `<p class="lead">${e(t)}</p>`).join(""), 1)}</div></div>`,
  education: () => { const d = C.education; return `${title(d.title)}${bills(d.big, "education")}<div class="two"><div class="campus">${pic([d.photo, d.photoCredit])}</div>${sheet("lined", `${RINGS}<h3>${e(d.school.name)}</h3><p>${e(d.school.text)}</p><h3>Languages</h3><p>${d.languages.map(([n, t]) => e(n + ": " + t)).join("<br>")}</p>`)}</div><div class="part"><h2>Certifications</h2>${cards(d.certifications)}</div>`; },
  experience: () => { const d = C.experience; return `${title(d.title, `<p class="meta"><span>${e(d.role)}</span><span>${e(d.time)}</span></p>`)}${bills(d.big, "luce")}${sheet("", list(d.items), 1)}${d.proofs.map(([t, p]) => `<div class="part"><h2>${e(t)}</h2>${proof(p)}</div>`).join("")}`; },
  "social-media": () => { const d = C.social, v = d.top_video, t = d.tiktok, h = d.threads, m = Math.max(...t.days.map(x => x[1])); return `${title(d.title, jump([["top-video", v.name], ["tiktok", t.name], ["threads", h.name]]))}
    <div class="book flip" id="part-top-video"><div><h2>${e(v.title)}</h2><p class="huge">${e(v.number)}</p><p class="lead">${e(v.unit)}</p></div><div class="hero">${CLIP}${pic([v.photo, v.quote.join(" ")])}</div></div>
    ${chap("tiktok", t, meta(C.tiktok, t.time))}${bills(t.big, "tiktok")}
    <div class="two">${sheet("slip", `<h2>${e(t.period)}</h2>${nums(t.metrics)}`)}${sheet("grid", `<h2>Post views per day</h2><div class="chart">${t.days.map(([n, k]) => `<div class="${k === m ? "max" : ""}"><b>${k}K</b><i style="height:${k / m * 78}%"></i>${e(n)}</div>`).join("")}</div><small>Daily values are approximate, read from the TikTok Analytics chart.</small>`)}</div>${wall(t.gallery, "3/4")}
    ${chap("threads", h, meta(C.threads, h.time))}${bills(h.big, "threads")}${wall(h.gallery, "1/1", "one")}`; },
  skills: () => { const d = C.skills; return `${title(d.title)}${bills(d.big, "skills")}${sheet("", list(d.items), 1)}${sheet("kit", kit("Tools", d.tools) + kit("Platforms", d.platforms))}${steps(d.steps)}<div class="two">${d.proofs.map(proof).join("")}</div>`; },
  "creative-hobby": () => { const d = C.hobby, a = d.photography, b = d.design; return `${title(d.title, jump([["photography", a.name], ["design", b.name]]))}${chap("photography", a)}${wall(a.photos, "4/3.4", "one")}${chap("design", b)}${wall(b.photos, "3/4", "one")}`; },
  contact: () => `<div class="book flip"><div>${title(C.contact.title)}<p class="lead">${e(C.contact.text)}</p>${sheet("", ways(), 1)}<p class="sign">${e(C.signature)}</p></div><div class="hero">${CLIP}${pic([C.about.photo, C.signature])}</div></div>`
};
/* khối contact nằm cuối mọi trang */
const endContact = () => sheet("end", `<h2>${e(C.contact.title)}</h2>${ways()}`);

const SOUND = `<button class="sound" aria-pressed="true"><i><b></b><b></b><b></b><b></b></i><span>sound on</span></button>`;
document.querySelectorAll(".top").forEach(t => t.innerHTML = `<button class="brand" data-to="home">${C.heading.map(e).join("<br>")}</button><nav aria-label="Main"><button data-to="home">home</button><button data-to="work">work</button><button data-to="about">about me</button><button data-to="contact">contact</button></nav>${SOUND}`);
$("#sub").innerHTML = C.folders.map(f => `<button data-to="${f.id}">${e(f.name)}</button>`).join("");
$("#who").innerHTML = `<h1>${e(C.signature)}</h1><p>${e(C.city)}</p>`;
$("#role").innerHTML = `<p>${C.roles.map(e).join("<br>")}</p><small>${e(C.available)}</small><div id="say" role="status"></div>`;
$("#hot").innerHTML = Object.entries(C.charms).map(([id, k]) => `<button data-to="${id}" aria-label="${e(k.name)}: ${e(k.note)}">${e(k.mark)}</button>`).join("");
$("#folders").innerHTML = C.folders.map((f, i) => `<button class="folder ${f.skin}" data-to="${f.id}" style="--i:${i};--fs:${158 / Math.max(...C.folders.flatMap(k => k.name.split(" ")).map(k => k.length))}cqw"><img class="back" src="tex/${f.skin}-back.webp" alt=""><i class="insert"></i><i class="blank"></i><span class="snap"><img src="${e(f.photo)}" alt=""></span><img class="old" src="tex/ledger.webp" alt=""><img class="front" src="tex/${f.skin}-front.webp" alt=""><span class="name"><small>(0${i + 1})</small><strong>${f.name.split(" ").map(e).join("<br>")}</strong></span></button>`).join("");
$("#home footer").innerHTML = `<button data-copy="${e(C.email)}">${e(C.email)}</button><button data-copy="${e(C.phone)}">${e(C.phone)}</button>`;
