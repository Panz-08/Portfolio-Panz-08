// Mesin Portfolio
(() => {
  "use strict";

  const D = window.DATA;
  if (!D) {
    document.body.innerHTML = '<p style="padding:2rem;color:#fff">js/data.js tidak ditemukan atau ada kesalahan penulisan (cek tanda kutip & koma).</p>';
    return;
  }
  const T = D.teks || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const url = u => (/^\s*(javascript|data|vbscript):/i.test(u || "") ? "#" : String(u || "#"));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* diabaikan */ } },
  };

  // Deteksi Perangkat
  const mq = q => matchMedia(q).matches;
  const reduced = mq("(prefers-reduced-motion: reduce)");
  const fine = mq("(hover:hover) and (pointer:fine)");
  const touch = !fine;
  const weak = (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
               (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
  const lite = touch || reduced || weak || innerWidth < 700;
  const root = document.documentElement;
  root.classList.toggle("lite", lite);
  root.classList.toggle("touch", touch);

  // Tema Dan Judul
  const th = D.tema || {};
  if (th.utama) root.style.setProperty("--red", th.utama);
  if (th.utamaGelap) root.style.setProperty("--red-deep", th.utamaGelap);
  if (th.hitam) root.style.setProperty("--black", th.hitam);
  if (th.putih) root.style.setProperty("--white", th.putih);
  document.title = D.situs?.judulTab || document.title;
  const md = $('meta[name="description"]');
  if (md && D.situs?.deskripsi) md.content = D.situs.deskripsi;

  // Gaya Huruf
  const hash = str => {
    let h = 9;
    for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 387420489);
    return (h ^ (h >>> 9)) >>> 0;
  };
  const ransom = text => [...String(text)].map((c, i) => {
    if (c === " ") return '<span class="sp"></span>';
    const h = hash(text + i);
    const t = `rotate(${(h % 17) - 8}deg) scale(${(0.86 + ((h >> 3) % 30) / 100).toFixed(2)}) translateY(${((h >> 5) % 9) - 4}px)`;
    const v = (h >> 7) % 10;
    const cls = v === 0 ? " box" : v === 1 ? " boxw" : v === 2 ? " red" : "";
    return `<span class="ch display${cls}" style="--t:${t};transform:${t}">${esc(c)}</span>`;
  }).join("");
  const splitTitle = title => {
    const s = String(title); const i = s.indexOf(" ");
    return i < 0 ? `<em>${esc(s)}</em>` : `<em>${esc(s.slice(0, i))}</em>${esc(s.slice(i))}`;
  };
  const tilt = key => ((hash(String(key)) % 5) - 2) * 0.8 + "deg";

  // Data
  const P = D.profil || {}, PR = D.proyek || {}, KE = D.keahlian || {}, SE = D.sertifikat || {},
        TE = D.tentang || {}, KO = D.kontak || {};
  const hasGh = !!(PR.github && PR.github.username);
  const sections = [
    { id: "proyek",     on: (PR.unggulan || []).length > 0 || hasGh },
    { id: "keahlian",   on: (KE.grup || []).length > 0 },
    { id: "sertifikat", on: (SE.daftar || []).length > 0 },
    { id: "tentang",    on: (TE.paragraf || []).length > 0 || !!TE.foto },
    { id: "kontak",     on: true },
  ].filter(s => s.on);
  const ids = sections.map(s => s.id);

  // Template Halaman
  const head = (id, judul) => `
    <div class="screen-head"><span class="ransom">${ransom(judul)}</span></div>
    <button class="back-hint" type="button" data-back>${esc(touch ? (T.kembali || "Kembali").replace(/^ESC\s*·\s*/i, "‹ ") : T.kembali)}</button>`;

  // Ikon Bahasa
  const ICONS = { javascript: "js", typescript: "ts", html: "html", css: "css", scss: "css", python: "py", php: "php",
                  "c++": "cpp", c: "c", "c#": "cs", java: "java", go: "go", rust: "rust", kotlin: "kotlin", dart: "dart",
                  lua: "lua", shell: "shell", "jupyter notebook": "jupyter", gdscript: "godot", vue: "vue", swift: "swift",
                  ruby: "ruby", arduino: "arduino", web: "web", desain: "design", design: "design" };
  const iconFor = (tag, hint) => {
    const t = String(tag || "").toLowerCase().trim();
    if (/arduino/i.test(hint || "")) return "arduino";
    if (ICONS[t]) return ICONS[t];
    const w = t.split(/[^a-z+#]+/).find(x => ICONS[x]);
    return w ? ICONS[w] : "code";
  };
  const icon = id => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${id}"/></svg>`;

  const card = o => {
    const tag = o.tag ? `<span class="lang">${icon(iconFor(o.tag, o.hint))}<span>${esc(o.tag)}</span></span>` : "";
    const thumb = o.thumb ? `<div class="thumb"><img src="${esc(o.thumb)}" alt="" loading="lazy" decoding="async"></div>` : "";
    return `
      ${thumb}${tag}
      <h3>${o.live ? '<span class="live-dot"></span>' : ""}${splitTitle(o.title)}</h3>
      <p>${esc(o.desc)}</p>
      <div class="meta"><span>${esc(o.metaL || "")}</span><span class="go">${esc(o.cta || "")}</span></div>`;
  };

  const chipsHTML = (cats, grid, semua) => `
      <div class="chips" role="group" data-grid="${grid}">
        <button type="button" class="chip on" data-cat="">${esc(semua || "Semua")}</button>
        ${cats.map(c => `<button type="button" class="chip" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}
      </div>`;

  function buildHome() {
    const items = sections.map(s => `
      <button class="menu-item" type="button" data-target="${s.id}">
        <span class="ransom">${ransom(T.menu?.[s.id] || s.id.toUpperCase())}</span><span class="cursor-mark">◀</span>
      </button>`).join("");
    return `
      <div id="intro-eyebrow">${esc(P.pembuka)}</div>
      <h1 id="big-name">
        <span class="ransom">${ransom(P.nama1 || "")}</span>
        <span class="ransom">${ransom(P.nama2 || "")}</span>
      </h1>
      ${(P.peran || []).length ? `<div id="peran" aria-live="off"><span class="peran-pre">//</span><b id="peran-txt">${esc(P.peran[0])}</b></div>` : ""}
      <p id="tagline">${esc(P.tagline)}</p>
      <nav id="menu" aria-label="Menu">${items}</nav>`;
  }

  function buildProyek() {
    const feat = (PR.unggulan || []).map((f, i) => `
      <a class="card feat" data-cat="${esc(f.tag || "")}" href="${esc(url(f.url))}" target="_blank" rel="noopener"
         style="--tilt:${tilt(f.judul)};--d:${Math.min(i, 8) * 70}ms">${card({
        thumb: f.gambar, tag: f.tag, title: f.judul, desc: f.deskripsi, live: f.live,
        metaL: f.live ? T.sedangLive : T.sorotan, cta: f.tombol,
      })}</a>`).join("");
    const repoBlock = hasGh ? `
      <div class="grid-label"><span class="bar"></span>${esc(PR.github.labelBagian)}</div>
      <div id="repo-status">${esc(T.repoMemuat)}</div>
      <div id="repo-grid" class="grid"></div>` : "";
    const tags = [...new Set((PR.unggulan || []).map(f => f.tag).filter(Boolean))];
    const tagChips = tags.length > 1 ? chipsHTML(tags, "#feat-grid", SE.semua) : "";
    return `${head("proyek", PR.judulHalaman || "PROYEK")}
      ${feat ? `<div class="grid-label"><span class="bar"></span>${esc(PR.labelUnggulan)}</div>${tagChips}<div class="grid" id="feat-grid">${feat}</div>` : ""}
      ${repoBlock}`;
  }

  function buildKeahlian() {
    let n = 0;
    const groups = (KE.grup || []).map(g => `
      <div class="skill-group"><h3>${esc(g.nama)}</h3>
        ${(g.item || []).map(([nama, nilai]) => `
          <div class="skill-row">
            <span class="name">${esc(nama)}</span>
            <div class="skill-bar" style="--p:${Math.max(0, Math.min(100, +nilai || 0))}%;--i:${n++ * 45}ms"><div class="fill"></div><i class="tip"></i></div>
            <span class="lv" data-v="${esc(nilai)}">${esc(nilai)}</span>
          </div>`).join("")}
      </div>`).join("");
    return `${head("keahlian", KE.judulHalaman || "KEAHLIAN")}<div id="skills-body">${groups}</div>`;
  }

  function buildSertifikat() {
    const list = SE.daftar || [];
    const cats = [...new Set(list.map(c => c.kategori).filter(Boolean))];
    const chips = cats.length > 1 ? chipsHTML(cats, "#cert-grid", SE.semua) : "";
    const cards = list.map((c, i) => {
      const img = c.gambar
        ? `<button type="button" class="cert-thumb" data-full="${esc(c.gambar)}" data-cap="${esc(c.judul)} — ${esc(c.penerbit)}" aria-label="${esc(SE.lihat)}: ${esc(c.judul)}">
             <img src="${esc(c.gambar)}" alt="" loading="lazy" decoding="async"></button>`
        : `<div class="cert-thumb ph" aria-hidden="true"><span>★</span></div>`;
      return `
      <article class="card cert" data-cat="${esc(c.kategori || "")}" style="--tilt:${tilt(c.judul)};--d:${Math.min(i, 8) * 70}ms">
        ${img}
        ${c.kategori ? `<span class="lang">${esc(c.kategori)}</span>` : ""}
        <h3>${splitTitle(c.judul)}</h3>
        <p class="by">${esc(c.penerbit)}${c.id ? ` · <small>ID ${esc(c.id)}</small>` : ""}</p>
        <div class="meta"><span>${esc(c.tanggal)}</span>
          ${c.link ? `<a class="go" href="${esc(url(c.link))}" target="_blank" rel="noopener">${esc(SE.verifikasi)}</a>` : ""}
        </div>
      </article>`;
    }).join("");
    return `${head("sertifikat", SE.judulHalaman || "SERTIFIKAT")}${chips}<div id="cert-grid" class="grid">${cards}</div>`;
  }

  function buildTentang() {
    const [first, ...rest] = TE.paragraf || [];
    const cv = TE.cv && TE.cv.file
      ? `<a class="cv-btn" href="${esc(url(TE.cv.file))}" download="${esc(TE.cv.namaUnduh || "")}"><span>${esc(TE.cv.label)}</span></a>` : "";
    const foto = TE.foto
      ? `<figure class="about-photo"><img src="${esc(TE.foto)}" alt="${esc(P.namaLengkap)}" decoding="async"><figcaption>${esc(TE.keteranganFoto)}</figcaption></figure>` : "";
    return `${head("tentang", TE.judulHalaman || "TENTANG")}
      <div class="paper">${foto}
        ${first ? `<p class="quote">${first}</p>` : ""}
        ${rest.map(p => `<p>${p}</p>`).join("")}
      </div>${cv}`;
  }

  function buildKontak() {
    const chips = (KO.tautan || []).map(l => {
      const ext = /^https?:/i.test(l.url);
      return `<a class="contact-chip" href="${esc(url(l.url))}"${ext ? ' target="_blank" rel="noopener"' : ""}><span>${esc(l.label)}</span></a>`;
    }).join("");
    const mail = (KO.tautan || []).find(l => /^mailto:/i.test(l.url));
    const copyBtn = mail ? `<button type="button" class="contact-chip copy" data-copy="${esc(mail.url.replace(/^mailto:/i, ""))}"><span>${esc(T.salin)}</span></button>` : "";
    const f = KO.formulir || {};
    const form = f.aktif ? `
      <form id="contact-form" class="paper" novalidate>
        <div class="form-head">${esc(T.formJudul)}</div>
        <label class="field"><span>${esc(T.formNama)}</span><input type="text" name="name" required maxlength="100" autocomplete="name"></label>
        <label class="field"><span>${esc(T.formEmail)}</span><input type="email" name="email" required maxlength="150" autocomplete="email" inputmode="email"></label>
        <label class="field"><span>${esc(T.formPesan)}</span><textarea name="message" required rows="5" maxlength="3000"></textarea></label>
        <input type="text" name="_honey" tabindex="-1" autocomplete="off" class="honey" aria-hidden="true">
        <div class="form-foot">
          <button type="submit" class="cv-btn form-send"><span>${esc(T.formKirim)}</span></button>
          <div id="form-status" role="status"></div>
        </div>
      </form>` : "";
    return `${head("kontak", KO.judulHalaman || "KONTAK")}
      <div class="paper narrow"><p>${KO.pengantar || ""}</p></div>
      <div class="contact-list">${chips}${copyBtn}</div>${form}`;
  }

  // Rakit Halaman
  $("#hud-kiri").textContent = P.labelAtasKiri || "";
  $("#hud-kanan").textContent = P.labelAtasKanan || "";
  $("#hud-keys").innerHTML = (T.petunjukDesktop || []).map(([k, v]) => `<span><span class="key">${esc(k)}</span>${esc(v)}</span>`).join("");
  $("#hud-touch").textContent = T.petunjukSentuh || "";
  $("#btn-back").textContent = (T.kembali || "Kembali").replace(/^ESC\s*·\s*/i, "‹ ");

  const builders = { proyek: buildProyek, keahlian: buildKeahlian, sertifikat: buildSertifikat, tentang: buildTentang, kontak: buildKontak };
  const stage = $("#stage");
  const screens = {};
  const mk = (id, html, cls) => {
    const s = document.createElement("section");
    s.className = "screen " + cls; s.id = "screen-" + id; s.setAttribute("aria-label", id);
    s.innerHTML = html; stage.appendChild(s); screens[id] = s; return s;
  };
  mk("home", buildHome(), "active");
  sections.forEach((s, i) => {
    const nxt = ids[i + 1] || "home";
    const label = nxt === "home" ? T.kembaliMenu : `${T.berikutnya}: ${T.menu?.[nxt] || nxt.toUpperCase()}`;
    const el = mk(s.id, builders[s.id](), "sub" + (s.id === "tentang" || s.id === "kontak" ? " align-right" : ""));
    el.insertAdjacentHTML("beforeend", `<div class="next-wrap"><button type="button" class="next-btn" data-target="${nxt}"><span>${esc(label)} →</span></button>${touch ? `<small>${esc(T.geser)}</small>` : ""}</div>`);
  });
  const progress = document.createElement("div"); progress.id = "progress"; progress.innerHTML = "<i></i>"; stage.appendChild(progress);

  const io = "IntersectionObserver" in window
    ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }),
        { rootMargin: "0px 0px -6% 0px", threshold: 0.05 })
    : null;
  const reveal = scope => $$(".card:not(.in)", scope).forEach(c => (io ? io.observe(c) : c.classList.add("in")));
  reveal(stage);

  $$("img", stage).forEach(img => {
    img.addEventListener("error", () => {
      const thumb = img.closest(".cert-thumb");
      if (thumb) {                       // sertifikat: ganti dengan placeholder
        thumb.className = "cert-thumb ph"; thumb.removeAttribute("data-full");
        thumb.innerHTML = "<span>★</span>"; thumb.setAttribute("aria-hidden", "true");
      } else (img.closest(".thumb, .about-photo") || img).remove();
    }, { once: true });
  });

  const musicBtn = $("#btn-sound");
  const hasMusic = D.situs?.musik !== false;
  let musicOn = hasMusic && store.get("p5-music") !== "off";
  const vmax = Math.min(1, D.situs?.volumeMusik ?? 0.3);
  const AC = window.AudioContext || window.webkitAudioContext;
  const http = /^https?:$/.test(location.protocol);
  let ctx = null, gain = null, music = null, sfxBuf = null, sfxEl = null, audible = false, fadeT, doneT;

  try { if (AC) ctx = new AC({ latencyHint: "interactive" }); } catch { ctx = null; }
  const paintMusic = () => {
    musicBtn.textContent = "♪ " + (musicOn ? T.musikNyala : T.musikMati);
    musicBtn.setAttribute("aria-pressed", String(musicOn));
    musicBtn.classList.toggle("off", !musicOn);
    musicBtn.classList.toggle("wait", musicOn && !audible);
  };
  if (!hasMusic) musicBtn.hidden = true; else paintMusic();

  // Efek select
  if (ctx && http) {
    fetch("assets/sfx/select.mp3").then(r => r.arrayBuffer())
      .then(buf => new Promise((ok, no) => ctx.decodeAudioData(buf, ok, no)))
      .then(b => { sfxBuf = b; }).catch(() => { sfxBuf = null; });
  }
  const sfxPool = [];
  function play() {
    try {
      if (ctx && sfxBuf) {
        if (ctx.state !== "running") ctx.resume();
        const src = ctx.createBufferSource(), g = ctx.createGain();
        src.buffer = sfxBuf; g.gain.value = 0.5; src.connect(g); g.connect(ctx.destination); src.start();
        return;
      }
      // elemen Audio bergilir
      if (!sfxPool.length) for (let i = 0; i < 3; i++) { const a = new Audio("assets/sfx/select.mp3"); a.volume = 0.45; a.preload = "auto"; sfxPool.push(a); }
      const a = sfxPool.find(x => x.paused || x.ended) || sfxPool[0];
      a.currentTime = 0; const p = a.play(); if (p && p.catch) p.catch(() => {});
    } catch { /* abaikan */ }
  }

  const makeMusic = () => {
    if (music) return music;
    music = new Audio("assets/sfx/background.mp3");
    music.loop = true; music.preload = "auto";
    if (ctx && http) {                                    // volume lewat GainNode: halus & bekerja di iOS
      try { gain = ctx.createGain(); gain.gain.value = 0; ctx.createMediaElementSource(music).connect(gain); gain.connect(ctx.destination); }
      catch { gain = null; }
    }
    if (!gain) music.volume = 0;
    return music;
  };
  const fadeTo = (v, secs, done) => {
    clearInterval(fadeT); clearTimeout(doneT);
    if (gain) {
      const t = ctx.currentTime;
      gain.gain.cancelScheduledValues(t); gain.gain.setValueAtTime(gain.gain.value, t);
      gain.gain.linearRampToValueAtTime(v, t + secs);
      if (done) doneT = setTimeout(done, secs * 1000 + 30);
      return;
    }
    fadeT = setInterval(() => {
      const d = v - music.volume;
      if (Math.abs(d) < 0.02) { music.volume = v; clearInterval(fadeT); done && done(); }
      else music.volume = Math.max(0, Math.min(1, music.volume + Math.sign(d) * (vmax / (secs * 20))));
    }, 50);
  };
  // Mulai Musik Asal Jangan, Miya: "Musik"
  const startMusic = () => {
    if (!hasMusic || !musicOn) return Promise.resolve(true);
    if (ctx && ctx.state !== "running") ctx.resume().catch(() => {});
    let p;
    try { p = makeMusic().play(); } catch { return Promise.resolve(false); }
    return Promise.resolve(p).then(async () => {
      if (ctx && gain && ctx.state !== "running") {
        await Promise.race([ctx.resume().catch(() => {}), new Promise(r => setTimeout(r, 400))]);
        if (ctx.state !== "running") return false;
      }
      if (!audible) { audible = true; paintMusic(); }
      fadeTo(vmax, 1.6); return true;
    }, () => false);
  };
  const stopMusic = () => { audible = false; paintMusic(); if (music) fadeTo(0, 0.5, () => { if (!musicOn) music.pause(); }); };

  musicBtn.addEventListener("click", () => {
    musicOn = !musicOn; store.set("p5-music", musicOn ? "on" : "off");
    if (musicOn) startMusic().then(() => paintMusic()); else stopMusic();
    paintMusic(); toast(musicOn ? T.musikNyala : T.musikMati);
  });

  const GEST = ["pointerdown", "mousedown", "touchend", "keydown", "click"];
  const unlock = e => {
    if (e.type === "keydown" && e.key === "Escape") return;
    if (e.target && e.target.closest && e.target.closest("#btn-sound")) return;   // tombol musik mengurus dirinya sendiri
    if (ctx && ctx.state !== "running") ctx.resume().catch(() => {});
    if (!musicOn) { release(); return; }
    startMusic().then(ok => { if (ok) release(); });
  };
  const release = () => GEST.forEach(ev => removeEventListener(ev, unlock, true));
  GEST.forEach(ev => addEventListener(ev, unlock, { capture: true, passive: true }));
  if (hasMusic && musicOn) {
    startMusic().then(ok => {
      if (ok) release();
      else { toast(T.musikHint || "Ketuk di mana saja untuk menyalakan musik ♪"); }
    });
  }
  document.addEventListener("visibilitychange", () => {
    if (!music) return;
    if (document.hidden) { music.pause(); if (ctx && ctx.state === "running") ctx.suspend(); }
    else if (musicOn && audible) { if (ctx) ctx.resume().catch(() => {}); music.play().catch(() => {}); }
  });
  const buzz = () => { if (touch && navigator.vibrate) try { navigator.vibrate(8); } catch { /* abaikan */ } };
  const toastEl = document.createElement("div"); toastEl.id = "toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl);
  let toastT;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  // Latar per halaman (di muat saat dibutuhin doang)
  const artWrap = $("#art-wrap");
  const artDone = {};
  const portraitMQ = matchMedia("(orientation: portrait)");
  const isPhoneView = () => portraitMQ.matches;
  function setArtSrc(img, name) {
    const hp = D.latarHP && D.latarHP[name];
    const base = D.latar && D.latar[name];
    img.removeAttribute("srcset"); img.removeAttribute("sizes");
    if (isPhoneView() && hp) { img.src = hp; return; }          // HP tegak -> gambar portrait
    if (!base) { if (hp) img.src = hp; return; }
    if (/\.(jpe?g|png|webp|avif|gif)$/i.test(base)) img.src = base;
    else if (lite) img.src = base + "-sm.webp";
    else { img.sizes = "100vw"; img.srcset = `${base}-sm.webp 720w, ${base}.webp 1200w`; img.src = base + ".webp"; }
  }
  function loadArt(name) {
    const base = (D.latar && D.latar[name]) || (D.latarHP && D.latarHP[name]);
    if (!base || artDone[name]) return;
    artDone[name] = true;
    const img = new Image();
    img.className = "menu-art"; img.alt = ""; img.decoding = "async"; img.dataset.for = name;
    img.onload = () => document.body.classList.add("has-art-" + name);
    img.onerror = () => img.remove();
    setArtSrc(img, name);
    artWrap.appendChild(img);
  }
  // ganti otomatis saat HP diputar / jendela berubah bentuk
  const onShape = () => $$(".menu-art").forEach(i => setArtSrc(i, i.dataset.for));
  portraitMQ.addEventListener ? portraitMQ.addEventListener("change", onShape) : portraitMQ.addListener(onShape);
  loadArt("home");
  if (!lite) {
    const later = () => ids.forEach(loadArt);
    "requestIdleCallback" in window ? requestIdleCallback(later, { timeout: 3000 }) : setTimeout(later, 1500);
  }

  // Navigasi
  const wipeEl = $("#wipe");
  const btnBack = $("#btn-back");
  const hudKeys = $("#hud-keys"), hudTouch = $("#hud-touch");
  const menuItems = $$(".menu-item");
  let current = "home", busy = false, pending = null, menuIndex = touch ? -1 : 0;
  const T_SWAP = lite ? 230 : 340, T_DONE = lite ? 480 : 720;
  wipeEl.style.setProperty("--wipe", (T_DONE - 20) + "ms");

  const paintMenu = () => menuItems.forEach((m, j) => m.classList.toggle("sel", j === menuIndex));
  paintMenu();

  function select(i) {
    const n = menuItems.length; if (!n) return;
    const next = (i + n) % n;
    if (next !== menuIndex) play();
    menuIndex = next; paintMenu();
  }

  function onEnter(name) {
    loadArt(name);
    if (name === "keahlian") {
      replayBars();
      countUp();
    }
    updateProgress();
    if (name === "proyek") loadRepos();
    const home = name === "home";
    btnBack.hidden = home || !touch;
    hudTouch.hidden = !home || !touch;
    hudKeys.hidden = touch;
  }

  // Animasi Bar
  function replayBars() {
    const box = $("#skills-body", screens.keahlian); if (!box) return;
    box.classList.remove("play"); void box.offsetWidth; box.classList.add("play");
  }

  function countUp() {
    const lvs = $$(".lv", screens.keahlian);
    if (reduced) return;
    const t0 = performance.now(), dur = 800;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      lvs.forEach(l => { l.textContent = Math.round(+l.dataset.v * e); });
      if (k < 1) requestAnimationFrame(step);
    };
    lvs.forEach(l => { l.textContent = "0"; });
    requestAnimationFrame(step);
  }
  // Indikator Scroll
  function updateProgress() {
    const sc = screens[current], max = sc.scrollHeight - sc.clientHeight, st = sc.scrollTop;
    const p = max > 4 ? Math.min(1, Math.max(0, st / max)) : 0;
    progress.style.setProperty("--p", p.toFixed(4));
    progress.classList.toggle("show", max > 4 && st > 2);
    sc.style.setProperty("--fy", Math.min(56, st * 0.8).toFixed(1) + "px");
  }
  let pq = false;
  Object.values(screens).forEach(sc => sc.addEventListener("scroll", () => {
    if (pq) return; pq = true; requestAnimationFrame(() => { pq = false; updateProgress(); });
  }, { passive: true }));

  function show(name) {
    if (!screens[name] || name === current) return;
    const swap = () => {
      screens[current].classList.remove("active");
      screens[name].classList.add("active");
      screens[name].scrollTop = 0;
      current = name; document.body.dataset.screen = name;
      onEnter(name);
    };
    if (reduced) { swap(); return; }
    busy = true; play(); buzz(); loadArt(name);
    wipeEl.classList.remove("go"); void wipeEl.offsetWidth; wipeEl.classList.add("go");
    setTimeout(swap, T_SWAP);
    setTimeout(() => {
      busy = false; wipeEl.classList.remove("go");
      if (pending && pending !== current) { const p = pending; pending = null; show(p); } else pending = null;
    }, T_DONE);
  }

  // Alamat
  const fromHash = () => { const h = location.hash.replace("#", ""); return h === "home" || ids.includes(h) ? h : "home"; };
  function goTo(name) {
    if (name === current && !busy) return;
    if (location.hash.replace("#", "") === name) { if (busy) pending = name; return; }
    location.hash = name;
  }
  addEventListener("hashchange", () => { const n = fromHash(); if (busy) pending = n; else show(n); });

  // Light Boc Sertifikat
  const lb = $("#lightbox"), lbImg = $("#lb-img"), lbCap = $("#lb-cap"), lbClose = $("#lb-close");
  let lbFrom = null;
  const lbOpen = (src, cap, from) => {
    lbImg.src = src; lbImg.alt = cap; lbCap.textContent = cap; lbFrom = from;
    lb.hidden = false; lbClose.focus();
  };
  const lbHide = () => { if (lb.hidden) return; lb.hidden = true; lbImg.removeAttribute("src"); if (lbFrom) lbFrom.focus(); };
  lbClose.textContent = "✕ " + (T.tutup || "Tutup");
  lb.addEventListener("click", e => { if (e.target !== lbImg) lbHide(); });

  // Events
  menuItems.forEach((item, i) => {
    item.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") select(i); });
    item.addEventListener("click", () => goTo(item.dataset.target));
  });
  $$("[data-back]").forEach(b => b.addEventListener("click", () => goTo("home")));
  btnBack.addEventListener("click", () => goTo("home"));
  $("#big-name").addEventListener("click", () => { if (current !== "home") goTo("home"); else play(); });

  // Filter
  stage.addEventListener("click", e => {
    const chip = e.target.closest(".chip");
    if (chip) {
      const box = chip.closest(".chips"), grid = $(box.dataset.grid);
      $$(".chip", box).forEach(c => c.classList.toggle("on", c === chip));
      if (grid) [...grid.children].forEach(c => { c.hidden = !!chip.dataset.cat && c.dataset.cat !== chip.dataset.cat; });
      play(); buzz(); return;
    }
    const th = e.target.closest(".cert-thumb[data-full]");
    if (th) { play(); lbOpen(th.dataset.full, th.dataset.cap, th); return; }
    const cp = e.target.closest("[data-copy]");
    if (cp) {
      const txt = cp.dataset.copy;
      const done = () => toast(T.tersalin);
      (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(txt) : Promise.reject()).then(done, () => {
        const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); } catch { toast(txt); } ta.remove();
      });
      play(); buzz();
    }
    const nb = e.target.closest(".next-btn");
    if (nb) goTo(nb.dataset.target);
  });

  addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (!lb.hidden) lbHide(); else if (current !== "home") goTo("home");
      return;
    }
    if (current !== "home" || busy || !lb.hidden) return;
    if (e.key === "ArrowDown") { select(menuIndex + 1); e.preventDefault(); }
    else if (e.key === "ArrowUp") { select(menuIndex - 1); e.preventDefault(); }
    else if (e.key === "Enter" && menuIndex >= 0 && !/^(BUTTON|A|INPUT|TEXTAREA)$/.test(e.target.tagName)) {
      goTo(menuItems[menuIndex].dataset.target);
    }
  });

  //Formulir konatak
  const form = $("#contact-form");
  if (form) {
    const status = $("#form-status"), btn = $(".form-send", form);
    const to = KO.formulir.emailTujuan;
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form).entries());
      if (d._honey) return;
      if (!d.name.trim() || !d.email.trim() || !d.message.trim()) { status.textContent = T.formIsiSemua; return; }
      btn.disabled = true; status.textContent = T.formMengirim;
      try {
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name: d.name, email: d.email, message: d.message, _subject: `${T.formSubjek} ${d.name}` }),
        });
        if (!res.ok) throw new Error(res.status);
        status.textContent = T.formBerhasil; form.reset(); play();
      } catch {
        status.textContent = T.formGagal;
        location.href = `mailto:${to}?subject=${encodeURIComponent(`${T.formSubjek} ${d.name}`)}&body=${encodeURIComponent(`${d.message}\n\n(${d.email})`)}`;
      } finally { btn.disabled = false; }
    });
  }

  // Repositori GitHub
  let reposLoaded = false;
  async function loadRepos() {
    if (!hasGh || reposLoaded) return;
    reposLoaded = true;
    const g = PR.github, status = $("#repo-status"), grid = $("#repo-grid");
    const key = "p5-gh-" + g.username;
    let repos = null;
    try { const c = JSON.parse(sessionStorage.getItem(key) || "null"); if (c && Date.now() - c.t < 6e5) repos = c.r; } catch { /* abaikan */ }
    if (!repos) {
      try {
        const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 7000);
        const res = await fetch(`https://api.github.com/users/${encodeURIComponent(g.username)}/repos?per_page=100&sort=updated`, { signal: ctl.signal });
        clearTimeout(to);
        if (!res.ok) throw new Error(res.status);
        repos = (await res.json()).map(r => ({ name: r.name, description: r.description, language: r.language,
          stars: r.stargazers_count, url: r.html_url, fork: r.fork }));
        try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), r: repos })); } catch { /* abaikan */ }
      } catch { status.textContent = T.repoGagal; return; }
    }
    const hide = new Set(g.sembunyikan || []);
    repos = repos.filter(r => !r.fork && !hide.has(r.name)).slice(0, g.maksimal || 12);
    status.textContent = `${repos.length} ${T.repoJumlah}`;
    grid.innerHTML = repos.map((r, i) => `
      <a class="card" href="${esc(url(r.url))}" target="_blank" rel="noopener"
         style="--tilt:${tilt(r.name)};--d:${Math.min(i, 8) * 70}ms">${card({
        tag: r.language || "Repo", hint: r.name,
        title: r.name.replace(/[-_]/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
        desc: r.description || T.repoTanpaDeskripsi, metaL: "★ " + (r.stars || 0), cta: T.lihatGithub })}</a>`).join("");
    reveal(grid);
  }

  // Hiasan Desktop
  const clock = $("#clock");
  const fmt = (() => {
    try { return new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: D.situs?.zonaWaktu }); }
    catch { return new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false }); }
  })();
  const tick = () => { if (!document.hidden) clock.textContent = fmt.format(new Date()).replace(".", ":") + " " + (D.situs?.labelZona || ""); };
  tick(); setInterval(tick, 20000);

  if (!lite) {                                     // paralaks: loop hanya jalan saat mouse bergerak
    const halftone = $("#bg-halftone");
    let tx = 0, ty = 0, cx = 0, cy = 0, run = false;
    const loop = () => {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      artWrap.style.transform = `translate3d(${(cx * 14).toFixed(1)}px,${(cy * 9).toFixed(1)}px,0) scale(1.04)`;
      halftone.style.transform = `translate3d(${(cx * -30).toFixed(1)}px,${(cy * -20).toFixed(1)}px,0)`;
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) requestAnimationFrame(loop); else run = false;
    };
    addEventListener("mousemove", e => {
      tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5;
      if (!run) { run = true; requestAnimationFrame(loop); }
    }, { passive: true });
  }

  if (fine && !reduced) {                          // kursor animasi (hanya mouse Doang Yah)
    const cur = $("#cursor");
    document.body.classList.add("cursor-on");
    let x = -100, y = -100, queued = false, shown = false, isLink = false;
    const paint = () => { queued = false; cur.style.transform = `translate3d(${x}px,${y}px,0)`; };
    addEventListener("mousemove", e => {
      x = e.clientX; y = e.clientY;
      if (!shown) { cur.style.display = "block"; shown = true; }
      const l = !!(e.target.closest && e.target.closest("a,button,.chip,#big-name,.cert-thumb,input,textarea,label"));
      if (l !== isLink) { isLink = l; cur.classList.toggle("link", l); }
      if (!queued) { queued = true; requestAnimationFrame(paint); }
    }, { passive: true });
    document.documentElement.addEventListener("mouseleave", () => { cur.style.display = "none"; shown = false; });
  }

  // Peran berganti-ganti di halaman utama
  const peranEl = $("#peran-txt");
  if (peranEl && P.peran.length > 1 && !reduced) {
    let pi = 0;
    setInterval(() => {
      if (document.hidden || current !== "home") return;
      peranEl.classList.add("out");
      setTimeout(() => { pi = (pi + 1) % P.peran.length; peranEl.textContent = P.peran[pi]; peranEl.classList.remove("out"); }, 220);
    }, 2400);
  }

  // Efek bintang saat diketuk / diklik 
  if (!reduced && D.situs?.efekTap !== false) {
    let alive = 0;
    addEventListener("pointerdown", e => {
      if (alive >= 4 || e.target.closest("input,textarea,#lightbox")) return;
      alive++;
      const b = document.createElement("div");
      b.className = "burst"; b.textContent = "★";
      b.style.left = e.clientX + "px"; b.style.top = e.clientY + "px";
      b.style.setProperty("--r", (Math.random() * 60 - 30).toFixed(0) + "deg");
      document.body.appendChild(b);
      b.addEventListener("animationend", () => { b.remove(); alive--; }, { once: true });
    }, { passive: true });
  }

  // Geser kiri/kanan untuk pindah halaman (HP)
  if (touch) {
    let sx = 0, sy = 0, st = 0, ok = false;
    stage.addEventListener("touchstart", e => {
      const t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now();
      ok = e.touches.length === 1 && !e.target.closest("input,textarea,.chips");
    }, { passive: true });
    stage.addEventListener("touchend", e => {
      if (!ok || current === "home" || busy || !lb.hidden) return;
      const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) < 80 || Math.abs(dy) > 45 || Math.abs(dx) < Math.abs(dy) * 2.2 || Date.now() - st > 600) return;
      const i = ids.indexOf(current);
      goTo(dx < 0 ? (ids[i + 1] || "home") : (ids[i - 1] || "home"));
    }, { passive: true });
  }

  // Kartu miring mengikuti mouse (hanya desktop)
  if (!lite) {
    let hot = null, q = false, ex = 0, ey = 0;
    const apply = () => {
      q = false; if (!hot) return;
      const r = hot.getBoundingClientRect();
      const px = (ex - r.left) / r.width - 0.5, py = (ey - r.top) / r.height - 0.5;
      hot.style.setProperty("--rx", (-py * 7).toFixed(2) + "deg");
      hot.style.setProperty("--ry", (px * 9).toFixed(2) + "deg");
    };
    stage.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      const c = e.target.closest(".card.in");
      if (c !== hot && hot) { hot.style.removeProperty("--rx"); hot.style.removeProperty("--ry"); }
      hot = c; ex = e.clientX; ey = e.clientY;
      if (hot && !q) { q = true; requestAnimationFrame(apply); }
    }, { passive: true });
    stage.addEventListener("pointerleave", () => { if (hot) { hot.style.removeProperty("--rx"); hot.style.removeProperty("--ry"); hot = null; } });
  }

  // Mulai
  const start = fromHash();
  if (start !== "home") {
    screens.home.classList.remove("active"); screens[start].classList.add("active");
    current = start; document.body.dataset.screen = start;
  }
  onEnter(current);
  document.body.classList.add("loaded");
})();
