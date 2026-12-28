import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { WritingNote } from '../types/portfolio';

interface WritingModalProps {
  note: WritingNote | null;
  onClose: () => void;
}

export function WritingModal({ note, onClose }: WritingModalProps) {
  useEffect(() => {
    if (!note) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [note, onClose]);

  if (!note) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="writing-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
      onClick={onClose}
    >
      <article
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#243142] bg-[#0D1219] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#1E2937] bg-[#10151C] px-6 py-4">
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
          <button
            type="button"
            aria-label="Close write-up"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#CBD5E1] transition-colors hover:bg-[#1B2432] hover:text-[#F1F5F9]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-9 sm:px-10">
          <h2
            id="writing-modal-title"
            className="font-serif text-3xl font-medium leading-tight tracking-tight text-[#F1F5F9] sm:text-4xl"
          >
            {note.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#9AA7B8]">
            {note.excerpt}
          </p>

          <div className="mt-8 space-y-5 border-t border-[#1E2937] pt-8 text-[15px] leading-[1.78] text-[#CBD5E1]">
            {note.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
