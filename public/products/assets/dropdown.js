/* Custom dropdowns for the landing pages. Every <select> becomes a styled, accessible listbox; the real <select>
   stays in the form (hidden) so submitting, FormData and no-JavaScript visitors keep working.
     <select name="x"><option data-icon="M4 6h16" data-note="Second line">Label</option></select>
   data-icon is an SVG path on a 24 grid, drawn as a 1.8 stroke. Each page sets its look with these variables:
     --dd-bg --dd-ink --dd-mute --dd-line --dd-accent --dd-on (text on accent) --dd-tint (active row) --dd-r (radius) --dd-h (height) */
(function () {
  const css = document.createElement("style");
  css.textContent = `
  .dd{position:relative;display:block;font-weight:400;color:var(--dd-ink,#1d1d1d)}
  .dd *{box-sizing:border-box}
  .dd-btn{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:12px;width:100%;min-height:var(--dd-h,52px);padding:6px 14px;border:var(--dd-bw,1.5px) solid var(--dd-line,#bbb);border-radius:var(--dd-r,12px);background:var(--dd-bg,#fff);cursor:pointer;transition:box-shadow .15s,border-color .15s}
  .dd-btn:hover{border-color:var(--dd-accent,#333)}
  .dd-btn:focus-visible,.dd.open .dd-btn{border-color:var(--dd-accent,#333);box-shadow:0 0 0 3px color-mix(in srgb,var(--dd-accent,#333) 24%,transparent);outline:none}
  .dd-txt{flex:1;min-width:0;line-height:1.3}
  .dd .dd-ic,.dd .dd-ch,.dd .dd-ck{display:block;margin:0;position:static} /* beats page rules such as ".close svg" */
  .dd .dd-ic{flex:none;width:22px;height:22px;color:var(--dd-accent,#333)}
  .dd-ic path,.dd-ch path,.dd-ck path{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
  .dd .dd-ch{flex:none;width:18px;height:18px;color:var(--dd-mute,#666);transition:transform .2s cubic-bezier(.2,.7,.2,1)}
  .dd.open .dd-ch{transform:rotate(180deg)}
  .dd-list{position:absolute;z-index:50;left:0;right:0;top:calc(100% + 8px);margin:0;padding:6px;list-style:none;background:var(--dd-bg,#fff);border-radius:calc(var(--dd-r,12px) + 5px);box-shadow:0 0 0 1px color-mix(in srgb,var(--dd-ink,#1d1d1d) 12%,transparent),0 24px 48px -16px color-mix(in srgb,var(--dd-ink,#1d1d1d) 42%,transparent);max-height:min(340px,60vh);overflow:auto;overscroll-behavior:contain;transform-origin:50% 0;visibility:hidden;opacity:0;transform:translateY(-6px) scale(.985);transition:opacity .14s,transform .18s cubic-bezier(.2,.7,.2,1),visibility 0s .18s}
  .dd.up .dd-list{top:auto;bottom:calc(100% + 8px);transform-origin:50% 100%;transform:translateY(6px) scale(.985)}
  .dd.open .dd-list{visibility:visible;opacity:1;transform:none;transition-delay:0s}
  .dd-opt{display:flex;align-items:center;gap:12px;min-height:48px;padding:8px 10px;border-radius:var(--dd-r,12px);cursor:pointer;line-height:1.3}
  .dd-opt b{display:block;font-weight:500}
  .dd-opt small{display:block;font-size:.84em;color:var(--dd-mute,#666);margin-top:1px}
  .dd-opt.active{background:var(--dd-tint,#f2f2f2)}
  .dd-opt[aria-selected=true] b{font-weight:600}
  .dd .dd-ck{flex:none;width:22px;height:22px;padding:4px;border-radius:50%;background:var(--dd-accent,#333);color:var(--dd-on,#fff);opacity:0;transform:scale(.5);transition:opacity .15s,transform .2s cubic-bezier(.3,1.5,.5,1)}
  .dd-ck path{stroke-width:3.4}
  .dd .dd-opt[aria-selected=true] .dd-ck{opacity:1;transform:none}
  @media(prefers-reduced-motion:reduce){.dd *{transition:none!important}}
  @media(forced-colors:active){.dd-opt.active{outline:2px solid Highlight}.dd-list{border:1px solid}}`;
  document.head.prepend(css);

  const icon = (d, c) => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  let uid = 0;

  document.querySelectorAll("select:not([multiple]):not([data-native])").forEach((sel) => {
    const id = "dd" + ++uid, opts = [...sel.options], label = sel.closest("label") || (sel.id && document.querySelector(`label[for="${sel.id}"]`));
    // name the control from the label's own words
    let name = sel.getAttribute("aria-label") || "", labelId = "";
    const words = label && [...label.childNodes].find((n) => n !== sel && n.textContent.trim());
    if (words) {
      let el = words;
      if (words.nodeType === 3) { el = document.createElement("span"); words.replaceWith(el); el.append(words); }
      labelId = el.id = el.id || id + "-label";
    }
    const dd = document.createElement("div");
    dd.className = "dd";
    dd.innerHTML = `<button type="button" class="dd-btn" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}-list" ${labelId ? `aria-labelledby="${labelId} ${id}-val"` : `aria-label="${esc(name)}"`}><span class="dd-lead" style="display:contents"></span><span class="dd-txt" id="${id}-val"></span>${icon("M6 9.500l6 6 6-6", "dd-ch")}</button>
      <ul class="dd-list" id="${id}-list" role="listbox" ${labelId ? `aria-labelledby="${labelId}"` : `aria-label="${esc(name)}"`}>${opts.map((o, i) => `<li class="dd-opt" role="option" id="${id}-${i}" aria-selected="false">${o.dataset.icon ? icon(esc(o.dataset.icon), "dd-ic") : ""}<span class="dd-txt"><b>${esc(o.text)}</b>${o.dataset.note ? `<small>${esc(o.dataset.note)}</small>` : ""}</span>${icon("M5 12.500l4.500 4.500L19 7.500", "dd-ck")}</li>`).join("")}</ul>`;
    sel.after(dd);
    sel.hidden = true;
    sel.style.display = "none";
    const btn = dd.querySelector(".dd-btn"), list = dd.querySelector(".dd-list"), rows = [...list.children];
    let active = Math.max(0, sel.selectedIndex), typed = "", timer;
    const isOpen = () => dd.classList.contains("open");
    const paint = () => {
      const o = opts[sel.selectedIndex];
      dd.querySelector(".dd-btn .dd-txt").textContent = o ? o.text : "";
      dd.querySelector(".dd-lead").innerHTML = o && o.dataset.icon ? icon(esc(o.dataset.icon), "dd-ic") : "";
      rows.forEach((r, i) => r.setAttribute("aria-selected", i === sel.selectedIndex));
    };
    const move = (i) => {
      active = Math.max(0, Math.min(rows.length - 1, i));
      rows.forEach((r, k) => r.classList.toggle("active", k === active));
      btn.setAttribute("aria-activedescendant", rows[active].id);
      const r = rows[active];
      if (r.offsetTop < list.scrollTop) list.scrollTop = r.offsetTop - 6;
      else if (r.offsetTop + r.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = r.offsetTop + r.offsetHeight - list.clientHeight + 6;
    };
    const open = () => {
      const b = btn.getBoundingClientRect(), need = list.offsetHeight + 16;
      dd.classList.toggle("up", innerHeight - b.bottom < need && b.top > innerHeight - b.bottom);
      dd.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
      move(sel.selectedIndex);
    };
    const close = () => { dd.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); btn.removeAttribute("aria-activedescendant"); };
    const pick = (i) => {
      if (i !== sel.selectedIndex) { sel.selectedIndex = i; sel.dispatchEvent(new Event("input", { bubbles: true })); sel.dispatchEvent(new Event("change", { bubbles: true })); }
      paint();
      close();
    };
    btn.addEventListener("click", () => (isOpen() ? close() : open()));
    btn.addEventListener("keydown", (e) => {
      const k = e.key;
      if (k === "Tab") { if (isOpen()) pick(active); return; }
      if (k === "Escape") { if (isOpen()) { e.preventDefault(); close(); } return; }
      if (k === "Enter" || (k === " " && !typed)) { e.preventDefault(); isOpen() ? pick(active) : open(); return; }
      const step = { ArrowDown: 1, ArrowUp: -1 }[k];
      if (step) { e.preventDefault(); isOpen() ? move(active + step) : open(); return; }
      if (k === "Home" || k === "End") { e.preventDefault(); if (!isOpen()) open(); move(k === "Home" ? 0 : rows.length - 1); return; }
      if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        typed += k.toLowerCase();
        clearTimeout(timer);
        timer = setTimeout(() => (typed = ""), 600);
        if (!isOpen()) open();
        const from = typed.length === 1 ? active + 1 : active;
        for (let n = 0; n < rows.length; n++) { const i = (from + n) % rows.length; if (opts[i].text.toLowerCase().startsWith(typed)) { move(i); break; } }
      }
    });
    list.addEventListener("pointermove", (e) => { const r = e.target.closest(".dd-opt"); if (r && rows.indexOf(r) !== active) move(rows.indexOf(r)); });
    list.addEventListener("mousedown", (e) => e.preventDefault()); // keep focus on the button
    list.addEventListener("click", (e) => { e.preventDefault(); const r = e.target.closest(".dd-opt"); if (r) pick(rows.indexOf(r)); });
    label && label.addEventListener("click", (e) => { if (!dd.contains(e.target)) { e.preventDefault(); btn.focus(); } });
    document.addEventListener("pointerdown", (e) => { if (isOpen() && !dd.contains(e.target)) close(); });
    btn.addEventListener("blur", () => isOpen() && close());
    sel.addEventListener("change", paint);
    sel.form && sel.form.addEventListener("reset", () => setTimeout(paint));
    paint();
  });
})();
