interface MarqueeDividerProps {
  items: string[];
}

export function MarqueeDivider({ items }: MarqueeDividerProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="marquee-wrapper overflow-hidden border-b border-[#1E2937] bg-[#0B0F14] py-3.5"
    >
      <div className="marquee-track items-center gap-8 text-sm text-[#9AA7B8]">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-8 whitespace-nowrap"
          >
            <span className="font-serif italic text-[#CBD5E1]">{item}</span>
            <span className="text-[#334155]">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
