import type { SkillGroup } from '../types/portfolio';

interface SkillsSectionProps {
  skillGroups: SkillGroup[];
}

export function SkillsSection({ skillGroups }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="scroll-mt-16 border-y border-[#1E2937] bg-[#0D1219] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs text-[#38BDF8]">02. Technical Skills</p>
            <h2 className="font-display mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-[-0.025em] text-[#F1F5F9]">
              Tools I work with confidently
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9AA7B8]">
            Focused strictly on languages, inspection tools, and workflow platforms I actively use and can discuss in depth.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#1E2937] pt-10 md:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.index}
              className="flex flex-col justify-between rounded-2xl border border-[#1E2937] bg-[#10151C] p-6 sm:p-7"
            >
              <div>
                <p className="font-mono text-sm text-[#38BDF8] tabular-nums">
                  {group.index}
                </p>
                <h3 className="font-display mt-3 text-xl font-semibold text-[#F1F5F9]">
                  {group.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9AA7B8]">
                  {group.description}
                </p>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-[#1E2937] pt-5 text-sm text-[#E2E8F0]">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
