import type { CredentialItem, EducationItem } from '../types/portfolio';

interface CredentialsSectionProps {
  education: EducationItem;
  credentials: CredentialItem[];
}

export function CredentialsSection({
  education,
  credentials,
}: CredentialsSectionProps) {
  return (
    <section
      id="credentials"
      className="scroll-mt-16 border-y border-[#1E2937] bg-[#0D1219] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#38BDF8]">04. Education</p>
            <h2 className="font-display mt-2 text-[clamp(1.75rem,3vw,2.35rem)] font-semibold tracking-[-0.025em] text-[#F1F5F9]">
              Academic foundation
            </h2>

            <div className="mt-8 rounded-2xl border border-[#1E2937] bg-[#10151C] p-6 sm:p-7">
              <p className="text-xs text-[#9AA7B8]">
                {education.shortName}
                <span aria-hidden="true" className="mx-2 text-[#3A4758]">
                  ·
                </span>
                {education.level}
                <span aria-hidden="true" className="mx-2 text-[#3A4758]">
                  ·
                </span>
                <span className="font-mono tabular-nums">
                  Class of {education.expectedGraduation}
                </span>
              </p>

              <h3 className="font-display mt-3 text-2xl font-semibold text-[#F1F5F9]">
                {education.degree}
              </h3>
              <p className="mt-1.5 text-sm text-[#CBD5E1]">
                {education.institution}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-[#1E2937] pt-5 text-sm text-[#B4C0CF]">
                {education.focusAreas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#38BDF8]">
              Certifications & Achievements
            </p>
            <h2 className="font-display mt-2 text-[clamp(1.75rem,3vw,2.35rem)] font-semibold tracking-[-0.025em] text-[#F1F5F9]">
              Verified learning & practice
            </h2>

            <div className="mt-8 divide-y divide-[#1E2937] border-y border-[#1E2937]">
              {credentials.map((item) => (
                <article key={item.id} className="py-6">
                  <p className="text-xs text-[#9AA7B8]">
                    <span className="text-[#38BDF8]">{item.type}</span>
                    <span aria-hidden="true" className="mx-2 text-[#3A4758]">
                      ·
                    </span>
                    <span>{item.issuer}</span>
                  </p>
                  <h3 className="font-display mt-2 text-xl font-semibold text-[#F1F5F9]">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#B4C0CF]">
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
