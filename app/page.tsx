import Link from "next/link";
import { CubeIcon, Wordmark } from "@/components/brand";
import { clients, services, socials } from "@/lib/data";
import s from "@/components/studio.module.css";
import { RaftelConsole } from "@/components/raftel-console";

const mail = `mailto:${socials.email}?subject=Project%20inquiry`;

function HeroCube() {
  return (
    <svg viewBox="0 0 64 64" className={s.cubeSvg} aria-hidden="true">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path className={s.edge} pathLength={100} d="M32 13 49 23 32 33 15 23Z" stroke="#3A2A12" strokeWidth="1.6" fill="#F4E2A1" />
        <path className={s.edge} pathLength={100} d="M15 23V44" stroke="#3A2A12" strokeWidth="1.6" />
        <path className={s.edgeJ} pathLength={100} d="M32 33V54L15 44" stroke="#3A2A12" strokeWidth="3.6" />
        <path className={s.edgeJ} pathLength={100} d="M49 23V44L32 54" stroke="#3A2A12" strokeWidth="3.6" />
      </g>
      <circle className={s.dot1} cx="32" cy="25.4" r="2.6" fill="#3A2A12" />
      <circle className={s.dot2} cx="49" cy="15.4" r="2.8" fill="#E0B94A" stroke="#3A2A12" strokeWidth="1.2" />
    </svg>
  );
}

export default function StudioHome() {
  return (
    <div className={s.page} id="top">
      <header className={s.header}>
        <div className={`${s.wrap} ${s.headerInner}`}>
          <Link href="/" className={s.brandLink} aria-label="jujulabs home">
            <CubeIcon size={34} />
            <Wordmark />
          </Link>
          <nav className={s.links} aria-label="Main">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#products">Products</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className={s.actions}>
            <a href="#raftel" data-open-raftel className={s.btnGhost}>Raftel Town</a>
            <a href={mail} className={s.btn}>Start a project</a>
          </div>
        </div>
      </header>

      <main>
        <section className={`${s.wrap} ${s.hero}`}>
          <div>
            <p className={s.kicker}>A software studio in Cagayan de Oro, working with teams worldwide</p>
            <h1 className={s.h1}>Software that runs real businesses.</h1>
            <p className={s.lede}>
              jujulabs is the studio of Julius Baliling. I design, build and run web platforms, AI agents and
              automation for logistics, real estate, sales and retail teams, from the first sketch to production.
            </p>
            <div className={s.ctas}>
              <a href={mail} className={s.btn}>Start a project</a>
              <a href="#work" className={s.btnGhost}>See the work</a>
            </div>
            <div className={s.trusted}>
              <p>Building with</p>
              <div className={s.logos}>
                {clients.map((c) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={c.name} src={c.logo} alt={c.logoAlt} />
                ))}
              </div>
            </div>
          </div>
          <div className={s.cubeStage}>
            <HeroCube />
          </div>
        </section>

        <section id="work" className={`${s.section} ${s.work}`}>
          <div className={s.wrap}>
            <h2 className={s.h2}>Systems running in production today.</h2>
            <p className={s.sub}>Long-term engagements where I lead the engineering, not one-off builds.</p>
            <div className={s.cards}>
              {clients.map((c) => (
                <article key={c.name} className={s.card}>
                  <div className={s.cardTop}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.logo} alt={c.logoAlt} style={{ height: 36 }} />
                    <span className={s.role}>{c.role}</span>
                  </div>
                  <h3>{c.name}</h3>
                  <p>{c.description}</p>
                  <ul className={s.hl}>
                    {c.highlights.slice(0, 3).map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <div className={s.chips}>
                    {c.tech.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className={s.section}>
          <div className={s.wrap}>
            <h2 className={s.h2}>What I build.</h2>
            <p className={s.sub}>Three kinds of work, usually combined in one product.</p>
            <div className={s.services}>
              {services.map((sv) => (
                <div key={sv.title} className={s.service}>
                  <h3>{sv.title}</h3>
                  <p>{sv.description}</p>
                  <ul>
                    {sv.capabilities.map((cap) => (
                      <li key={cap}>{cap}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="products" className={s.section} style={{ paddingTop: 0 }}>
          <div className={s.wrap}>
            <h2 className={s.h2}>Products from the lab.</h2>
            <p className={s.sub}>Things I run myself, built on the same stack I use for clients.</p>
            <div className={s.products}>
              <Link href="/dexai" className={`${s.product} ${s.pDex}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/products/icons/dexai-icon.svg" alt="DexAI icon" width={56} height={56} className={s.pIcon} />
                <h3>DexAI</h3>
                <p>The platform for creating your own AI employee: name it, train it on your business and put it to work in WhatsApp, Telegram, Slack or Discord.</p>
                <span className={s.go}>See DexAI</span>
              </Link>
              <Link href="/pocketshop" className={`${s.product} ${s.pShop}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/products/icons/pocketshop-icon.svg" alt="PocketShop icon" width={56} height={56} className={`${s.pIcon} ${s.pixel}`} />
                <h3>PocketShop</h3>
                <p>A POS, an admin app and a storefront display for small cafés and shops, made in the shop&apos;s own brand.</p>
                <span className={s.go}>See PocketShop</span>
              </Link>
              <a href="#raftel" data-open-raftel className={`${s.product} ${s.pOs}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/raftel-town-preview.png" alt="" width={56} height={56} className={`${s.pIcon} ${s.pixel} ${s.pOsIcon}`} />
                <h3>Personal OS</h3>
                <p>The local-first operating system that runs my own days: logging, client triage, billing and background agents.</p>
                <span className={s.go}>Open Raftel Town</span>
              </a>
            </div>
          </div>
        </section>

        <section id="raftel" className={s.wrap} style={{ paddingBottom: 112 }}>
          <div className={s.town}>
            <div>
              <h2 className={s.h2}>Prefer to explore?</h2>
              <p>
                Raftel Town is the interactive face of the Personal OS I run every day, rebuilt as a walkable,
                Pokémon-style tour of my work. Open the console to boot it up and look around.
              </p>
              <a href="#raftel" data-open-raftel className={s.btnButter}>Open Raftel Town</a>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-open-raftel style={{ cursor: "pointer" }} src="/raftel-town-preview.png" alt="Raftel Town, a pixel-art town with the jujulabs studio buildings" className={s.townShot} />
          </div>
        </section>

        <section id="contact" className={s.section} style={{ paddingTop: 0 }}>
          <div className={`${s.wrap} ${s.contact}`}>
            <div>
              <h2 className={s.h2}>Have something to build?</h2>
              <p className={s.sub} style={{ marginBottom: 28 }}>
                Tell me what your team is trying to get done, and we&apos;ll work out the smallest version worth
                building first.
              </p>
              <a href={mail} className={s.btn}>Email {socials.email}</a>
            </div>
            <div className={s.contactLinks}>
              <a href={socials.linkedin}>LinkedIn</a>
              <a href={socials.github}>GitHub</a>
              <a href="#raftel" data-open-raftel>Raftel Town</a>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={`${s.wrap} ${s.footerInner}`}>
          <span className={s.brandLink} style={{ fontSize: 22 }}>
            <CubeIcon size={28} />
            <Wordmark />
          </span>
          <span>© 2026 jujulabs. Cagayan de Oro, Philippines.</span>
        </div>
      </footer>
      <RaftelConsole />
    </div>
  );
}
