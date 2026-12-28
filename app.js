"use strict";
// Framework yok. Veri: data/ai.js ve data/smai.js -> window.COURSES
const C = window.COURSES || {}, $ = s => document.querySelector(s), main = $("#main");
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const KEY = "ai-smai-v1";
let S = {rate:{}, note:{}, star:{}, part:"AI1"};
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY))); } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const TABS = [["konular","Konular"],["sinavlar","Sınavlar ve ödevler"],["sorular","Tüm sorular"],["kaynaklar","Kaynaklar"]];
// AI dersinde AI 1 / AI 2 dönem seçimi
const inPart = x => !c.parts.length || !S.part || x.part === S.part;
const parts = () => c.parts.length ? `<div class="row" role="group" aria-label="Dönem">${[...c.parts, ""].map(p => `<button type="button" data-part="${p}" aria-pressed="${(S.part || "") === p}">${p ? p.replace("AI", "AI ") : "İkisi"}</button>`).join("")}</div>` : "";
const partOf = p => exam(p.exam);
let cid = "ai", c, view = "konular", arg = "", queue = [], filters = {}, clock = null;

const dot = p => `<span class="dot ${S.rate[p.id] || ""}" title="${{ok:"Çözdüm",mid:"Zorlandım",bad:"Çözemedim"}[S.rate[p.id]] || "Bakılmadı"}"></span>`;
const link = (v, a) => `#/${cid}/${v}${a ? "/" + encodeURIComponent(a) : ""}`;
const topic = id => c.topics.find(t => t.id === id), exam = id => c.exams.find(e => e.id === id);
const ename = e => e ? (e.part ? e.part.replace("AI", "AI ") + ", " : "") + e.title : "";
const progress = ps => { const n = ps.filter(p => S.rate[p.id]).length;
  return `<span class="mute">${n} / ${ps.length} soru çalışıldı</span><div class="bar"><i style="width:${ps.length ? 100*n/ps.length : 0}%"></i></div>`; };
const plist = (ps, by) => ps.length ? `<ol class="list">${ps.map(p => `<li><a href="${link("soru",p.id)}">${dot(p)}<span class="t">${esc(p.num)} ${esc(p.title)}${S.star[p.id] ? " ★" : ""}</span><span class="r">${esc(by === "exam" ? topic(p.topic)?.title : ename(exam(p.exam)))}${p.pts ? " · " + p.pts + " p" : ""}</span></a></li>`).join("")}</ol>` : `<p class="mute">Bu seçime uyan soru yok.</p>`;
const imgs = (a, alt) => a.map(s => `<img src="${esc(s)}" alt="${esc(alt)}">`).join("");

const V = {
  konular() {
    main.innerHTML = `<h1>${esc(c.title)}</h1>${parts()}${progress(c.problems.filter(p => inPart(partOf(p))))}<ol class="list">${c.topics.filter(inPart).map(t => {
      const ps = c.problems.filter(p => p.topic === t.id);
      return `<li><a href="${link("konu",t.id)}"><span class="t">${esc(t.title)}</span><span class="r">${ps.filter(p => S.rate[p.id]).length} / ${ps.length} soru</span></a></li>`; }).join("")}</ol>`;
  },
  konu() {
    const t = topic(arg); if (!t) return V.yok();
    const ps = queue = c.problems.filter(p => p.topic === t.id);
    main.innerHTML = `<h1>${esc(t.title)}</h1>${t.html ? `<div class="notes">${t.html}</div>` : ""}
      ${["Notlar","Slaytlar"].map(k => { const x = t.toc.filter(l => l.kind === k); return x.length ? `<details><summary>${k}: ilgili bölümler (PDF)</summary><ul class="list">${x.map(l => `<li><a target="_blank" href="${esc(l.href)}"><span class="t">${l.top ? `<b>${esc(l.num)} ${esc(l.title)}</b>` : `${esc(l.num)} ${esc(l.title)}`}</span><span class="r">s. ${l.href.split("=").pop()}</span></a></li>`).join("")}</ul></details>` : ""; }).join("")}
      ${[["exam","Çıkmış sınav soruları"],["hw","Ödev soruları"]].map(([k,h]) => { const x = ps.filter(p => exam(p.exam).kind === k); return x.length ? `<h2>${h}</h2>${progress(x)}${plist(x)}` : ""; }).join("")}`;
  },
  sinavlar() {
    main.innerHTML = `<h1>Çıkmış sınavlar ve ödevler</h1>${parts()}` + [["exam","Sınavlar"],["hw","Ödevler"]].map(([k, h]) => `<h2>${h}</h2><ol class="list">${c.exams.filter(e => e.kind === k && inPart(e)).map(e => {
      const ps = c.problems.filter(p => p.exam === e.id), none = ps.every(p => !p.a.length);
      return `<li><a href="${link("sinav",e.id)}"><span class="t">${esc(ename(e))}${none ? ' <span class="mute">(çözümü yayımlanmamış)</span>' : ""}</span><span class="r">${ps.filter(p => S.rate[p.id]).length} / ${ps.length} soru</span></a></li>`; }).join("")}</ol>`).join("");
  },
  sinav() {
    const e = exam(arg); if (!e) return V.yok();
    const ps = queue = c.problems.filter(p => p.exam === e.id);
    main.innerHTML = `<h1>${esc(ename(e))}</h1><div class="row">
      ${e.pdf ? `<a class="btn" target="_blank" href="${esc(e.pdf)}">Soru PDF'i</a>` : ""}
      ${e.sol ? `<a class="btn" target="_blank" href="${esc(e.sol)}">Çözümlü PDF (cevaplar görünür)</a>` : ""}
      <label>Süre <input id="min" type="number" min="1" max="300" value="${e.minutes || 90}" style="width:5.5em"> dk</label>
      <button id="go" type="button">Süreyi başlat</button></div>${progress(ps)}${plist(ps,"exam")}`;
    $("#go").onclick = () => { clock = Date.now() + 6e4 * Math.max(1, +$("#min").value || 90); if (ps[0]) location.hash = link("soru", ps[0].id); };
  },
  sorular() {
    const f = filters[cid] ||= {q:"", t:"", r:"", k:"exam"};
    main.innerHTML = `<h1>Tüm sorular</h1>${parts()}<div class="row"><input id="q" type="search" placeholder="Soru ara" aria-label="Soru ara" value="${esc(f.q)}">
      <select id="t" aria-label="Konu"><option value="">Tüm konular</option>${c.topics.filter(inPart).map(t => `<option value="${esc(t.id)}">${esc(t.title)}</option>`).join("")}</select>
      <select id="k" aria-label="Kaynak"><option value="exam">Sınav soruları</option><option value="hw">Ödev soruları</option><option value="">Sınav ve ödev</option></select>
      <select id="r" aria-label="Durum"><option value="">Hepsi</option><option value="new">Bakılmadı</option><option value="bad">Çözemedim</option><option value="mid">Zorlandım</option><option value="ok">Çözdüm</option><option value="star">Yıldızlı</option></select>
      <button id="rnd" class="primary" type="button">Karışık çalış</button></div><div id="out"></div>`;
    $("#t").value = f.t; $("#r").value = f.r; $("#k").value = f.k; if ($("#t").selectedIndex < 0) $("#t").value = "";
    const draw = () => {
      f.q = $("#q").value; f.t = $("#t").value; f.r = $("#r").value; f.k = $("#k").value;
      const w = f.q.toLowerCase().split(/\s+/).filter(Boolean);
      queue = c.problems.filter(p => inPart(partOf(p)) && (!f.k || exam(p.exam).kind === f.k) && (!f.t || p.topic === f.t) &&
        (!f.r || (f.r === "new" ? !S.rate[p.id] : f.r === "star" ? S.star[p.id] : S.rate[p.id] === f.r)) &&
        w.every(x => (p.title + " " + (p.text || "")).toLowerCase().includes(x)));
      $("#out").innerHTML = `<p class="mute">${queue.length} soru</p>` + plist(queue);
    };
    main.querySelectorAll("input,select").forEach(x => x.oninput = draw); draw();
    $("#rnd").onclick = () => { const q = queue.slice();
      for (let i = q.length; i > 1;) { const j = Math.random() * i-- | 0; [q[i], q[j]] = [q[j], q[i]]; }
      queue = q; if (q[0]) location.hash = link("soru", q[0].id); };
  },
  soru() {
    const p = c.problems.find(x => x.id === arg); if (!p) return V.yok();
    if (!queue.includes(p)) queue = c.problems.filter(x => x.exam === p.exam);
    const i = queue.indexOf(p), prev = queue[i-1], next = queue[i+1], t = topic(p.topic), e = exam(p.exam);
    main.innerHTML = `<div class="row mute"><a href="${link("sinav",e.id)}">${esc(ename(e))}</a>${t ? `<a href="${link("konu",t.id)}">${esc(t.title)}</a>` : ""}<span>${i+1} / ${queue.length}</span><span class="timer" id="timer"></span></div>
      <h1>${esc(p.num)} ${esc(p.title)}${p.pts ? ` <span class="mute">(${p.pts} puan)</span>` : ""}</h1>
      <div class="sheet">${imgs(p.q,"Soru: " + p.title)}</div>
      <label for="note">Cevabım</label><textarea id="note" placeholder="Çözümünü buraya yazabilirsin; tarayıcıda saklanır.">${esc(S.note[p.id])}</textarea>
      <div class="row">${p.a.length ? `<button id="show" class="primary" type="button" aria-expanded="false">Cevabı göster</button>` : `<span class="mute">Hoca bu soru için çözüm yayımlamamış.</span>`}
        <button id="star" type="button" aria-pressed="${!!S.star[p.id]}">${S.star[p.id] ? "★ Yıldızlı" : "☆ Yıldızla"}</button></div>
      <div id="ans"></div>
      <div class="row rate" role="group" aria-label="Nasıl geçti?">${[["ok","Çözdüm"],["mid","Zorlandım"],["bad","Çözemedim"]].map(([k,l]) => `<button type="button" class="${k}-t" data-r="${k}" aria-pressed="${S.rate[p.id] === k}">${l}</button>`).join("")}</div>
      <div class="row">${prev ? `<a class="btn" id="prev" href="${link("soru",prev.id)}">← Önceki</a>` : ""}${next ? `<a class="btn" id="next" href="${link("soru",next.id)}">Sonraki →</a>` : ""}<span class="mute">Kısayollar: C cevap, ← → gezinme</span></div>`;
    $("#note").oninput = ev => { S.note[p.id] = ev.target.value; save(); };
    // Cevap yalnızca istenince sayfaya eklenir.
    if ($("#show")) $("#show").onclick = ev => { const open = ev.target.getAttribute("aria-expanded") !== "true";
      ev.target.setAttribute("aria-expanded", open); ev.target.textContent = open ? "Cevabı gizle" : "Cevabı göster";
      $("#ans").innerHTML = open ? `<div class="sheet answer">${imgs(p.a,"Çözüm: " + p.title)}</div>` : ""; };
    $("#star").onclick = ev => { S.star[p.id] ? delete S.star[p.id] : S.star[p.id] = 1; save();
      ev.target.textContent = S.star[p.id] ? "★ Yıldızlı" : "☆ Yıldızla"; ev.target.setAttribute("aria-pressed", !!S.star[p.id]); };
    main.querySelectorAll("[data-r]").forEach(b => b.onclick = () => { const k = b.dataset.r;
      S.rate[p.id] === k ? delete S.rate[p.id] : S.rate[p.id] = k; save();
      main.querySelectorAll("[data-r]").forEach(x => x.setAttribute("aria-pressed", S.rate[p.id] === x.dataset.r)); });
    tick();
  },
  kaynaklar() {
    const g = {}; (c.resources || []).forEach(r => (g[r.group] ||= []).push(r));
    main.innerHTML = `<h1>Kaynaklar</h1>` + Object.entries(g).map(([k, rs]) => `<h2>${esc(k)}</h2><ul class="list">${rs.map(r => `<li><a target="_blank" href="${esc(r.file)}"><span class="t">${esc(r.title)}</span><span class="r">${esc(r.info)}</span></a></li>`).join("")}</ul>`).join("");
  },
  yok() { main.innerHTML = `<h1>Bulunamadı</h1><p><a href="${link("konular")}">Konulara dön</a></p>`; }
};
function tick() { const el = $("#timer"); if (!el || !clock) return; const s = Math.max(0, Math.round((clock - Date.now()) / 1000));
  el.textContent = s ? `Kalan ${s/60|0}:${String(s%60).padStart(2,"0")}` : "Süre doldu"; }
setInterval(tick, 1000);
function route() {
  const [, a, b, d] = location.hash.split("/");
  cid = C[a] ? a : "ai"; c = C[cid]; view = V[b] ? b : "konular"; arg = d ? decodeURIComponent(d) : "";
  $("#courses").innerHTML = Object.entries(C).map(([k, x]) => `<a href="#/${k}/konular"${k === cid ? ' aria-current="true"' : ""}>${esc(x.short)}</a>`).join("");
  const act = {konu:"konular", sinav:"sinavlar", soru:"sorular"}[view] || view;
  $("#nav").innerHTML = TABS.map(([k, l]) => `<a href="${link(k)}"${k === act ? ' aria-current="page"' : ""}>${l}</a>`).join("");
  V[view](); scrollTo(0, 0);
  main.querySelectorAll("[data-part]").forEach(b => b.onclick = () => { S.part = b.dataset.part; save(); route(); });
}
addEventListener("hashchange", route);
addEventListener("keydown", e => { if (view !== "soru" || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (e.key === "c") $("#show")?.click(); if (e.key === "ArrowLeft") $("#prev")?.click(); if (e.key === "ArrowRight") $("#next")?.click(); });
const theme = t => document.documentElement.dataset.theme = t;
theme(S.theme || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light"));
$("#theme").onclick = () => { S.theme = theme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"); save(); };
route();
