/* Curated by Asher · portfolio motion */
(() => {
  const WA = "237681867170", MAIL = "tyasher37@gmail.com";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof window.gsap !== "undefined";

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const P = window.PROJECTS || [], B = window.BUILDS || [];
  let lenis = null;

  /* ── deck captions, built from data.js ── */
  $(".deck__info").innerHTML = P.map((p, i) => `
    <div class="info" data-i="${i}">
      <span class="info__tag ${p.tag[0]}">${esc(p.tag[1])}</span>
      <h2>${esc(p.name)}</h2>
      <p>${esc(p.short)}</p>
      <div class="info__chips">${p.chips.map((c) => `<span>${esc(c)}</span>`).join("")}</div>
      <div class="info__ctas">
        <button type="button" class="btn btn--glow btn--sm" data-case="${i}" data-cursor="Read">Open case file</button>
        ${p.links.map((l) => `<a class="btn btn--glass btn--sm" href="${esc(l.href)}" target="_blank" rel="noreferrer" data-cursor="Visit">${esc(l.label)}</a>`).join("")}
        <a class="btn btn--glass btn--sm" data-like="${esc(p.name)}" href="#contact" data-cursor="Talk">I want one like this</a>
      </div>
    </div>`).join("");

  /* ── case files ── */
  const cs = $(".case"), cp = $(".case__panel");
  let ci = 0, lastFocus = null;
  const fillCase = (i) => {
    ci = (i + P.length) % P.length; const p = P[ci];
    $(".case__k", cs).textContent = `${String(ci + 1).padStart(2, "0")} / ${String(P.length).padStart(2, "0")} · ${p.kind}`;
    $(".case__t", cs).textContent = p.name;
    const tg = $(".case__tag", cs); tg.textContent = p.tag[1]; tg.className = `case__tag info__tag ${p.tag[0]}`;
    $(".case__d", cs).textContent = p.desc;
    $(".case__hard p", cs).textContent = p.hard;
    $(".case__stack", cs).innerHTML = p.stack.map((s) => `<span>${esc(s)}</span>`).join("");
    $(".case__ctas", cs).innerHTML = p.links.map((l) => `<a class="btn btn--glow btn--sm" href="${esc(l.href)}" target="_blank" rel="noreferrer" data-cursor="Visit">${esc(l.label)}</a>`).join("")
      + `<a class="btn btn--glass btn--sm" href="#contact" data-like="${esc(p.name)}" data-close data-cursor="Talk">I want one like this</a>`;
    cp.scrollTop = 0;
  };
  const openCase = (i) => {
    lastFocus = document.activeElement; fillCase(i); cs.hidden = false;
    document.documentElement.classList.add("case-open"); if (lenis) lenis.stop();
    if (window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(".case__veil", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 });
      gsap.fromTo(cp, { opacity: 0, y: 40, scale: 0.96, rotationX: 8 }, { opacity: 1, y: 0, scale: 1, rotationX: 0, duration: 0.7, ease: "expo.out" });
    }
    $(".case__x", cs).focus();
  };
  const closeCase = () => {
    if (cs.hidden) return;
    if (lenis) lenis.start();
    const done = () => { cs.hidden = true; document.documentElement.classList.remove("case-open"); if (lastFocus) lastFocus.focus({ preventScroll: true }); };
    if (window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches) { gsap.to(".case__veil", { autoAlpha: 0, duration: 0.3 }); gsap.to(cp, { opacity: 0, y: 24, scale: 0.97, duration: 0.3, ease: "expo.in", onComplete: done }); }
    else done();
  };
  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-case]"); if (o) { e.preventDefault(); openCase(Number(o.dataset.case)); return; }
    if (e.target.closest("[data-close]")) closeCase();
  });
  $("[data-prev]", cs).addEventListener("click", () => fillCase(ci - 1));
  $("[data-next]", cs).addEventListener("click", () => fillCase(ci + 1));
  cs.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") fillCase(ci + 1); if (e.key === "ArrowLeft") fillCase(ci - 1);
    if (e.key === "Tab") { const f = $$("button, a[href]", cp); const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });

  /* ── brief builder ── */
  const cardsEl = $(".cards--4"), kit = $(".kit"), brief = new Map(); // "Build: item" -> true
  let bi = 0;
  cardsEl.innerHTML = B.map((b, i) => `<button type="button" class="card card--build" role="tab" aria-selected="${i === 0}" data-b="${i}" data-tilt data-reveal data-cursor="Pick">
    <span class="card__ico">${b.ico}</span><h3>${esc(b.name)}</h3><p>${esc(b.like)}</p><span class="card__n">0 added</span></button>`).join("");
  const renderKit = () => {
    const b = B[bi];
    $$(".card--build", cardsEl).forEach((c, i) => { c.setAttribute("aria-selected", String(i === bi)); const n = b && [...brief.keys()].filter((k) => k.startsWith(B[i].name + ": ")).length; $(".card__n", c).textContent = `${n} added`; });
    $(".kit__like", kit).textContent = b.like; $(".kit__name", kit).textContent = b.name;
    $(".kit__items", kit).innerHTML = b.items.map(([t, d]) => { const k = `${b.name}: ${t}`;
      return `<button type="button" class="piece" aria-pressed="${brief.has(k)}" data-k="${esc(k)}" data-cursor="${brief.has(k) ? "Remove" : "Add"}"><i aria-hidden="true"></i><b>${esc(t)}</b><small>${esc(d)}</small></button>`; }).join("");
    const n = [...brief.keys()].filter((k) => k.startsWith(b.name + ": ")).length;
    $(".kit__count", kit).textContent = `${n} piece${n === 1 ? "" : "s"}`;
    const tot = brief.size, chip = $(".nav__brief"); chip.textContent = tot; chip.hidden = !tot;
    const bl = $(".brief"); bl.hidden = !tot; $("ul", bl).innerHTML = [...brief.keys()].map((k) => `<li>${esc(k)}</li>`).join("");
  };
  cardsEl.addEventListener("click", (e) => { const c = e.target.closest(".card--build"); if (!c) return; bi = Number(c.dataset.b); renderKit();
    if (window.gsap) gsap.fromTo($$(".piece", kit), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, stagger: 0.05, duration: 0.45, ease: "expo.out" }); });
  kit.addEventListener("click", (e) => {
    const p = e.target.closest(".piece"); if (!p) return; const k = p.dataset.k;
    brief.has(k) ? brief.delete(k) : brief.set(k, true); renderKit();
    if (window.gsap) gsap.fromTo($(`.piece[data-k="${CSS.escape(k)}"]`, kit), { scale: 0.96 }, { scale: 1, duration: 0.5, ease: "elastic.out(1,0.5)" });
  });
  renderKit();

  /* ── contact form + call picker work even without animation ── */
  const form = $(".book");
  $(".kit__go .btn").addEventListener("click", () => {
    const b = B[bi], box = form.querySelector(`input[name=need][value="${CSS.escape(b.name)}"]`); if (box) box.checked = true;
    if (!brief.size) { const first = `${b.name}: ${b.items[0][0]}`; brief.set(first, true); renderKit(); }
    window.__goContact ? window.__goContact() : $("#contact").scrollIntoView();
  });
  $(".brief__clear").addEventListener("click", () => { brief.clear(); renderKit(); });

  const err = $(".err", form);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const via = (e.submitter && e.submitter.value) || "wa";
    const d = new FormData(form);
    const name = String(d.get("name") || "").trim(), phone = String(d.get("phone") || "").trim(), msg = String(d.get("msg") || "").trim();
    const needs = d.getAll("need").join(", ") || "Not sure yet";
    const problem = name.length < 2 ? "Please tell me your name." : phone.replace(/\D/g, "").length < 9 ? "Please add your WhatsApp number so I can reply." : msg.length < 5 ? "Tell me a little about your idea." : "";
    if (problem) { err.textContent = problem; err.hidden = false; return; }
    err.hidden = true;
    const text = `Hello Asher 👋\nI'd like to book a project.\n\nName: ${name}\nWhatsApp: ${phone}\nI need: ${needs}\nBudget: ${d.get("budget")}\nTimeline: ${d.get("when")}${brief.size ? `\n\nMy brief:\n${[...brief.keys()].map((k) => "• " + k).join("\n")}` : ""}\n\nMy idea:\n${msg}`;
    if (via === "mail") location.href = `mailto:${MAIL}?subject=${encodeURIComponent("New project request from " + name)}&body=${encodeURIComponent(text)}`;
    else { const a = document.createElement("a"); a.href = `https://wa.me/${WA}?text=${encodeURIComponent(text)}`; a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove(); }
  });

  // "I want one like this" → prefill the form
  document.addEventListener("click", (e) => { const a = e.target.closest("[data-like]"); if (!a) return;
    const t = form.elements.msg;
    if (!t.value.trim()) t.value = `I'd like something like ${a.dataset.like}: `;
  });

  // book a 20-minute call
  const days = $(".call__days"), times = $(".call__times"), go = $(".call__go");
  let day = null, time = null;
  const dfmt = (d) => d.toLocaleDateString("en-GB", { weekday: "short" }), dnum = (d) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  const update = () => {
    if (!day || !time) return;
    const label = day.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
    go.href = `https://wa.me/${WA}?text=${encodeURIComponent(`Hi Asher! I'd like to book a 20-minute call on ${label} at ${time} to discuss an idea.`)}`;
    go.setAttribute("aria-disabled", "false"); go.textContent = `Request ${dfmt(day)} ${time} on WhatsApp`;
  };
  for (let i = 1; i <= 7; i++) {
    const d = new Date(); d.setDate(d.getDate() + i);
    const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-selected", "false");
    b.innerHTML = `${dfmt(d)}<small>${dnum(d)}</small>`;
    b.onclick = () => { $$("button", days).forEach((x) => x.setAttribute("aria-selected", "false")); b.setAttribute("aria-selected", "true"); day = d; update(); };
    days.appendChild(b);
  }
  ["09:00", "11:00", "13:00", "15:00", "17:00", "19:00"].forEach((t) => {
    const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.setAttribute("aria-selected", "false");
    b.onclick = () => { $$("button", times).forEach((x) => x.setAttribute("aria-selected", "false")); b.setAttribute("aria-selected", "true"); time = t; update(); };
    times.appendChild(b);
  });


  /* ── light / dark switch: the new theme wipes out in a circle from the button ── */
  const root = document.documentElement, meta = document.querySelector('meta[name="theme-color"]');
  const syncTheme = () => { const light = root.dataset.theme === "light";
    $$(".theme").forEach((b) => b.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode"));
    if (meta) meta.content = light ? "#f3f5fb" : "#05070d"; };
  syncTheme();
  $$(".theme").forEach((b) => b.addEventListener("click", (e) => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    const apply = () => { root.dataset.theme = next; syncTheme(); try { localStorage.setItem("theme", next); } catch (_) {} };
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || still) { apply(); return; }
    const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(() => {
      root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 750, easing: "cubic-bezier(.16,1,.3,1)", pseudoElement: "::view-transition-new(root)" });
    });
  }));

  /* ── dropdown + mobile menu (keyboard friendly) ── */
  const dd = $(".dd"), ddBtn = $(".dd__btn"), ddMenu = $(".dd__menu");
  const setDD = (open) => {
    if (open === dd.classList.contains("is-open")) return;
    dd.classList.toggle("is-open", open); ddBtn.setAttribute("aria-expanded", String(open));
    if (hasGsap) {
      if (open) { gsap.fromTo(ddMenu, { autoAlpha: 0, y: -8, scale: 0.98 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.35, ease: "expo.out", overwrite: true });
        gsap.fromTo($$("a", ddMenu), { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.04, ease: "expo.out", overwrite: true }); }
      else gsap.to(ddMenu, { autoAlpha: 0, y: -8, duration: 0.2, ease: "expo.in", overwrite: true });
    } else ddMenu.style.visibility = open ? "visible" : "hidden";
  };
  let hoverAt = 0;
  ddBtn.addEventListener("click", () => { if (performance.now() - hoverAt < 400) return setDD(true); setDD(!dd.classList.contains("is-open")); });
  ddBtn.addEventListener("keydown", (e) => { if (e.key === "ArrowDown") { e.preventDefault(); setDD(true); $("a", ddMenu).focus(); } });
  document.addEventListener("click", (e) => { if (!dd.contains(e.target)) setDD(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { setDD(false); setMenu(false); closeCase(); } });
  if (fine) { dd.addEventListener("pointerenter", () => { hoverAt = performance.now(); setDD(true); }); dd.addEventListener("pointerleave", () => setDD(false)); }

  const burger = $(".burger"), mm = $(".mmenu");
  const setMenu = (open) => {
    if (open === (burger.getAttribute("aria-expanded") === "true")) return;
    burger.setAttribute("aria-expanded", String(open)); mm.setAttribute("aria-hidden", String(!open));
    if (lenis) open ? lenis.stop() : lenis.start();
    if (hasGsap) {
      gsap.to(mm, { clipPath: open ? "circle(150% at calc(100% - 44px) 44px)" : "circle(0% at calc(100% - 44px) 44px)", autoAlpha: 1, duration: open ? 0.8 : 0.5, ease: open ? "expo.out" : "expo.in",
        onComplete: () => { if (!open) mm.style.visibility = "hidden"; } });
      if (open) gsap.fromTo($$("a", mm), { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.06, duration: 0.6, delay: 0.15, ease: "expo.out" });
    } else { mm.style.visibility = open ? "visible" : "hidden"; mm.style.clipPath = open ? "none" : ""; }
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  $$("a", mm).forEach((a) => a.addEventListener("click", () => setMenu(false)));

  if (!hasGsap) return; // the page stays fully usable without the animation libraries

  gsap.registerPlugin(ScrollTrigger, SplitText);
  const deckEl = $(".deck"), stage = $(".deck__stage"), screens = $$(".screen"), infos = $$(".info");
  const N = screens.length, D = 1700;
  let deckST = null;

  /* ── smooth scroll + anchors ── */
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.09 }); window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  const goTo = (target) => {
    const y = typeof target === "number" ? target : target.getBoundingClientRect().top + scrollY - 70;
    lenis ? lenis.scrollTo(y, { duration: 1.4 }) : scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  };
  window.__goContact = () => goTo($("#contact"));
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute("href"); if (id === "#" || !document.querySelector(id)) return;
    e.preventDefault(); setDD(false);
    if (a.dataset.goto !== undefined && deckST) { goTo(deckST.start + (deckST.end - deckST.start) * (Number(a.dataset.goto) / (N - 1)) / 1.08 + 2); return; }
    goTo(id === "#top" ? 0 : $(id));
  });

  /* ── sticky nav: shrink + frost, hide on scroll down ── */
  const nav = $(".nav");
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => {
    nav.classList.toggle("is-scrolled", s.scroll() > 40);
    nav.classList.toggle("is-hidden", s.direction === 1 && s.scroll() > 500 && s.getVelocity() > 300 && !dd.classList.contains("is-open"));
    if (s.direction === -1) nav.classList.remove("is-hidden");
  } });

  /* ── back to top with progress ring ── */
  const toTop = $(".to-top"), ring = $(".to-top__ring"), len = 2 * Math.PI * 21;
  ring.style.strokeDasharray = len; ring.style.strokeDashoffset = len;
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => { ring.style.strokeDashoffset = len * (1 - s.progress); toTop.classList.toggle("is-visible", s.scroll() > innerHeight); } });
  toTop.addEventListener("click", () => goTo(0));

  const mmq = gsap.matchMedia();
  mmq.add({ motion: "(prefers-reduced-motion: no-preference)", phone: "(max-width: 860px)" }, (ctx) => {
    const { motion, phone } = ctx.conditions;
    if (!motion) return;

    /* hero entrance */
    const lines = $$(".hero__h .line");
    SplitText.create(lines, { type: "words", mask: "words", autoSplit: true, onSplit: (s) =>
      gsap.from(s.words, { yPercent: 115, duration: 1.15, ease: "expo.out", stagger: 0.07, delay: 0.15 }) });
    gsap.from(".hero__h .chip", { scale: 0, rotate: -12, duration: 0.9, ease: "back.out(1.8)", stagger: 0.15, delay: 0.7 });
    gsap.from(".hero__orb", { scale: 0.7, autoAlpha: 0, duration: 1.6, ease: "expo.out", delay: 0.1 });
    gsap.from(".float", { y: 80, autoAlpha: 0, rotate: 0, duration: 1.3, ease: "expo.out", stagger: 0.12, delay: 0.4 });
    gsap.from(".nav", { y: -30, autoAlpha: 0, duration: 1, ease: "expo.out", delay: 0.2 });
    gsap.to(".hero__inner", { yPercent: -18, autoAlpha: 0.15, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero__orb", { scale: 1.25, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

    /* scroll reveals (once) */
    gsap.set("[data-reveal]", { autoAlpha: 0, y: 34 });
    ScrollTrigger.batch("[data-reveal]", { start: "top 88%", once: true,
      onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.85, ease: "expo.out", stagger: 0.08, overwrite: true }) });
    $$("[data-split]").forEach((el) => SplitText.create(el, { type: "words", mask: "words", autoSplit: true, onSplit: (s) =>
      gsap.from(s.words, { yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.06, scrollTrigger: { trigger: el, start: "top 85%", once: true } }) }));

    /* statement lights up letter by letter */
    SplitText.create("[data-chars]", { type: "words,chars", autoSplit: true, onSplit: (s) =>
      gsap.fromTo(s.chars, { opacity: 0.14 }, { opacity: 1, stagger: 0.02, ease: "none",
        scrollTrigger: { trigger: "[data-chars]", start: "top 80%", end: "center 50%", scrub: true } }) });

    /* parallax layers */
    $$("[data-speed]").forEach((el) => gsap.to(el, { yPercent: -12 * parseFloat(el.dataset.speed) * (phone ? 0.5 : 1), ease: "none",
      scrollTrigger: { trigger: el.closest("section"), start: "top top", end: "bottom top", scrub: true } }));

    /* ── HOLO DECK: fly through the projects ── */
    const state = { cam: 0 };
    let active = -1;
    const xOff = (i) => (phone ? 0 : [0, 3, 1, 5, 2, 4, 1, 3][i % 8]);
    const render = () => {
      const cam = state.cam;
      screens.forEach((el, i) => {
        const z = -i * D + cam; // 0 = in focus, >0 passed the camera
        const near = gsap.utils.clamp(0, 1, 1 - Math.abs(z) / D);
        const op = z > 0 ? gsap.utils.clamp(0, 1, 1 - z / 520) : gsap.utils.clamp(0, 1, 1 + z / (D * 2.3));
        gsap.set(el, { xPercent: -50, yPercent: -50, x: `${xOff(i)}vw`, z, rotationY: (z > 0 ? 14 : -14) * (1 - near) + (phone ? 0 : -6) * near,
          rotationX: 6 * (1 - near), opacity: op, filter: `blur(${(1 - near) * (z > 0 ? 6 : 3)}px)`, zIndex: 100 - i, visibility: op < 0.01 ? "hidden" : "visible" });
      });
      const idx = gsap.utils.clamp(0, N - 1, Math.round(cam / D));
      if (idx !== active) {
        const prev = infos[active], next = infos[idx]; active = idx;
        if (prev) { prev.classList.remove("is-on"); gsap.to(prev, { autoAlpha: 0, y: -24, duration: 0.35, ease: "expo.in", overwrite: true }); }
        next.classList.add("is-on");
        gsap.fromTo(next, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "expo.out", delay: prev ? 0.15 : 0, overwrite: true });
        gsap.fromTo($$("h2, p, .info__chips span, .info__ctas a", next), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "expo.out", stagger: 0.04, delay: prev ? 0.2 : 0.05 });
        $(".deck__idx").textContent = String(idx + 1).padStart(2, "0");
      }
      $(".deck__floor").style.backgroundPosition = `0 ${cam * 0.12}px, ${cam * 0.02}px 0`;
    };
    render();
    gsap.set(infos, { autoAlpha: 0 });
    active = -1; render();
    const total = (N - 1) * D;
    const tl = gsap.timeline({ scrollTrigger: { trigger: deckEl, start: "top top", end: `+=${(N - 1) * (phone ? 70 : 90) + 60}%`, pin: stage, scrub: 0.9, anticipatePin: 1,
      snap: { snapTo: Array.from({ length: N }, (_, i) => i / (N - 1) / 1.08), duration: { min: 0.3, max: 0.8 }, delay: 0.12, ease: "power2.inOut" },
      onToggle: (s) => document.body.classList.toggle("in-deck", s.isActive) } });
    tl.to(state, { cam: total, ease: "none", duration: 1, onUpdate: render })
      .to(".deck__progress i", { scaleX: 1, ease: "none", duration: 1 }, 0)
      .to({}, { duration: 0.08 });
    deckST = tl.scrollTrigger;
    if (fine) { // the scene leans with the mouse
      const sp = $(".deck__space");
      const ox = gsap.quickTo(sp, "--ox", { duration: 0.8, ease: "power3.out" }), oy = gsap.quickTo(sp, "--oy", { duration: 0.8, ease: "power3.out" });
      gsap.set(sp, { "--ox": 62, "--oy": 46 });
      sp.style.perspectiveOrigin = "calc(var(--ox) * 1%) calc(var(--oy) * 1%)";
      stage.addEventListener("pointermove", (e) => { ox(62 + (e.clientX / innerWidth - 0.5) * -10); oy(46 + (e.clientY / innerHeight - 0.5) * -8); });
    }

    /* portrait: hologram materialises, badges drift */
    const holo = $(".holo");
    gsap.fromTo(".holo__frame", { clipPath: "inset(0 0 100% 0 round 34px)" }, { clipPath: "inset(0 0 0% 0 round 34px)", ease: "none",
      scrollTrigger: { trigger: holo, start: "top 85%", end: "top 35%", scrub: true } });
    gsap.fromTo(".holo__scan", { yPercent: -100 }, { yPercent: 100, ease: "none", scrollTrigger: { trigger: holo, start: "top 85%", end: "top 35%", scrub: true } });
    gsap.from(".holo__badge", { autoAlpha: 0, scale: 0.6, y: 30, stagger: 0.12, duration: 0.9, ease: "back.out(1.7)", scrollTrigger: { trigger: holo, start: "top 55%", once: true } });
    $$(".holo__badge").forEach((b, i) => gsap.to(b, { y: (i % 2 ? 1 : -1) * (phone ? 14 : 34), ease: "none", scrollTrigger: { trigger: "#about", start: "top bottom", end: "bottom top", scrub: true } }));

    /* counters */
    $$("[data-count]").forEach((el) => {
      const to = Number(el.dataset.count), o = { v: 0 };
      ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () =>
        gsap.to(o, { v: to, duration: 1.8, ease: "expo.out", onUpdate: () => { el.textContent = new Intl.NumberFormat("fr-FR").format(Math.round(o.v)).replace(/ | /g, " "); } }) });
    });

    /* marquee reacts to scroll speed */
    const track = $(".marquee__track");
    track.innerHTML += track.innerHTML;
    const loop = gsap.to(track, { xPercent: -50, duration: 32, ease: "none", repeat: -1 });
    ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => {
      const v = s.getVelocity() / 300;
      gsap.to(loop, { timeScale: gsap.utils.clamp(-6, 6, v || 1) * (v < 0 ? 1 : 1) + (v === 0 ? 0 : 0), duration: 0.2, overwrite: true });
      gsap.to(loop, { timeScale: 1, duration: 1.2, delay: 0.25, overwrite: false });
    } });

    /* process line draws with scroll */
    gsap.to(".steps__line i", { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".process", start: "top 70%", end: "bottom 70%", scrub: true } });
    /* finale glow breathes in */
    gsap.from(".contact__glow", { scale: 0.6, autoAlpha: 0, ease: "none", scrollTrigger: { trigger: ".contact", start: "top bottom", end: "top 30%", scrub: true } });

    return () => document.body.classList.remove("in-deck");
  });

  /* ── pointer-only interactions ── */
  if (fine) {
    document.documentElement.classList.add("has-cursor");
    // 8 · liquid-glass cursor: lags, stretches along its path like a drop, grows over things you can click
    const lg = $(".lg"), body = $(".lg__body"), label = $(".lg__label"), dot = $(".lg-dot");
    const dx = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" }), dy = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
    const pos = { x: innerWidth / 2, y: innerHeight / 2 }, tgt = { x: pos.x, y: pos.y };
    let sx = 1, sy = 1, rot = 0;
    addEventListener("pointermove", (e) => { tgt.x = e.clientX; tgt.y = e.clientY; dx(e.clientX); dy(e.clientY); }, { passive: true });
    gsap.ticker.add(() => {
      const px = pos.x, py = pos.y;
      pos.x += (tgt.x - pos.x) * 0.2; pos.y += (tgt.y - pos.y) * 0.2;
      const vx = pos.x - px, vy = pos.y - py, sp = Math.hypot(vx, vy);
      const st = Math.min(sp / 38, 0.42);
      if (sp > 0.4) rot = Math.atan2(vy, vx) * 180 / Math.PI;
      sx += (1 + st - sx) * 0.25; sy += (1 - st * 0.55 - sy) * 0.25;
      gsap.set(lg, { x: pos.x, y: pos.y });
      gsap.set(body, { rotation: rot, scaleX: sx, scaleY: sy });
    });
    const sel = "a, button, [data-cursor], label, .card, input, select, textarea";
    document.addEventListener("pointerover", (e) => {
      const t = e.target.closest(sel); if (!t || t.matches("input, select, textarea")) return;
      lg.classList.add("is-active"); const l = t.dataset.cursor || ""; label.textContent = l; lg.classList.toggle("has-label", !!l);
    });
    document.addEventListener("pointerout", (e) => {
      const t = e.target.closest(sel); if (!t) return;
      if (e.relatedTarget && t.contains(e.relatedTarget)) return;
      lg.classList.remove("is-active", "has-label");
    });
    addEventListener("pointerdown", () => lg.classList.add("is-down")); addEventListener("pointerup", () => lg.classList.remove("is-down"));
    document.addEventListener("pointerleave", () => gsap.to([lg, dot], { autoAlpha: 0, duration: 0.2 }));
    document.addEventListener("pointerenter", () => gsap.to([lg, dot], { autoAlpha: 1, duration: 0.2 }));

    // 1 · magnetic buttons
    $$("[data-magnetic]").forEach((b) => {
      const x = gsap.quickTo(b, "x", { duration: 0.4, ease: "power3.out" }), y = gsap.quickTo(b, "y", { duration: 0.4, ease: "power3.out" });
      b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.28); y((e.clientY - r.top - r.height / 2) * 0.38); });
      b.addEventListener("pointerleave", () => gsap.to(b, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" }));
    });
    // 2 · cursor spotlight on the service cards
    $$("[data-spotlight]").forEach((g) => g.addEventListener("pointermove", (e) => {
      $$(".card", g).forEach((c) => { const r = c.getBoundingClientRect(); c.style.setProperty("--mx", `${e.clientX - r.left}px`); c.style.setProperty("--my", `${e.clientY - r.top}px`); });
    }));
    // portrait leans toward the mouse, glare follows
    const holo = $(".holo");
    if (holo) {
      const hx = gsap.quickTo(holo, "rotationY", { duration: 0.7, ease: "power3.out" }), hy = gsap.quickTo(holo, "rotationX", { duration: 0.7, ease: "power3.out" });
      gsap.set(holo, { transformPerspective: 1000 });
      holo.addEventListener("pointermove", (e) => { const r = holo.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        hx((px - 0.5) * 16); hy(-(py - 0.5) * 14); holo.style.setProperty("--gx", `${px * 100}%`); holo.style.setProperty("--gy", `${py * 100}%`); });
      holo.addEventListener("pointerleave", () => { hx(0); hy(0); });
    }
    // 3 · tilt cards
    $$("[data-tilt]").forEach((c) => {
      const rX = gsap.quickTo(c, "rotationX", { duration: 0.5, ease: "power3.out" }), rY = gsap.quickTo(c, "rotationY", { duration: 0.5, ease: "power3.out" });
      gsap.set(c, { transformPerspective: 900 });
      c.addEventListener("pointermove", (e) => { const r = c.getBoundingClientRect(); rY(((e.clientX - r.left) / r.width - 0.5) * 14); rX(-((e.clientY - r.top) / r.height - 0.5) * 14); });
      c.addEventListener("pointerleave", () => { rX(0); rY(0); });
    });
  }

  const refresh = () => ScrollTrigger.refresh();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
  addEventListener("load", refresh);
})();
