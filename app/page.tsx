import Link from "next/link";
import { CubeIcon, Wordmark } from "@/components/brand";
import { clients, services, socials } from "@/lib/data";
import s from "@/components/studio.module.css";
import { RaftelConsole } from "@/components/raftel-console";
import { IntroCurtain } from "@/components/intro-curtain";
import { ServicesCube, TwoJs } from "@/components/home-blocks";

const mail = `mailto:${socials.email}?subject=Project%20inquiry`;

function HeroCube() {
  return (
    <svg viewBox="0 0 64 64" className={s.cubeSvg} data-intro-target aria-hidden="true">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path className={s.edge} pathLength={100} d="M32 13 49 23 32 33 15 23Z" stroke="#3A2A12" strokeWidth="1.6" fill="#F4E2A1" />
        <path className={s.edge} pathLength={100} d="M15 23V44" stroke="#3A2A12" strokeWidth="1.6" />
        <path className={s.edgeJ} pathLength={100} d="M32 33V54L15 44" stroke="#3A2A12" strokeWidth="3.6" />
        <path className={s.edgeJ} pathLength={100} d="M49 23V44L32 54" stroke="#3A2A12" strokeWidth="3.6" />
      </g>
      <circle className={s.dot1} cx="32" cy="25.4" r="2.8" fill="#3A2A12" />
      <circle className={s.dot2} cx="49" cy="15.4" r="2.8" fill="#E0B94A" stroke="#3A2A12" strokeWidth="1.2" />
    </svg>
  );
}

/** A small cube glyph with one of its two dots lit: "in" for the inside dot, "out" for the outside dot. */
function DotGlyph({ lit }: { lit: "in" | "out" }) {
  return (
    <svg viewBox="10 9 44 48" width="26" height="28" aria-hidden="true" className={s.glyph}>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
        <path d="M32 13 49 23 32 33 15 23Z M15 23V44 M32 33V54L15 44 M49 23V44L32 54" />
      </g>
      <circle cx="32" cy="25.4" r="4" fill={lit === "in" ? "#E0B94A" : "currentColor"} opacity={lit === "in" ? 1 : 0.25} />
      <circle cx="49" cy="15.4" r="4" fill={lit === "out" ? "#E0B94A" : "currentColor"} opacity={lit === "out" ? 1 : 0.25} />
    </svg>
  );
}

const roleText = (role: string) => role.split(" · ").join(", ");

export default function StudioHome() {
  return (
    <div className={s.page} id="top">
      <IntroCurtain />
      <header className={s.header}>
        <div className={`${s.wrap} ${s.headerInner}`}>
          <Link href="/" className={s.brandLink} aria-label="jujulabs home">
            <CubeIcon size={34} />
            <Wordmark />
          </Link>
          <nav className={s.links} aria-label="Main">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#lab">Lab</a>
            <a href="#name">The name</a>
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
          <div className={s.heroCopy}>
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
            <a href="#work" className={`${s.note} ${s.noteIn}`}>
              <strong>Inside the box</strong>
              The discipline to build things that hold up: tested, reviewed and kept running long after launch.
            </a>
            <a href="#lab" className={`${s.note} ${s.noteOut}`}>
              <strong>Outside the box</strong>
              The creativity to think past the obvious and search out solutions nobody has tried yet.
            </a>
            <svg className={s.leaders} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M50 41 L50 30 L16 24" pathLength={100} />
              <path d="M69.5 30 L82 18 L82 9" pathLength={100} />
            </svg>
          </div>
        </section>

        <section id="work" className={`${s.section} ${s.work}`}>
          <div className={s.wrap}>
            <p className={s.tag}><DotGlyph lit="in" />Inside the box</p>
            <h2 className={s.h2}>Systems running in production today.</h2>
            <p className={s.sub}>
              Long-term engagements where I lead the engineering, not one-off builds. Tested, reviewed, deployed
              every week and still standing.
            </p>
            <div className={s.blocks}>
              {clients.map((c, i) => (
                <article key={c.name} className={s.block}>
                  <div className={s.blockTop}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.logo} alt={c.logoAlt} />
                    <span className={s.blockNo}>{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{c.name}</h3>
                  <p className={s.role}>{roleText(c.role)}</p>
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
            <h2 className={s.h2}>Three faces of one block.</h2>
            <p className={s.sub}>The three kinds of work I do, usually built together into one product.</p>
            <ServicesCube services={services} />
          </div>
        </section>

        <section id="lab" className={`${s.section} ${s.lab}`}>
          <div className={s.wrap}>
            <p className={s.tag}><DotGlyph lit="out" />Outside the box</p>
            <h2 className={s.h2}>Products from the lab.</h2>
            <p className={s.sub}>Things I run myself, built on the same stack I use for clients. Each one started as an experiment.</p>
            <div className={s.labField}>
              <div className={s.dashBox} aria-hidden="true">
                <span>the box</span>
              </div>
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

        <section id="name" className={`${s.section} ${s.story}`}>
          <div className={`${s.wrap} ${s.storyInner}`}>
            <TwoJs />
            <div>
              <h2 className={s.h2}>Dream outside the box. Build inside it.</h2>
              <p className={s.storyLede}>
                The ju-ju in jujulabs is me: Julius, the second. Two j&apos;s for Julius II, and in the mark they are
                the two edges the whole cube stands on. The studio is personal, and so is everything it ships.
              </p>
              <dl className={s.meanings}>
                <div>
                  <dt>One dot inside, one outside</dt>
                  <dd>The discipline to build software that holds up, and the creativity to look past the obvious until the right solution turns up.</dd>
                </div>
                <div>
                  <dt>An open cube</dt>
                  <dd>No hidden edges. You see how your product is made: the code, the decisions and the progress, every week.</dd>
                </div>
                <div>
                  <dt>Simple, solid pieces</dt>
                  <dd>Products made of blocks that fit together, so the next feature has something to stand on.</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section id="contact" className={s.section}>
          <div className={s.wrap}>
            <div className={s.contactBlock}>
              <div>
                <h2 className={s.h2}>Have something to build?</h2>
                <p>
                  Tell me what your team is trying to get done, and we&apos;ll work out the smallest version worth
                  building first.
                </p>
                <a href={mail} className={s.btnButter}>Email {socials.email}</a>
              </div>
              <div className={s.contactLinks}>
                <a href={socials.linkedin}>LinkedIn</a>
                <a href={socials.github}>GitHub</a>
                <a href="#raftel" data-open-raftel>Raftel Town</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.wrap}>
          <div className={s.bigMark}>
            <Wordmark />
          </div>
          <div className={s.footerInner}>
            <span>Dream outside the box. Build inside it.</span>
            <span>© 2026 jujulabs. Cagayan de Oro, Philippines.</span>
          </div>
        </div>
      </footer>
      <RaftelConsole />
    </div>
  );
}
