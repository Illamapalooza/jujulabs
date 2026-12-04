import { socials } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t-2 border-[#2d4537] bg-[#13211a]/90 px-4 py-8 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-5xl space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/raftel/sprites/mudkip.png"
              alt=""
              width={28}
              height={23}
              className="pixelated"
            />
            <p className="font-mono text-xs text-[#a8bfb1]">
              &copy; {new Date().getFullYear()} RAFTEL TOWN · jujulabs engineering studio
            </p>
          </div>

          <a
            href={`mailto:${socials.email}?subject=Project%20Inquiry`}
            className="font-mono text-xs text-[#f0c048] transition-colors hover:underline"
          >
            {socials.email}
          </a>
        </div>

        <p className="border-t border-[#2d4537]/70 pt-4 font-mono text-[11px] leading-relaxed text-[#7fa08c]">
          Art &amp; Audio Disclaimer: Pokémon, character names, sprites, tilesets,
          and music are trademarks and copyrights of Nintendo, Game Freak, and
          Creatures Inc. Used purely as a personal, non-commercial fan tribute for
          this portfolio&apos;s theme — jujulabs is not affiliated with, sponsored,
          or endorsed by Nintendo or The Pokémon Company.
        </p>
      </div>
    </footer>
  );
}
