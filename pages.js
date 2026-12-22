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
const gallery = (d, r) => `${title(d.title)}${sheet("lined", `${RINGS}<p class="lead">${e(d.text)}</p>`)}${wall(d.photos, r, "one")}`;
const PAGES = {
  about: () => `<div class="book">${sheet("lined tall", `${RINGS}${pic([C.about.photo, C.signature])}`)}<div>${title(C.about.title)}${sheet("", C.about.text.map(t => `<p class="lead">${e(t)}</p>`).join(""), 1)}</div></div>`,
  education: () => { const d = C.education; return `${title(d.title)}${bills(d.big, "education")}<div class="two"><div class="campus">${pic([d.photo, d.photoCredit])}</div>${sheet("lined", RINGS + d.items.map(i => `<h3>${e(i.name)}</h3><p>${i.lines.map(e).join("<br>")}</p>`).join(""))}</div>`; },
  experience: () => { const d = C.experience; return `${title(d.title, `<p class="meta"><span>${e(d.role)}</span><span>${e(d.time)}</span></p>`)}${bills(d.big, "luce")}${sheet("", list(d.items), 1)}${d.proofs.map(([t, p]) => `<div class="part"><h2>${e(t)}</h2>${proof(p)}</div>`).join("")}`; },
  tiktok: () => { const d = C.tiktok_page, m = Math.max(...d.days.map(x => x[1])); return `${title(d.title, meta(C.tiktok, d.time))}${bills(d.big, "tiktok")}
    <div class="two">${sheet("slip", `<h2>${e(d.period)}</h2>${nums(d.metrics)}`)}${sheet("grid", `<h2>Post views per day</h2><div class="chart">${d.days.map(([n, v]) => `<div class="${v === m ? "max" : ""}"><b>${v}K</b><i style="height:${v / m * 78}%"></i>${e(n)}</div>`).join("")}</div><small>Daily values are approximate, read from the TikTok Analytics chart.</small>`)}</div>
    ${sheet("lined", `${RINGS}<p class="lead">${e(d.text)}</p>`)}<div class="part"><h2>Some viral videos</h2>${wall(d.gallery, "3/4")}</div>${steps(d.steps)}${proof(d.proof)}`; },
  "top-video": () => { const d = C.top_video, m = d.compare[0][1]; return `<div class="book flip"><div>${title(d.title)}<p class="huge">${e(d.number)}</p><p class="lead">${e(d.unit)}</p><p class="meta"><a href="${e(C.tiktok.url)}" target="_blank" rel="noopener">Watch on TikTok ${e(C.tiktok.handle)}</a></p></div><div class="hero">${CLIP}${pic([d.photo, d.quote.join(" ")])}</div></div>
    ${sheet("grid", `<h2>Next to my other videos</h2><div class="cmp">${d.compare.map(([n, v]) => `<div><span>${e(n)}</span><p><i style="width:${v / m * 80}%"></i><b>${v}K</b></p></div>`).join("")}</div>`)}`; },
  threads: () => { const d = C.threads_page; return `${title(d.title, meta(C.threads, d.time))}${bills(d.big, "threads")}<div class="two">${sheet("lined", `${RINGS}<p class="lead">${e(d.text)}</p>`)}${sheet("slip", `<h2>${e(d.period)}</h2>${nums(d.metrics)}`)}</div><div class="part"><h2>Some viral posts</h2>${wall(d.gallery, "1/1", "one")}</div>${steps(d.steps)}${proof(d.proof)}`; },
  skills: () => { const d = C.skills; return `${title(d.title)}${sheet("", list(d.items), 1)}${sheet("kit", kit("Tools", d.tools) + kit("Platforms", d.platforms))}`; },
  photography: () => gallery(C.photography, "4/3.4"), design: () => gallery(C.design, "3/4"),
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
$("#folders").innerHTML = C.folders.map((f, i) => `<button class="folder ${f.skin}" data-to="${f.id}" style="--i:${i};--fs:${Math.min(17.5, 158 / f.name.length)}cqw"><img class="back" src="tex/${f.skin}-back.webp" alt=""><i class="insert"></i><i class="blank"></i><span class="snap"><img src="${e(f.photo)}" alt=""></span><img class="old" src="tex/ledger.webp" alt=""><img class="front" src="tex/${f.skin}-front.webp" alt=""><span class="name"><small>(0${i + 1})</small><strong>${e(f.name)}</strong></span></button>`).join("");
$("#home footer").innerHTML = `<button data-copy="${e(C.email)}">${e(C.email)}</button><button data-copy="${e(C.phone)}">${e(C.phone)}</button><a href="${e(C.threads.url)}" target="_blank" rel="noopener">threads ${e(C.threads.handle)}<i>↗</i></a><a href="${e(C.tiktok.url)}" target="_blank" rel="noopener">tiktok ${e(C.tiktok.handle)}<i>↗</i></a>`;
