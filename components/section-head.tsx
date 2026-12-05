type SectionHeadProps = {
  label: string;
  title: string;
  lead?: string;
  sprite?: string;
};

export function SectionHead({ label, title, lead, sprite }: SectionHeadProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="raftel-frame-wood inline-flex px-1.5 py-1">
          <span className="raftel-wood-plate font-pixel px-2.5 py-1 text-[9px] tracking-wider uppercase sm:text-[10px]">
            {label}
          </span>
        </div>
        {sprite && (
          <img
            src={`/raftel/sprites/${sprite}.png`}
            alt=""
            width={40}
            height={32}
            className="pixelated sprite-float"
          />
        )}
      </div>

      <h2 className="display text-[1.85rem] text-[#1c1917] sm:text-[2.5rem]">
        {title}
      </h2>

      {lead && (
        <p className="max-w-2xl text-[0.95rem] leading-relaxed text-[#574b3d]">
          {lead}
        </p>
      )}
    </div>
  );
}
