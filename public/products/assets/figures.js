/* Draws a product's illustration in place: every element with data-figure="<form>" gets its own still drawing
   and scrolls with its section. redraw() repaints them when the state they show changes (a count, a timer).
     Figures({ viewBox:[x,y,w,h], css, forms:{ name:{ body:{...}, base(body)->svg, details(body)->svg } } }) */
(function () {
  window.Figures = function (cfg) {
    const style = document.createElement("style");
    style.textContent = `[data-figure]>svg{display:block;width:100%;height:100%;overflow:visible}${cfg.css || ""}`;
    document.head.appendChild(style);
    const figs = [...document.querySelectorAll("[data-figure]")].map((el) => {
      el.innerHTML = `<svg viewBox="${cfg.viewBox.join(" ")}" aria-hidden="true"></svg>`;
      return { svg: el.firstElementChild, form: cfg.forms[el.dataset.figure], html: "" };
    });
    const redraw = () => figs.forEach((f) => {
      const html = f.form.base(f.form.body) + (f.form.details ? f.form.details(f.form.body) : "");
      if (html !== f.html) f.svg.innerHTML = f.html = html;
    });
    redraw();
    return { redraw };
  };
})();
