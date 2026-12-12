/* 9 años: la historia se arma desde js/story.js y se anima aquí. */
(() => {
  "use strict";

  const S = window.STORY;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add(reduce ? "reduced" : "motion");

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const rand = (a, b) => a + Math.random() * (b - a);

  // Color de fondo de cada hoyo: la luz del día va cambiando de mañana a atardecer.
  const BG = ["#d8e9f2", "#dcebf1", "#e1eee9", "#e7f0e0", "#eff0d9", "#f6efd2", "#f7e8cf", "#f6dfcb", "#efd8d6"];
  const BG_DUSK = "#26335a";

  const FLAG = `<svg class="flag" viewBox="0 0 24 38" aria-hidden="true">
      <ellipse class="base" cx="6" cy="36" rx="6" ry="2"/>
      <line class="pole" x1="6" y1="3" x2="6" y2="35" stroke-width="2" stroke-linecap="round"/>
      <path class="pennant" d="M7 3.500 L23 9.500 L7 16Z"/>
    </svg>`;

  /* ---------- Utilidades de texto ---------- */
  function splitWords(node) {
    const text = node.textContent.trim();
    node.textContent = "";
    const sr = el("span", "sr");
    sr.textContent = text;
    const vis = el("span");
    vis.setAttribute("aria-hidden", "true");
    text.split(/\s+/).forEach((word, i, all) => {
      const outer = el("span", "w");
      const inner = el("span", "wi");
      inner.textContent = word;
      outer.append(inner);
      vis.append(outer);
      if (i < all.length - 1) vis.append(document.createTextNode(" "));
    });
    node.append(sr, vis);
    return $$(".wi", vis);
  }

  /* ---------- Construcción de la página ---------- */
  const holesEl = $("#holes");

  function buildHoleHead(label, year) {
    const head = el("div", "hole-head");
    head.innerHTML = `<p class="hole-label">${FLAG}<span class="hole-label-text">${label}</span></p>
      <h2 class="hole-year" aria-label="${year}">${[...String(year)]
        .map((d) => `<span class="dg" aria-hidden="true"><span class="dgi">${d}</span></span>`)
        .join("")}</h2>`;
    return head;
  }

  function buildPhone(m) {
    const wrap = el("div", "phone-wrap");
    wrap.innerHTML = `
      <div class="phone" role="img" aria-label="Mensaje de texto recibido el ${esc(m.date)}: ${esc(m.text)}">
        <div class="phone-top" aria-hidden="true">
          <span class="phone-back">‹</span>
          <div class="phone-contact">
            <span class="avatar"><span class="av-a">?</span><span class="av-b">M</span></span>
            <span class="who"><span class="who-a">Número desconocido</span><span class="who-b">Mari</span></span>
          </div>
        </div>
        <div class="phone-body" aria-hidden="true">
          <p class="phone-date">${esc(m.date)}</p>
          <div class="bubble typing"><i></i><i></i><i></i></div>
          <div class="bubble msg">${esc(m.text)}</div>
        </div>
        <div class="phone-input" aria-hidden="true">iMessage</div>
      </div>`;
    return wrap;
  }

  function buildStack(h) {
    const wrap = el("div", "stack-wrap");
    const stack = el("div", "stack");
    const multi = h.photos.length > 1;
    stack.setAttribute("role", multi ? "button" : "group");
    stack.setAttribute("aria-label", multi ? `Fotos de ${h.year}. Toca para ver la siguiente.` : `Foto de ${h.year}`);
    if (multi) { stack.tabIndex = 0; stack.classList.add("multi"); }
    h.photos.forEach((p) => {
      const ar = clamp(p.w / p.h, 0.62, 1.25);
      const fig = el("figure", "polaroid");
      fig.dataset.ar = ar;
      fig.innerHTML = `<img src="${p.src}" alt="${esc(p.alt)}" width="${p.w}" height="${p.h}" style="aspect-ratio:${ar}" loading="lazy" decoding="async" draggable="false">`;
      stack.append(fig);
    });
    wrap.append(stack);
    const hint = el("p", "stack-hint" + (multi ? "" : " single"));
    hint.setAttribute("aria-hidden", "true");
    hint.innerHTML = `<span>toca para ver la siguiente</span><span class="count">1/${h.photos.length}</span>`;
    wrap.append(hint);
    return wrap;
  }

  S.holes.forEach((h, i) => {
    const sec = el("section", "hole");
    sec.dataset.n = i + 1;
    sec.dataset.year = h.year;
    sec.append(buildHoleHead(`hoyo ${i + 1}`, h.year));
    sec.append(h.isMessage ? buildPhone(S.message) : buildStack(h));
    const cap = el("p", "caption");
    cap.textContent = h.caption;
    sec.append(cap);
    holesEl.append(sec);
  });

  // Hoyo en uno
  const finale = $("#finale");
  const F = S.finale;
  finale.append(buildHoleHead("hoyo en uno", F.year));
  const green = el("div", "green");
  green.setAttribute("aria-hidden", "true");
  green.innerHTML = `<div class="turf"></div><div class="cup"></div>
    <svg class="pin" viewBox="0 0 34 82"><line class="pole" x1="9" y1="3" x2="9" y2="80" stroke-width="2.4" stroke-linecap="round"/><path class="pennant" d="M10.500 4 L32 12 L10.500 21Z"/></svg>
    <svg class="fball" viewBox="0 0 100 100"><use href="#ball"/></svg>
    <div class="confetti"></div>`;
  finale.append(green);
  const photoWrap = el("div", "finale-photo-wrap");
  photoWrap.innerHTML = `<figure class="polaroid finale-photo"><img src="${F.photo.src}" alt="${esc(F.photo.alt)}" width="${F.photo.w}" height="${F.photo.h}" style="aspect-ratio:${clamp(F.photo.w / F.photo.h, 0.62, 1.25)}" loading="lazy" decoding="async"></figure>`;
  finale.append(photoWrap);
  const lead = el("p", "finale-lead");
  lead.textContent = F.lead;
  const msg = el("p", "finale-message");
  msg.textContent = F.message;
  finale.append(lead, msg);

  const song = el("div", "song");
  song.innerHTML = `<p class="song-title">${esc(S.song.title)}</p>
    <p class="song-artist">${esc(S.song.artist)}</p>
    <button class="song-btn" type="button" hidden>Escuchar desde el 0:${String(S.song.startAt).padStart(2, "0")}</button>
    <div class="song-embed" id="spotify-embed"></div>`;
  finale.append(song);
  const sign = el("p", "signoff");
  sign.textContent = F.signoff;
  finale.append(sign);

  /* ---------- Marcador (HUD) y riel ---------- */
  const hudDots = $(".hud-dots");
  for (let i = 0; i < 9; i++) hudDots.append(el("i"));
  const hudHole = $(".hud-hole");
  const hudYear = $(".hud-year");
  const dots = $$("i", hudDots);

  function setHud(n, year) {
    hudHole.textContent = n === 10 ? "hoyo en uno" : `hoyo ${n}`;
    hudYear.textContent = year;
    dots.forEach((d, i) => {
      d.classList.toggle("done", i < Math.min(n, 9) - 1 || n === 10);
      d.classList.toggle("now", i === n - 1);
    });
  }
  setHud(1, 2017);

  const rail = $(".rail");
  const railLine = $(".rail-line");
  const railFill = $(".rail-fill");
  const railBall = $(".rail-ball");

  /* ---------- Pilas de fotos ---------- */
  const POSE = [
    { x: 0, y: 0, s: 1 },
    { x: -9, y: 11, s: 0.965 },
    { x: 11, y: 20, s: 0.93 },
  ];
  const BASE_ROT = [-1.2, 2.6, -3.2, 3.6, -2.4, 2.9];

  function initStack(wrap, index) {
    const stack = $(".stack", wrap);
    const cards = $$(".polaroid", stack);
    const count = $(".count", wrap);
    const n = cards.length;
    const multi = n > 1;
    let order = cards.slice(); // order[0] es la foto de arriba
    let cur = 0;
    let busy = false;

    const pose = (card, depth) => {
      const p = POSE[Math.min(depth, 2)];
      const base = BASE_ROT[(cards.indexOf(card) + index) % BASE_ROT.length];
      return {
        x: p.x, y: p.y, scale: p.s,
        rotation: depth === 0 ? base * 0.45 : base,
        opacity: depth > 2 ? 0 : 1,
        zIndex: 20 - depth,
      };
    };

    function size() {
      const w = stack.clientWidth;
      const h = Math.max(...cards.map((c) => (w - 20) / parseFloat(c.dataset.ar) + 44));
      stack.style.height = `${Math.ceil(h + 26)}px`;
    }
    size();
    window.addEventListener("resize", size);

    // las fotos de atrás se ven como impresiones en blanco hasta que les toca
    const mark = () => order.forEach((c, d) => c.classList.toggle("behind", d > 0));

    gsap.set(cards, { xPercent: -50, yPercent: -50 });
    order.forEach((c, d) => gsap.set(c, pose(c, d)));
    mark();

    const flyTo = (dir) => {
      if (busy || !multi) return;
      busy = true;
      const first = order.shift();
      order.push(first);
      cur = (cur + 1) % n;
      count.textContent = `${cur + 1}/${n}`;
      mark();
      const dur = reduce ? 0 : 1;
      const tl = gsap.timeline({ onComplete: () => { busy = false; } });
      // las demás avanzan una posición
      order.slice(0, -1).forEach((c, d) => tl.to(c, { ...pose(c, d), duration: 0.55 * dur, ease: "power3.out" }, 0.05 * dur));
      // la de arriba sale volando y se va al fondo
      const w = stack.clientWidth;
      tl.to(first, { x: dir * w * 1.05, rotation: dir * 16, opacity: 0, duration: 0.36 * dur, ease: "power2.in" }, 0);
      tl.add(() => gsap.set(first, { zIndex: 1, x: 0, y: 0, scale: 0.9 }), 0.36 * dur);
      tl.to(first, { ...pose(first, n - 1), duration: 0.5 * dur, ease: "power3.out" }, 0.37 * dur);
    };

    if (multi) {
      // tocar o deslizar
      let sx = 0, sy = 0, dx = 0, drag = false, moved = false;
      stack.addEventListener("pointerdown", (e) => {
        if (busy) return;
        drag = true; moved = false; sx = e.clientX; sy = e.clientY; dx = 0;
        stack.setPointerCapture?.(e.pointerId);
      });
      stack.addEventListener("pointermove", (e) => {
        if (!drag) return;
        dx = e.clientX - sx;
        if (Math.abs(dx) > 6) moved = true;
        if (moved) {
          const f = order[0];
          gsap.set(f, { x: dx, rotation: pose(f, 0).rotation + dx * 0.05 });
        }
      });
      const end = (e) => {
        if (!drag) return;
        drag = false;
        if (!moved) { flyTo(1); return; }
        if (Math.abs(dx) > 55) flyTo(dx > 0 ? 1 : -1);
        else gsap.to(order[0], { ...pose(order[0], 0), duration: 0.4, ease: "power3.out" });
      };
      stack.addEventListener("pointerup", end);
      stack.addEventListener("pointercancel", end);
      stack.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") { e.preventDefault(); flyTo(1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); flyTo(-1); }
      });
    }

    return {
      hide() { gsap.set(cards, { opacity: 0, y: -150 }); },
      deal() {
        const tl = gsap.timeline();
        // las de atrás caen primero, la de arriba al final
        order.slice().reverse().forEach((c, k) => {
          const depth = n - 1 - k;
          tl.fromTo(c, { y: -160, opacity: 0, rotation: rand(-14, 14), scale: 1.04 },
            { ...pose(c, depth), duration: 0.95, ease: "power3.out" }, k * 0.14);
        });
        return tl;
      },
    };
  }

  /* ---------- Hoyo 1: el mensaje ---------- */
  function initPhone(sec) {
    const phone = $(".phone", sec);
    const date = $(".phone-date", sec);
    const typing = $(".bubble.typing", sec);
    const msg = $(".bubble.msg", sec);
    const whoA = $(".who-a", sec), whoB = $(".who-b", sec);
    const avA = $(".av-a", sec), avB = $(".av-b", sec);
    return {
      hide() {
        gsap.set(phone, { y: 70, opacity: 0 });
        gsap.set([date, typing, msg], { opacity: 0 });
        gsap.set(msg, { display: "none" });
      },
      play() {
        const tl = gsap.timeline();
        tl.to(phone, { y: 0, opacity: 1, duration: 1, ease: "power3.out" })
          .to(date, { opacity: 1, duration: 0.6 }, 0.55)
          .fromTo(typing, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2)" }, 1.4)
          // llega el mensaje
          .add(() => gsap.set(typing, { display: "none" }), 3.1)
          .add(() => gsap.set(msg, { display: "block" }), 3.1)
          .fromTo(msg, { opacity: 0, scale: 0.55 }, { opacity: 1, scale: 1, duration: 0.55, ease: "back.out(1.9)" }, 3.1)
          // el teléfono vibra
          .to(phone, { x: 4, duration: 0.05, repeat: 5, yoyo: true, ease: "none" }, 3.1)
          .to(phone, { x: 0, duration: 0.08 })
          // el desconocido se convierte en Mari
          .to(whoA, { opacity: 0, duration: 0.5 }, 4.1)
          .to(whoB, { opacity: 1, duration: 0.5 }, 4.1)
          .to(avA, { opacity: 0, duration: 0.5 }, 4.1)
          .to(avB, { opacity: 1, duration: 0.5 }, 4.1);
        return tl;
      },
      showAll() {
        gsap.set(typing, { display: "none" });
        gsap.set(msg, { display: "block", opacity: 1 });
        gsap.set([whoA, avA], { opacity: 0 });
        gsap.set([whoB, avB], { opacity: 1 });
      },
    };
  }

  /* ---------- Confeti ---------- */
  function confetti(container) {
    if (reduce) return;
    const colors = ["#f2da8f", "#ffffff", "#e8837c", "#8fa88e", "#bcd9ea"];
    for (let i = 0; i < 46; i++) {
      const p = el("i", Math.random() < 0.35 ? "star" : "");
      const s = rand(5, 10);
      p.style.cssText = `width:${s}px;height:${s}px;background:${colors[i % colors.length]}`;
      container.append(p);
      const ang = rand(-Math.PI * 0.95, -Math.PI * 0.05);
      const dist = rand(70, 210);
      const tx = Math.cos(ang) * dist * 1.1;
      const ty = Math.sin(ang) * dist;
      const tl = gsap.timeline({ onComplete: () => p.remove() });
      tl.fromTo(p, { x: 0, y: 0, opacity: 1, rotation: 0, scale: 0.6 },
        { x: tx, y: ty, rotation: rand(-200, 200), scale: 1, duration: rand(0.7, 1.1), ease: "power2.out" })
        .to(p, { y: ty + rand(110, 230), x: tx + rand(-30, 30), rotation: `+=${rand(-160, 160)}`, opacity: 0, duration: rand(1.1, 1.7), ease: "power1.in" });
    }
  }

  /* ---------- Música (Spotify) ---------- */
  function initSong() {
    const embed = $("#spotify-embed");
    const btn = $(".song-btn");
    const uri = `spotify:track:${S.song.id}`;
    let controller = null;
    let fellBack = false;

    const fallback = () => {
      if (controller || fellBack) return;
      fellBack = true;
      embed.innerHTML = `<iframe title="${esc(S.song.title)} en Spotify" src="https://open.spotify.com/embed/track/${S.song.id}?utm_source=generator" width="100%" height="152" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
    };

    window.onSpotifyIframeApiReady = (IFrameAPI) => {
      if (fellBack) return;
      IFrameAPI.createController(embed, { uri, width: "100%", height: 152 }, (c) => {
        controller = c;
        btn.hidden = false;
      });
    };
    btn.addEventListener("click", () => {
      if (!controller) return;
      controller.loadUri(uri, false, S.song.startAt);
      controller.play();
    });

    const load = () => {
      const s = document.createElement("script");
      s.src = "https://open.spotify.com/embed/iframe-api/v1";
      s.async = true;
      s.onerror = fallback;
      document.body.append(s);
      setTimeout(fallback, 6000);
    };
    // se carga cuando se acerca al final, para no gastar datos antes
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { io.disconnect(); load(); }
      }, { rootMargin: "900px 0px" });
      io.observe(song);
    } else load();
  }

  /* ---------- Animaciones ---------- */
  gsap.registerPlugin(ScrollTrigger);

  let lenis = null;
  if (!reduce && typeof Lenis !== "undefined") {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  const body = document.body;
  const sections = $$(".hole");

  // Portada: la pelota cae sobre el 9 y lo aplasta
  function introCover() {
    const nine = $(".nine"), anos = $(".anos"), ball = $(".cover-ball");
    const date = $(".cover-date"), sub = $(".cover-sub"), hint = $(".cover-hint");
    const b = ball.getBoundingClientRect().width;
    const land = nine.offsetTop + nine.offsetHeight * 0.06 - b;
    const squash = nine.offsetHeight * 0.14;

    if (reduce) {
      gsap.set(ball, { y: land });
      return;
    }
    gsap.set(nine, { opacity: 0, y: 24 });
    gsap.set([date, sub, anos, hint], { opacity: 0, y: 14 });
    gsap.set(ball, { y: -(nine.offsetTop + b + 260), rotation: -140 });

    const tl = gsap.timeline({ delay: 0.3 });
    tl.to(nine, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" })
      .to(date, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, 0.15)
      .to(ball, { y: land, rotation: 360, duration: 1.1, ease: "power2.in" }, 0.55)
      .addLabel("hit")
      // impacto: el 9 se aplasta y vuelve con resorte
      .to(nine, { scaleY: 0.84, scaleX: 1.1, duration: 0.08, ease: "power2.out" }, "hit")
      .to(ball, { y: land + squash, duration: 0.08, ease: "power2.out" }, "hit")
      .to(nine, { scaleY: 1, scaleX: 1, duration: 0.95, ease: "elastic.out(1, 0.32)" }, "hit+=0.08")
      .to(ball, { y: land - 96, rotation: "+=70", duration: 0.36, ease: "power2.out" }, "hit+=0.08")
      .to(ball, { y: land, rotation: "+=70", duration: 0.34, ease: "power2.in" })
      .to(nine, { scaleY: 0.95, scaleX: 1.03, duration: 0.06 }, ">-0.02")
      .to(nine, { scaleY: 1, scaleX: 1, duration: 0.5, ease: "elastic.out(1, 0.4)" })
      .to(ball, { y: land - 28, duration: 0.16, ease: "power2.out" }, "<")
      .to(ball, { y: land, duration: 0.16, ease: "power2.in" })
      .to(anos, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, "hit+=0.35")
      .to(sub, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "hit+=0.75")
      .to(hint, { opacity: 1, y: 0, duration: 0.8 }, "hit+=1.3");
  }

  function animateHoleHead(sec) {
    const digits = $$(".dgi", sec), flag = $(".flag", sec), label = $(".hole-label-text", sec);
    if (reduce) return;
    gsap.set(digits, { yPercent: 118, "--st": 75 });
    gsap.set(flag, { scaleY: 0, transformOrigin: "25% 100%" });
    gsap.set(label, { opacity: 0, x: -10 });
    ScrollTrigger.create({
      trigger: sec, start: "top 74%", once: true,
      onEnter: () => {
        const tl = gsap.timeline();
        tl.to(flag, { scaleY: 1, duration: 1.1, ease: "elastic.out(1, 0.45)" }, 0)
          .to(label, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, 0.1)
          .to(digits, { yPercent: 0, "--st": 100, duration: 1, ease: "power4.out", stagger: 0.07 }, 0.1);
      },
    });
  }

  function animateCaption(node, trigger, startsAt = "top 90%", stagger = 0.045, dur = 0.85) {
    const words = splitWords(node);
    if (reduce) return;
    gsap.set(words, { yPercent: 115, opacity: 0 });
    ScrollTrigger.create({
      trigger, start: startsAt, once: true,
      onEnter: () => gsap.to(words, { yPercent: 0, opacity: 1, duration: dur, ease: "power3.out", stagger }),
    });
    return words;
  }

  sections.forEach((sec, i) => {
    animateHoleHead(sec);
    const cap = $(".caption", sec);
    animateCaption(cap, cap);

    const wrap = $(".stack-wrap", sec);
    if (wrap) {
      const st = initStack(wrap, i);
      if (!reduce) {
        st.hide();
        ScrollTrigger.create({ trigger: wrap, start: "top 82%", once: true, onEnter: () => st.deal() });
      }
    }
    if ($(".phone", sec)) {
      const ph = initPhone(sec);
      if (reduce) ph.showAll();
      else {
        ph.hide();
        ScrollTrigger.create({ trigger: $(".phone-wrap", sec), start: "top 78%", once: true, onEnter: () => ph.play() });
      }
    }

    // HUD y color de fondo según el hoyo
    ScrollTrigger.create({
      trigger: sec, start: "top 55%", end: "bottom 55%",
      onToggle: (self) => {
        if (!self.isActive) return;
        setHud(i + 1, sec.dataset.year);
        gsap.to(body, { backgroundColor: BG[i], duration: reduce ? 0 : 1.2, ease: "sine.inOut", overwrite: true });
        body.classList.remove("night");
      },
    });
  });

  // Hoyo en uno
  (function animateFinale() {
    animateHoleHead(finale);
    const ball = $(".fball", green), cup = $(".cup", green), pin = $(".pin", green), conf = $(".confetti", green);
    const photo = $(".finale-photo", finale);
    const leadWords = splitWords(lead);
    const msgWords = splitWords(msg);
    const songBox = $(".song", finale), signoff = $(".signoff", finale);

    const place = () => {
      const gw = green.clientWidth;
      const cupX = cup.offsetLeft + cup.offsetWidth / 2;   // centro del hoyo, en px
      const bw = ball.clientWidth;
      return { start: -bw - 20, end: cupX - bw / 2, gw, bw };
    };
    const resetBall = () => { const p = place(); gsap.set(ball, { x: p.start, y: 0, rotation: 0, scale: 1, opacity: 1 }); };
    resetBall();
    conf.style.top = `${cup.offsetTop + cup.offsetHeight / 2}px`;
    conf.style.left = `${cup.offsetLeft + cup.offsetWidth / 2}px`;
    conf.style.width = "0";

    // el cielo se hace noche al llegar al hoyo en uno
    ScrollTrigger.create({
      trigger: finale, start: "top 55%", end: "bottom bottom",
      onToggle: (self) => {
        if (!self.isActive) return;
        setHud(10, F.year);
        body.classList.add("night");
        gsap.to(body, { backgroundColor: BG_DUSK, duration: reduce ? 0 : 1.6, ease: "sine.inOut", overwrite: true });
      },
    });

    if (reduce) {
      const p = place();
      gsap.set(ball, { x: p.end, y: 6, scale: 0.5, opacity: 0 });
      return;
    }

    gsap.set(pin, { scaleY: 0 });
    gsap.set(photo, { opacity: 0, y: 40, rotation: -8, scale: 0.92 });
    gsap.set(leadWords, { yPercent: 115, opacity: 0 });
    gsap.set(msgWords, { yPercent: 115, opacity: 0 });
    gsap.set([songBox, signoff], { opacity: 0, y: 24 });

    ScrollTrigger.create({
      trigger: green, start: "top 72%", once: true,
      onEnter: () => {
        const p = place();
        const dist = p.end - p.start;
        const tl = gsap.timeline();
        tl.to(ball, { x: p.end, rotation: (dist / (Math.PI * p.bw)) * 360, duration: 2.1, ease: "power2.out" })
          // cae al hoyo
          .to(ball, { y: 9, scale: 0.55, duration: 0.2, ease: "power2.in" })
          .to(ball, { opacity: 0, duration: 0.12 }, "<0.12")
          .to(cup, { scaleX: 1.12, duration: 0.08, yoyo: true, repeat: 1 }, "<")
          .to(pin, { scaleY: 1, duration: 1.1, ease: "elastic.out(1, 0.4)" }, ">")
          .add(() => confetti(conf), "<0.2")
          .to(photo, { opacity: 1, y: 0, rotation: -2, scale: 1, duration: 1.1, ease: "power3.out" }, ">0.35")
          .to(leadWords, { yPercent: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.05 }, ">-0.25")
          .to(msgWords, { yPercent: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.11 }, ">0.2")
          .to([songBox, signoff], { opacity: 1, y: 0, duration: 0.9, ease: "power2.out", stagger: 0.2 }, ">0.2");
      },
    });
  })();

  initSong();

  /* ---------- Riel: la pelota avanza mientras bajas ---------- */
  const ticks = [];
  function layoutRail() {
    ticks.forEach((t) => t.remove());
    ticks.length = 0;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    sections.concat([finale]).forEach((sec) => {
      const y = sec.getBoundingClientRect().top + window.scrollY + sec.offsetHeight * 0.18;
      const t = el("i", "rail-tick");
      t.style.top = `${clamp(y / max, 0, 1) * 100}%`;
      railLine.append(t);
      ticks.push(t);
    });
  }

  const setBallY = gsap.quickSetter(railBall, "y", "px");
  const setBallRot = gsap.quickSetter(railBall, "rotation", "deg");
  const setFill = gsap.quickSetter(railFill, "scaleY");
  function updateRail() {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = clamp(window.scrollY / max, 0, 1);
    setBallY(p * railLine.clientHeight);
    setBallRot(window.scrollY * 0.5);
    setFill(p);
    const pastCover = window.scrollY > window.innerHeight * 0.55;
    body.classList.toggle("show-hud", pastCover);
    body.classList.toggle("on-cover", !pastCover);
  }
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: updateRail, onRefresh: updateRail });
  window.addEventListener("scroll", updateRail, { passive: true });

  introCover();

  const refresh = () => { layoutRail(); updateRail(); ScrollTrigger.refresh(); };
  window.addEventListener("load", refresh);
  window.addEventListener("resize", () => { layoutRail(); updateRail(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
  layoutRail();
  updateRail();
})();
