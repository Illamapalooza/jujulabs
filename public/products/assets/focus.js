/*
 * The Focus: one object that travels a landing page with the reader and reshapes for every section
 * (the jujulabs trademark; JJ on jujulabs.co is the React original). Plain JS for the static product pages.
 *
 *   Focus({
 *     viewBox: [x, y, w, h],
 *     forms: { name: { body: {...numbers}, base(b) -> svg, details(b) -> svg, accent(b) -> { at:[x,y], el: svg } } },
 *     mix(a, b, k) -> body,          // tween between two bodies
 *     dot: svg,                      // the accent while it travels (drawn at 0,0)
 *     className, label,
 *   })
 *
 * Sections mark where it goes with data-focus-stop="<form>" (optional data-focus-size to cap its size).
 * A change runs: details undraw -> the body reshapes -> details draw on -> the accent grows into its role.
 */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  window.Focus = function (cfg) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "focus " + (cfg.className || "");
    btn.setAttribute("aria-label", cfg.label || "Back to the top");
    btn.title = "Back to the top";
    btn.innerHTML = `<svg viewBox="${cfg.viewBox.join(" ")}" aria-hidden="true"><g class="f-trav"></g><g class="f-base"></g><g class="f-det"></g><g class="f-acc"></g><g class="f-dot">${cfg.dot}</g></svg>`;
    document.body.appendChild(btn);
    const css = document.createElement("style");
    css.textContent = `
      .focus{all:unset;position:fixed;left:0;top:0;z-index:60;cursor:pointer;-webkit-tap-highlight-color:transparent}
      .focus:focus-visible{outline:2px solid currentColor;outline-offset:6px;border-radius:16px}
      .focus svg{display:block;width:100%;height:100%;overflow:visible;animation:f-bob 6s ease-in-out infinite}
      @keyframes f-bob{50%{transform:translateY(-1.6%) rotate(-.6deg)}}
      .focus .f-det.in>*{animation:f-in .7s cubic-bezier(.3,1.3,.5,1) both}
      .focus .f-det.in>*:nth-child(2n){animation-delay:.08s}.focus .f-det.in>*:nth-child(3n){animation-delay:.16s}
      .focus .f-det.out>*{animation:f-out .32s ease-in both}
      @keyframes f-in{from{opacity:0;transform:translateY(4%) scale(.6)}}
      @keyframes f-out{to{opacity:0;transform:scale(.6)}}
      .focus .f-det>*{transform-box:fill-box;transform-origin:50% 100%}
      .focus .f-acc>*{transform-box:fill-box;transform-origin:center;animation:f-grow .55s cubic-bezier(.3,1.5,.5,1) both}
      @keyframes f-grow{from{opacity:0;transform:scale(.15)}40%{opacity:1}}
      .focus .f-dot{transition:transform .9s cubic-bezier(.5,0,.2,1)}
      .focus .f-dot>*{transform-box:fill-box;transform-origin:center;transition:transform .35s ease,opacity .35s}
      .focus.docked{border-radius:50%;background:#fff;box-shadow:0 10px 24px -10px rgba(0,0,0,.4),0 0 0 1.5px rgba(0,0,0,.08)}
      .focus.docked svg{padding:12%;box-sizing:border-box;animation:none}
      .focus.land svg{animation:f-land .3s cubic-bezier(.3,1.4,.5,1)}@keyframes f-land{40%{transform:scale(1.06,.9) translateY(3%)}}
      @media (prefers-reduced-motion:reduce){.focus svg,.focus .f-det>*,.focus .f-acc>*{animation:none!important}.focus .f-dot{transition:none}}
      ${cfg.css || ""}`;
    document.head.appendChild(css);

    const svg = btn.querySelector("svg");
    const gTrav = svg.querySelector(".f-trav"), gBase = svg.querySelector(".f-base"), gDet = svg.querySelector(".f-det"), gAcc = svg.querySelector(".f-acc"), gDot = svg.querySelector(".f-dot");
    const first = Object.keys(cfg.forms)[0];
    let body = { ...cfg.forms[first].body }, shape = first, target = first, token = 0;

    const drawBase = () => { gBase.innerHTML = cfg.forms[shape].base(body); };
    const placeDot = (form, b, hide) => {
      const a = cfg.forms[form].accent ? cfg.forms[form].accent(b) : null;
      if (!a) { gDot.style.opacity = "0"; return; }
      gDot.style.opacity = "1";
      gDot.style.transform = `translate(${a.at[0]}px,${a.at[1]}px)`;
      gDot.firstElementChild && (gDot.firstElementChild.style.transform = hide ? "scale(0)" : "scale(1)");
    };
    const settle = (form) => {
      gDet.className.baseVal = "f-det in";
      gDet.innerHTML = cfg.forms[form].details ? cfg.forms[form].details(body) : "";
      const a = cfg.forms[form].accent ? cfg.forms[form].accent(body) : null;
      setTimeout(() => {
        if (form !== shape) return;
        gAcc.innerHTML = a && a.el ? `<g style="transform-origin:${a.at[0]}px ${a.at[1]}px">${a.el}</g>` : "";
        placeDot(form, body, !!(a && a.el));
      }, reduce ? 0 : 520);
    };
    drawBase();
    settle(first);

    const tween = (to, D, my, setShape) => new Promise((done) => {
      const from = { ...body }, t0 = performance.now();
      const step = (n) => {
        if (my !== token) return done();
        const x = Math.min(1, (n - t0) / D), e = x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
        body = cfg.mix(from, to, e);
        drawBase();
        x < 1 ? requestAnimationFrame(step) : done();
      };
      requestAnimationFrame(step);
    });
    const endTravel = () => { gTrav.innerHTML = ""; btn.className = btn.className.replace(/\s?(trav|v-\S+)/g, ""); };
    async function morphTo(form, variant) {
      const my = ++token;
      const wait = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));
      gAcc.innerHTML = "";
      if (variant && cfg.travel && !reduce) {
        // travelling: the move starts the instant the focus does, and holds until it lands
        endTravel();
        gDet.innerHTML = "";
        gDot.style.opacity = "0";
        btn.classList.add("trav", "v-" + variant);
        gTrav.innerHTML = cfg.travel.overlay(variant);
        await tween(cfg.travel.pose[variant], 130, my);
        const t0 = performance.now();
        // land only once it has stayed on target for a moment (the page can shift under a moving target)
        let steady = 0;
        while (my === token && performance.now() - t0 < 4500) {
          steady = arrived() ? steady + 1 : 0;
          if (steady >= 3 && performance.now() - t0 > 450) break;
          await wait(40);
        }
        if (my !== token) return;
        endTravel();
        btn.classList.add("land");
        setTimeout(() => btn.classList.remove("land"), 300);
      } else {
        placeDot(shape, body, false);
        gDet.className.baseVal = "f-det out";
        await wait(340);
        if (my !== token) return;
        gDet.innerHTML = "";
      }
      const to = cfg.forms[form].body;
      shape = form; // the body keeps reshaping toward the new form; the accent travels with it
      placeDot(form, to, false);
      await tween(to, reduce ? 1 : 900, my);
      if (my !== token) return;
      await wait(140);
      if (my === token) settle(form);
    }

    // follow the reader: move on only once the next stop rises past ~60% of the screen
    const pos = { x: 0, y: 0, s: 0 }, goal = { x: 0, y: 0, s: 0 };
    let firstFrame = true, last = performance.now(), travelUntil = 0, cur = first, curIdx = 0, moving = false, nVar = 0;
    const arrived = () => Math.hypot(goal.x - pos.x, goal.y - pos.y) < 4 && Math.abs(goal.s - pos.s) < 4;
    function tick(now) {
      requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const vh = window.visualViewport ? window.visualViewport.height : document.documentElement.clientHeight;
      const vw = document.documentElement.clientWidth, dock = vw < 980;
      const list = [];
      document.querySelectorAll("[data-focus-stop]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width || r.height) list.push({ el, r, c: r.top + r.height / 2 });
      });
      if (!list.length) return;
      let idx = -1;
      list.forEach((x, i) => { if (x.c <= vh * 0.62) idx = i; });
      if (idx < 0) idx = 0;
      if (idx < list.length - 1 && list[idx].c < vh * 0.12) idx++;
      const st = list[idx], form = st.el.dataset.focusStop;
      if (form !== cur) {
        const dir = idx > curIdx ? "down" : "up";
        cur = form; curIdx = idx; travelUntil = now + 1300;
        let variant = null;
        if (cfg.travel && !(dock && idx > 0)) { variant = dir === "down" ? cfg.travel.down[nVar++ % cfg.travel.down.length] : cfg.travel.up; moving = true; }
        if (form !== target) { target = form; morphTo(form, variant); }
      }
      if (moving && arrived()) moving = false;
      const isDock = dock && idx > 0;
      btn.classList.toggle("docked", isDock);
      let ts, tx, ty;
      if (isDock) { ts = 84; tx = vw - 14 - ts; ty = vh - 14 - ts; }
      else {
        ts = Math.min(st.r.width, st.r.height, Number(st.el.dataset.focusSize || 1e9));
        tx = st.r.left + (st.r.width - ts) / 2; ty = st.r.top + (st.r.height - ts) / 2;
        const nav = document.querySelector("nav");
        const nb = nav ? nav.getBoundingClientRect().bottom : 0;
        if (nb > 0 && nb < vh * 0.3) ty = Math.max(ty, nb + 6 - ts * 0.1);
      }
      goal.x = tx; goal.y = ty; goal.s = ts;
      const tau = moving ? (cfg.travel && cfg.travel.tau) || 0.36 : now < travelUntil ? 0.36 : 0.07;
      const k = firstFrame || reduce ? 1 : 1 - Math.exp(-dt / tau);
      firstFrame = false;
      pos.x += (tx - pos.x) * k; pos.y += (ty - pos.y) * k; pos.s += (ts - pos.s) * k;
      btn.style.transform = `translate(${Math.round(pos.x)}px,${Math.round(pos.y)}px)`;
      btn.style.width = btn.style.height = Math.round(pos.s) + "px";
    }
    requestAnimationFrame(tick);
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }));
    return { el: btn };
  };
})();
