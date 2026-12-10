// Shared PocketShop demo: tap a menu item, a guest walks into the pixel café and waits for their order.
window.PocketShop = function ({ room, menu, onOrder, scale = 3 }) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  room.style.cssText += `position:relative;width:100%;aspect-ratio:288/152;background:url(/products/assets/room-bg.png) center/100% 100% no-repeat;image-rendering:pixelated;overflow:hidden`;
  const px = (n) => `${(n / 288) * 100}%`;
  const sprite = (src, x, y, cls = '') => {
    const s = document.createElement('img');
    s.src = src; s.alt = ''; s.className = cls;
    s.style.cssText = `position:absolute;left:${px(x)};top:${(y / 152) * 100}%;width:${(48 / 288) * 100}%;image-rendering:pixelated;transition:left ${reduce ? 0 : 1.6}s steps(12)`;
    room.appendChild(s); return s;
  };
  sprite('/products/assets/barista.png', 150, 58);
  const guests = ['/products/assets/guest-cat.png', '/products/assets/guest-panda.png'];
  let n = 13, slot = 0;
  function order(name, price) {
    n += 1;
    const g = sprite(guests[n % 2], -40, 96);
    const stop = 60 + (slot++ % 4) * 34;
    requestAnimationFrame(() => requestAnimationFrame(() => (g.style.left = px(stop))));
    const tag = document.createElement('span');
    tag.textContent = `#${n} ${name}`;
    tag.style.cssText = `position:absolute;left:${px(stop - 6)};top:${((slot % 2 ? 72 : 84) / 152) * 100}%;font:600 11px system-ui;background:#fff;color:#1d1d1b;padding:2px 6px;border-radius:6px;box-shadow:0 2px 0 rgba(0,0,0,.15);opacity:0;transition:opacity .4s;white-space:nowrap`;
    room.appendChild(tag);
    setTimeout(() => (tag.style.opacity = 1), reduce ? 0 : 1600);
    setTimeout(() => { g.remove(); tag.remove(); }, 9000);
    onOrder && onOrder({ n, name, price });
  }
  menu.querySelectorAll('[data-item]').forEach((b) =>
    b.addEventListener('click', () => order(b.dataset.item, b.dataset.price)));
  return { order };
};
