import type { AboutContent } from '../types/portfolio';

interface AboutSectionProps {
  about: AboutContent;
}

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-16 mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs text-[#38BDF8]">{about.indexLabel}</p>
          <h2 className="font-display mt-3 text-[clamp(2rem,3.4vw,2.75rem)] font-semibold tracking-[-0.025em] text-[#F1F5F9]">
            {about.heading}
          </h2>
          <p className="font-serif mt-4 text-xl leading-snug text-[#CBD5E1]">
            {about.subheading}
          </p>
        </div>

        <div className="lg:col-span-7">
          <p className="font-display text-lg font-medium text-[#38BDF8]">
            {about.leadStatement}
          </p>
          <div className="mt-5 space-y-5 text-[15px] leading-[1.78] text-[#B4C0CF] sm:text-base">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-6 border-t border-[#1E2937] pt-5 text-sm leading-relaxed text-[#CBD5E1]">
            {about.seekingNote}
          </p>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#1E2937] pt-10 md:grid-cols-3 md:gap-8">
        {about.pillars.map((pillar) => (
          <div key={pillar.label} className="space-y-2">
            <p className="text-xs font-medium text-[#8A98A9]">{pillar.label}</p>
            <h3 className="font-display text-xl font-semibold text-[#F1F5F9]">
              {pillar.title}
            </h3>
            <p className="text-sm text-[#9AA7B8]">{pillar.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
