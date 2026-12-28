import { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import type { PortfolioProfile } from '../types/portfolio';

interface HeroSectionProps {
  profile: PortfolioProfile;
}

export function HeroSection({ profile }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#1E2B3D] bg-[#070D17]"
    >
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-16 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="fade-in-up flex flex-col justify-center lg:col-span-7">
            <div className="relative inline-flex w-fit items-center">
              <span
                aria-hidden="true"
                className="echo-ring pointer-events-none absolute -left-3 -top-3 h-20 w-20 rounded-full border border-[#22D3EE]/35"
              />
              <span
                aria-hidden="true"
                className="echo-ring-delayed pointer-events-none absolute -left-3 -top-3 h-20 w-20 rounded-full border border-[#22D3EE]/25"
              />
              <span
                aria-hidden="true"
                className="echo-ring-late pointer-events-none absolute -left-3 -top-3 h-20 w-20 rounded-full border border-[#22D3EE]/15"
              />

              <div className="relative z-10 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-display text-2xl font-semibold tracking-tight text-[#22D3EE] sm:text-3xl">
                  {profile.alias}
                </span>
                <span aria-hidden="true" className="text-[#364963]">
                  ·
                </span>
                <span className="font-mono text-xs text-[#B2C0D1]">
                  {profile.roleLine}
                </span>
              </div>
            </div>

            <h1 className="font-display mt-8 max-w-2xl text-[clamp(2.55rem,5.2vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F3F6FA]">
              {profile.headline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.72] text-[#C2CEDC] sm:text-[17px]">
              {profile.intro}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#22D3EE] px-6 py-2.5 text-sm font-semibold text-[#041018] transition-colors hover:bg-[#67E8F9] whitespace-nowrap shrink-0"
              >
                Contact me
              </a>

              <a
                href="#projects"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#2A3B52] bg-[#0E1726] px-6 py-2.5 text-sm font-medium text-[#F3F6FA] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE] whitespace-nowrap shrink-0"
              >
                View projects
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="fade-in-up flex flex-col justify-center lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#1E2B3D] bg-[#0E1726] lg:aspect-auto lg:min-h-[380px]">
              {imageFailed ? (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#0E1726] p-8 text-center">
                  <p className="font-display text-2xl font-semibold text-[#F3F6FA]">
                    {profile.alias}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#B2C0D1]">
                    {profile.heroCaption}
                  </p>
                </div>
              ) : (
                <img
                  src={profile.heroImage}
                  alt={profile.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              )}
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-xs text-[#9FB0C4]">
              <span>{profile.fullName}</span>
              <span>{profile.heroCaption}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
