// PocketShop hero simulation: customers walk in, order at the counter, wait, collect and leave, on a loop.
// Sprites are 4-frame horizontal "bob" strips (48x48 frames) from Pixel Studio.
window.CafeSim = function ({ room, menu, onOrder, base = "assets/", cast, barista, items, hd = false, walks = [], maxOnScreen = 2 }) {
  const R = matchMedia("(prefers-reduced-motion: reduce)").matches;
  room.style.cssText += `position:relative;width:100%;aspect-ratio:288/152;background:url(${base}room-bg.png) center/100% 100% no-repeat;image-rendering:pixelated;overflow:hidden`;
  const X = (n) => `${(n / 288) * 100}%`, Y = (n) => `${(n / 152) * 100}%`;
  const css = document.createElement("style");
  css.textContent = `.cs{position:absolute;width:16.67%;aspect-ratio:1;background-size:400% 100%;background-repeat:no-repeat;image-rendering:pixelated;animation:csb .66s steps(4) infinite}
  @keyframes csb{to{background-position:133.33% 0}}
  .cs.flip{transform:scaleX(-1)}
  .cs-tag{position:absolute;font:600 11px/1.2 system-ui,sans-serif;background:#fff;color:#2b2010;padding:3px 7px;border-radius:6px;box-shadow:0 2px 0 rgba(0,0,0,.18);white-space:nowrap;transform:translate(-50%,-100%);transition:opacity .3s;z-index:3}
  .cs-tag.ok{background:#5E7F57;color:#fff}
  .cs-hop{animation:csh .45s steps(3) 2}@keyframes csh{50%{translate:0 -8%}}
  ${R ? ".cs{animation:none}" : ""}`;
  document.head.appendChild(css);
  const strip = (name) => hd ? `url(${base}sprites/${name}-hd.png)` : `url(${base}sprites/${name}-bob.png)`;
  if (hd) { const c2 = document.createElement("style"); c2.textContent = `.cs{background-size:contain!important;image-rendering:auto!important;animation:csbhd 1.8s ease-in-out infinite!important;transform-origin:50% 100%}@keyframes csbhd{50%{scale:1 1.03}}.cs.cs-hop{animation:csh .45s steps(3) 2!important}${R ? ".cs{animation:none!important}" : ""}`; document.head.appendChild(c2); }
  const wcss = document.createElement("style");
  wcss.textContent = `.cs.walking{background-size:400% 100%!important;image-rendering:auto!important;animation:cswalk .6s steps(4) infinite!important}@keyframes cswalk{from{background-position:0 0}to{background-position:133.33% 0}}.cs.cs-walk{animation:csstep .38s ease-in-out infinite!important}@keyframes csstep{0%,50%,100%{translate:0 0;rotate:0deg}25%{translate:0 -5%;rotate:-5deg}75%{translate:0 -5%;rotate:5deg}}.cs.cs-idle{animation:csbreathe 1.6s ease-in-out infinite!important}@keyframes csbreathe{50%{scale:1 1.025;translate:0 -.6%}}${R ? ".cs.walking,.cs.cs-walk,.cs.cs-idle{animation:none!important}" : ""}`;
  document.head.appendChild(wcss);
  const canWalk = (name) => hd && walks.includes(name);
  const walkOn = (el, dir) => { if (!canWalk(el.dataset.who)) { el.classList.toggle("flip", dir === "left"); el.classList.add("cs-walk"); return; }
    el.classList.remove("flip"); el.classList.add("walking"); el.style.backgroundImage = `url(${base}sprites/${el.dataset.who}-walk-${dir}.png)`; };
  const walkOff = (el) => { el.classList.remove("walking", "flip", "cs-walk"); el.style.backgroundImage = strip(el.dataset.who); };
  const bar = document.createElement("div");
  bar.className = "cs"; bar.style.backgroundImage = strip(barista); bar.style.left = X(150); bar.style.top = Y(56);
  room.appendChild(bar);
  let n = 13, ci = 0, busyUntil = 0, active = 0; const spots = [false, false];
  const wait = (ms) => new Promise((r) => setTimeout(r, R ? 0 : ms));
  const move = (el, x, ms) => { el.style.transition = `left ${R ? 0 : ms}ms steps(${Math.max(4, Math.round(ms / 140))})`; el.style.left = X(x); return wait(ms); };
  const tag = (el, text, ok) => {
    const t = document.createElement("span"); t.className = "cs-tag" + (ok ? " ok" : ""); t.textContent = text;
    const place = () => { t.style.left = `calc(${el.style.left} + 8.3%)`; t.style.top = `calc(${el.style.top} + 1%)`; };
    place(); room.appendChild(t); return { t, place };
  };
  const hop = () => { bar.classList.remove("cs-hop"); void bar.offsetWidth; bar.classList.add("cs-hop"); };

  async function customer(itemName, price) {
    if (active >= maxOnScreen) return false;
    active++;
    const id = ++n, who = cast[ci++ % cast.length];
    const el = document.createElement("div"); el.className = "cs"; el.dataset.who = who; el.style.backgroundImage = strip(who);
    el.style.left = X(-50); el.style.top = Y(92); room.appendChild(el);
    // wait for the counter to be free
    const now = Date.now(); const start = Math.max(now, busyUntil); busyUntil = start + 2600;
    await wait(start - now);
    walkOn(el, "right"); await move(el, 112, 1500); walkOff(el);    // walk to the counter
    const a = tag(el, itemName); hop(); onOrder && onOrder({ n: id, name: itemName, price });
    await wait(1100); a.t.remove();
    const spot = spots.indexOf(false) < 0 ? 0 : spots.indexOf(false); spots[spot] = true; walkOn(el, "left"); await move(el, [28, 82][spot], 900); walkOff(el);   // step aside to wait
    const b = tag(el, `#${id} preparing`); await wait(2600);
    b.t.textContent = `#${id} ready!`; b.t.classList.add("ok"); hop(); await wait(1300); b.t.remove();
    spots[spot] = false; walkOn(el, "right"); await move(el, 320, 2200); el.remove(); active--;     // walk out
  }
  menu?.querySelectorAll("[data-item]").forEach((k) => k.addEventListener("click", () => customer(k.dataset.item, k.dataset.price)));
  let i = 0;
  const loop = () => { if (active < maxOnScreen) { const it = items[i++ % items.length]; customer(it[0], it[1]); } setTimeout(loop, R ? 8000 : 3000); };
  loop();
  return { order: customer };
};
