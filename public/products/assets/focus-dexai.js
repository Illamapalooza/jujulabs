/* DexAI's Focus: the AI character. One illustrated AI employee that walks the page with the reader and does
   the job each section describes. Its body changes first (arms move to a new pose), then the prop draws in,
   and its gold spark takes a role (a notification, a check, a heart...). */
(function () {
  const SKIN = "#C98B5E", SUIT = "#2F4A34", PANTS = "#3B4A3E", SHOE = "#F1C27B", HAIR = "#2A1E12", INK = "#1E1610", GOLD = "#F1C27B", PAPER = "#FBE7CF", DEV = "#2A332C", MOSS = "#6F8B66";
  const SL = [94, 138], SR = [168, 138]; // shoulders
  const arm = (s, h, out) => {
    // a soft elbow bend, pushed outward from the body
    const ex = (s[0] + h[0]) / 2 + out * 18, ey = (s[1] + h[1]) / 2 + 8;
    return `<path d="M${s[0]} ${s[1]}Q${ex.toFixed(1)} ${ey.toFixed(1)} ${h[0].toFixed(1)} ${h[1].toFixed(1)}" stroke="${SUIT}" stroke-width="26" stroke-linecap="round" fill="none"/><circle cx="${h[0].toFixed(1)}" cy="${h[1].toFixed(1)}" r="12" fill="${SKIN}"/>`;
  };
  const base = (b) => `
    <ellipse cx="130" cy="470" rx="78" ry="10" fill="rgba(31,42,36,.12)"/>
    <g class="dx-legL"><path d="M106 270L100 448" stroke="${PANTS}" stroke-width="36" stroke-linecap="round"/><ellipse cx="94" cy="458" rx="28" ry="13" fill="${SHOE}"/></g>
    <g class="dx-legR"><path d="M154 270L160 448" stroke="${PANTS}" stroke-width="36" stroke-linecap="round"/><ellipse cx="166" cy="458" rx="28" ry="13" fill="${SHOE}"/></g>
    <g transform="rotate(${b.lean.toFixed(2)} 130 270)">
      <path d="M90 124Q130 108 170 124L182 276Q130 290 78 276Z" fill="${SUIT}"/>
      <path d="M122 102v26" stroke="${SKIN}" stroke-width="18" stroke-linecap="round"/>
      <g transform="rotate(${(b.tilt).toFixed(2)} 130 100)">
        <circle cx="130" cy="74" r="34" fill="${SKIN}"/>
        <path d="M95 72a35 35 0 0 1 70-6c-12-12-30-14-42-7-10 6-19 8-28 13z" fill="${HAIR}"/>
        <path d="M160 64c8 12 8 30 0 44" stroke="${HAIR}" stroke-width="11" stroke-linecap="round" fill="none"/>
        <circle cx="142" cy="76" r="3.4" fill="${INK}"/>
        <path d="M134 92q8 ${(4 + b.smile * 4).toFixed(1)} 16 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>
      </g>
      ${arm(SL, [b.lx, b.ly], -1)}${arm(SR, [b.rx, b.ry], 1)}
    </g>`;
  // hands, drawn over the prop so the character holds it (fingers wrap the edge)
  const hands = (b) => `<g transform="rotate(${b.lean.toFixed(2)} 130 270)">` + [[b.lx, b.ly], [b.rx, b.ry]].map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="12" fill="${SKIN}"/><path d="M${(x - 7).toFixed(1)} ${(y - 6).toFixed(1)}q7 -5 14 0" stroke="#B47A50" stroke-width="2" fill="none" stroke-linecap="round"/>`).join("") + "</g>";
  const pose = (lx, ly, rx, ry, lean = 0, tilt = 0, smile = 0.5) => ({ lx, ly, rx, ry, lean, tilt, smile });
  // the gold spark, and the spark taking a role
  const spark = (x, y, s = 1) => `<path d="M${x} ${y - 13 * s}l${5 * s} ${8 * s} ${8 * s} ${5 * s}-${8 * s} ${5 * s}-${5 * s} ${8 * s}-${5 * s}-${8 * s}-${8 * s}-${5 * s} ${8 * s}-${5 * s}z" fill="${GOLD}" stroke="#B88A3A" stroke-width="1.2"/>`;
  const forms = {
    desk: { // the hero: at the desk, hands on the laptop
      body: pose(150, 236, 214, 226, 4, 6, 0.6),
      base,
      accent: () => ({ at: [218, 70], el: spark(218, 70) + `<circle cx="242" cy="104" r="5" fill="${GOLD}"/>` }),
    },
    phone: { // message it like a teammate: reading the chat on a phone
      body: pose(112, 232, 166, 198, 0, -4, 0.6),
      base,
      details: (b) => `<g transform="rotate(-7 136 194)">
        <rect x="108" y="142" width="58" height="100" rx="12" fill="${DEV}"/><rect x="166" y="166" width="3" height="16" rx="1.5" fill="#1A201B"/>
        <rect x="113" y="148" width="48" height="88" rx="8" fill="#F7F4EC"/><rect x="128" y="151" width="18" height="4" rx="2" fill="${DEV}"/>
        <rect x="113" y="157" width="48" height="13" fill="#E3EBDA"/><circle cx="121" cy="163.5" r="4" fill="${SUIT}"/><rect x="128" y="160" width="20" height="3.5" rx="1.75" fill="${SUIT}"/><rect x="128" y="165.5" width="12" height="2.5" rx="1.25" fill="#9FB494"/>
        <path d="M117 176h26a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-20l-6 4v-14a4 4 0 0 1 0 0Z" fill="#fff" stroke="#D5DCCB" stroke-width="1"/><rect x="121" y="180" width="20" height="2.6" rx="1.3" fill="#B7C2AC"/><rect x="121" y="184.5" width="14" height="2.6" rx="1.3" fill="#B7C2AC"/>
        <path d="M157 198h-24a4 4 0 0 0-4 4v6a4 4 0 0 0 4 4h18l6 4Z" fill="${MOSS}"/><rect x="134" y="202" width="18" height="2.6" rx="1.3" fill="#E9F0E1"/><rect x="134" y="206.5" width="11" height="2.6" rx="1.3" fill="#E9F0E1"/>
        <rect x="117" y="220" width="22" height="10" rx="5" fill="#fff" stroke="#D5DCCB" stroke-width="1"/><circle cx="122.5" cy="225" r="1.6" fill="#9FB494"/><circle cx="128" cy="225" r="1.6" fill="#9FB494"/><circle cx="133.5" cy="225" r="1.6" fill="#9FB494"/>
      </g>${hands(b)}`,
      accent: () => ({ at: [166, 146], el: `<circle cx="166" cy="146" r="10" fill="${GOLD}" stroke="#B88A3A" stroke-width="1.5"/><text x="166" y="150.5" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}" font-family="system-ui">3</text>` }), // new messages
    },
    tablet: { // what it can do: working through a checklist
      body: pose(100, 238, 186, 210, 0, 4, 0.5),
      base,
      details: (b) => `<g transform="rotate(-8 140 210)">
        <rect x="98" y="154" width="88" height="112" rx="12" fill="${DEV}"/><circle cx="142" cy="160" r="1.6" fill="#55605A"/>
        <rect x="104" y="164" width="76" height="96" rx="6" fill="#F7F4EC"/>
        <rect x="104" y="164" width="76" height="16" rx="6" fill="#E3EBDA"/><rect x="110" y="169.5" width="24" height="5" rx="2.5" fill="${SUIT}"/><rect x="160" y="169.5" width="14" height="5" rx="2.5" fill="#9FB494"/>
        ${[0, 1, 2, 3].map((i) => { const y = 190 + i * 17, done = i < 2; return `<circle cx="114" cy="${y}" r="5" fill="${done ? SUIT : "#fff"}" stroke="${SUIT}" stroke-width="1.6"/>${done ? `<path d="M111.6 ${y}l1.8 1.8 3.2-3.6" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ""}<rect x="124" y="${y - 3}" width="${[44, 36, 40, 30][i]}" height="3.2" rx="1.6" fill="${done ? "#B7C2AC" : "#7E8C78"}"/><rect x="124" y="${y + 2}" width="${[26, 22, 28, 18][i]}" height="2.4" rx="1.2" fill="#D5DCCB"/>`; }).join("")}
      </g>${hands(b)}`,
      accent: () => ({ at: [116, 226], el: `<circle cx="116" cy="226" r="7" fill="${GOLD}" stroke="#B88A3A" stroke-width="1.4"/><path d="M112.6 226l2.4 2.4 4.4-4.8" stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` }), // the next tick
    },
    approve: { // no surprises: it asks first, you approve
      body: pose(96, 252, 190, 178, -3, -6, 0.7),
      base,
      details: (b) => `<g>
        <rect x="186" y="112" width="104" height="74" rx="12" fill="#fff" stroke="#D5DCCB" stroke-width="1.5"/>
        <circle cx="202" cy="128" r="7" fill="${SUIT}"/><path d="M198.5 128.5l2.4 2.4 4.6-5" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        <rect x="214" y="122" width="44" height="4" rx="2" fill="${SUIT}"/><rect x="214" y="130" width="30" height="3" rx="1.5" fill="#9FB494"/>
        <rect x="196" y="142" width="84" height="3" rx="1.5" fill="#C9D6BE"/><rect x="196" y="149" width="64" height="3" rx="1.5" fill="#C9D6BE"/>
        <rect x="196" y="160" width="44" height="16" rx="8" fill="${SUIT}"/><rect x="204" y="166.5" width="28" height="3" rx="1.5" fill="#E9F0E1"/>
        <rect x="246" y="160" width="34" height="16" rx="8" fill="#fff" stroke="#9FB494" stroke-width="1.4"/><rect x="254" y="166.5" width="18" height="3" rx="1.5" fill="#7E8C78"/>
      </g>${hands(b)}`,
      accent: () => ({ at: [218, 168], el: `<circle cx="218" cy="168" r="9" fill="${GOLD}" stroke="#B88A3A" stroke-width="1.4"/><path d="M213.6 168l3 3 5.4-6" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` }), // your OK, tapped
    },
    gear: { // set up in three steps: being set up for your business
      body: pose(96, 152, 166, 150, 0, 0, 0.6),
      base,
      details: (b) => `<g transform="translate(131 140)">${(() => {
        let d = "";
        const N = 10, R1 = 30, R2 = 39;
        for (let i = 0; i < N; i++) {
          const a0 = (i / N) * Math.PI * 2, w = Math.PI / N * 0.55;
          const p = (r, a) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
          d += `${i ? "L" : "M"}${p(R1, a0 - w * 1.4)}L${p(R2, a0 - w)}L${p(R2, a0 + w)}L${p(R1, a0 + w * 1.4)}`;
        }
        return `<path d="${d}Z" fill="${DEV}"/><circle r="30" fill="${DEV}"/><circle r="20" fill="#3E4A42"/><circle r="11" fill="#F7F4EC"/><path d="M-26 -12a28 28 0 0 1 20 -16" stroke="#55605A" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      })()}</g>${hands(b)}`,
      accent: () => ({ at: [131, 140], el: spark(131, 140, 0.62) }), // the spark at the heart of the setup
    },
    clipboard: { // what your setup includes: everything on the list
      body: pose(100, 248, 168, 240, 0, 3, 0.5),
      base,
      details: (b) => `<g transform="rotate(5 132 210)">
        <rect x="96" y="152" width="74" height="100" rx="8" fill="#A9814F"/><rect x="96" y="152" width="74" height="100" rx="8" fill="none" stroke="#8A6A48" stroke-width="2"/>
        <rect x="102" y="162" width="62" height="84" rx="3" fill="#fff"/>
        <rect x="118" y="146" width="30" height="14" rx="4" fill="#B9BDB8" stroke="#7E837F" stroke-width="1.5"/><circle cx="133" cy="150" r="2.4" fill="#7E837F"/>
        ${[0, 1, 2, 3].map((i) => { const y = 176 + i * 16, done = i < 3; return `<rect x="108" y="${y - 4}" width="8" height="8" rx="2" fill="${done ? SUIT : "#fff"}" stroke="${SUIT}" stroke-width="1.4"/>${done ? `<path d="M109.8 ${y}l1.8 1.8 3-3.4" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round"/>` : ""}<rect x="121" y="${y - 2}" width="${[34, 28, 32, 24][i]}" height="3.2" rx="1.6" fill="#B7C2AC"/>`; }).join("")}
      </g>${hands(b)}`,
      accent: () => ({ at: [156, 232], el: `<path d="M156 220l4 8 9 1-6.5 6 1.6 9-8.1-4.4-8.1 4.4 1.6-9-6.5-6 9-1z" fill="${GOLD}" stroke="#B88A3A" stroke-width="1.2"/>` }), // a gold star sticker
    },
    heart: { // from the people it works for
      body: pose(122, 198, 142, 198, 0, -5, 1),
      base,
      details: () => ``,
      accent: () => ({ at: [132, 176], el: `<path d="M132 196c-16-11-24-19-24-29a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 10-8 18-24 29z" fill="${GOLD}" stroke="#B88A3A" stroke-width="1.5"/>` }), // a heart held to the chest
    },
    wave: { // create your own: waving you in
      body: pose(92, 250, 200, 66, -2, -6, 1),
      base,
      accent: () => ({ at: [232, 60], el: spark(232, 60) + `<circle cx="252" cy="96" r="5" fill="${GOLD}"/>` }),
    },
    bye: { // the footer: a small wave, click to go back to the top
      body: pose(92, 250, 196, 82, -1, -4, 0.8),
      base,
      accent: () => ({ at: [226, 76], el: spark(226, 76, 0.8) }),
    },
  };

  // ---- getting around: witty moves going down, a balloon going up ----
  const travel = {
    down: ["fall"],
    up: "balloon",
    tau: 0.38,
    pose: {
      fall: pose(70, 96, 190, 104, 0, -8, 1),
      balloon: pose(96, 252, 188, 88, -2, -6, 1),
    },
    overlay: (v) => {
      if (v === "fall") return `<g class="dx-streaks" stroke="${GOLD}" stroke-width="5" stroke-linecap="round"><path d="M60 0v-46"/><path d="M130 -24v-56"/><path d="M200 0v-46"/></g>`;
      if (v === "balloon") return `<g class="dx-balloon"><path d="M188 88C200 50 196 20 208 -6" stroke="#8A6A48" stroke-width="2" fill="none"/><ellipse cx="212" cy="-50" rx="38" ry="46" fill="${GOLD}" stroke="#B88A3A" stroke-width="3"/><path d="M198 -76q-10 12-8 28" stroke="#FFF6DA" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M206 -3l6-2 6 2-6 4z" fill="#B88A3A"/></g>`;
      return "";
    },
  };
  const L = (a, b, k) => a + (b - a) * k;
  Focus({
    viewBox: [-80, 20, 420, 470],
    forms,
    className: "dx-focus",
    travel,
    label: "Your AI employee. Back to the top",
    mix: (a, b, k) => ({ lx: L(a.lx, b.lx, k), ly: L(a.ly, b.ly, k), rx: L(a.rx, b.rx, k), ry: L(a.ry, b.ry, k), lean: L(a.lean, b.lean, k), tilt: L(a.tilt, b.tilt, k), smile: L(a.smile, b.smile, k) }),
    dot: `<circle r="7" fill="${GOLD}" stroke="#B88A3A" stroke-width="1.5"/>`,
    css: `.dx-focus svg{filter:drop-shadow(0 0 1.6px rgba(255,253,246,.95)) drop-shadow(0 16px 12px rgba(31,42,36,.14))}.dx-focus.docked{background:#FBF8F1}
      .dx-legL{transform-box:view-box;transform-origin:106px 270px}.dx-legR{transform-box:view-box;transform-origin:154px 270px}
      /* falling: arms up, legs kicking, a little wobble, streaks rushing past */
      .v-fall svg{animation:dx-wob .32s ease-in-out infinite alternate}
      .v-fall .dx-legL{animation:dx-kick .22s ease-in-out infinite alternate}.v-fall .dx-legR{animation:dx-kick .22s ease-in-out infinite alternate-reverse}
      @keyframes dx-wob{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
      @keyframes dx-kick{from{transform:rotate(-18deg)}to{transform:rotate(18deg)}}
      .dx-streaks path{animation:dx-rush .3s linear infinite}.dx-streaks path:nth-child(2){animation-delay:.1s}.dx-streaks path:nth-child(3){animation-delay:.2s}
      @keyframes dx-rush{from{transform:translateY(30px);opacity:0}40%{opacity:1}to{transform:translateY(-30px);opacity:0}}
      .v-balloon .dx-legL{animation:dx-dangle 1.2s ease-in-out infinite alternate}.v-balloon .dx-legR{animation:dx-dangle 1.2s ease-in-out infinite alternate-reverse}
      @keyframes dx-sway{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
      @keyframes dx-dangle{from{transform:rotate(-7deg)}to{transform:rotate(9deg)}}
      /* floating up under a gold balloon */
      .v-balloon svg{animation:dx-sway 2.4s ease-in-out infinite}
      .dx-balloon{transform-box:fill-box;transform-origin:50% 100%;animation:dx-tug 1.2s ease-in-out infinite alternate}
      @keyframes dx-tug{to{transform:rotate(4deg)}}
      .f-trav>*{animation-fill-mode:both}
      .trav .f-trav{animation:dx-in .3s ease both}@keyframes dx-in{from{opacity:0}}`,
  });
})();
