import { ArrowUpRight } from 'lucide-react';
import type { WritingNote } from '../types/portfolio';

interface WritingSectionProps {
  notes: WritingNote[];
  onSelectNote: (note: WritingNote) => void;
}

export function WritingSection({ notes, onSelectNote }: WritingSectionProps) {
  return (
    <section
      id="writeups"
      className="scroll-mt-16 mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs text-[#38BDF8]">05. Write-ups & Lab Notes</p>
          <h2 className="font-display mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-[-0.025em] text-[#F1F5F9]">
            Lessons from labs & builds
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#9AA7B8]">
          Short reflections on packet analysis, phishing indicator design, and hackathon problem solving.
        </p>
      </div>

      <div className="mt-10 divide-y divide-[#1E2937] border-y border-[#1E2937]">
        {notes.map((note) => (
          <button
            key={note.id}
            type="button"
            onClick={() => onSelectNote(note)}
            className="group flex w-full flex-col gap-4 py-7 text-left transition-colors hover:bg-[#10151C] sm:flex-row sm:items-start sm:justify-between sm:px-4"
          >
            <div className="max-w-2xl">
              <p className="text-xs text-[#9AA7B8]">
                <span className="text-[#38BDF8]">{note.topic}</span>
                <span aria-hidden="true" className="mx-2 text-[#3A4758]">
                  ·
                </span>
                <span>{note.date}</span>
                <span aria-hidden="true" className="mx-2 text-[#3A4758]">
                  ·
                </span>
                <span>{note.readTime}</span>
              </p>
              <h3 className="font-serif mt-2 text-2xl font-medium tracking-tight text-[#F1F5F9] transition-colors group-hover:text-[#38BDF8]">
                {note.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B4C0CF]">
                {note.excerpt}
              </p>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#CBD5E1] transition-colors group-hover:text-[#38BDF8] sm:mt-6">
              Read write-up
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
