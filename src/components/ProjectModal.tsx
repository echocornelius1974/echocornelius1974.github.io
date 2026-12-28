import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function ProjectModal({
  project,
  onClose,
  onNavigate,
}: ProjectModalProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate('next');
      if (event.key === 'ArrowLeft') onNavigate('prev');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#243142] bg-[#0D1219] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#1E2937] bg-[#10151C] px-6 py-4">
          <p className="text-xs text-[#9AA7B8]">
            <span className="text-[#38BDF8]">{project.status}</span>
            <span aria-hidden="true" className="mx-2 text-[#3A4758]">
              ·
            </span>
            <span>{project.category}</span>
            <span aria-hidden="true" className="mx-2 text-[#3A4758]">
              ·
            </span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </p>
          <button
            type="button"
            aria-label="Close project brief"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#CBD5E1] transition-colors hover:bg-[#1B2432] hover:text-[#F1F5F9]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-8 sm:px-8">
          <div className="max-w-2xl">
            <h2
              id="project-modal-title"
              className="font-display text-3xl font-semibold tracking-tight text-[#F1F5F9] sm:text-4xl"
            >
              {project.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B4C0CF]">
              {project.summary}
            </p>
            <p className="mt-3 text-xs text-[#9AA7B8]">
              Role: <span className="text-[#F1F5F9]">{project.role}</span>
            </p>
          </div>

          <div className="mt-7 overflow-hidden rounded-xl border border-[#1E2937] bg-[#151C26]">
            {imageFailed ? (
              <div className="flex aspect-[16/9] max-h-[340px] w-full flex-col items-center justify-center p-8 text-center">
                <p className="font-display text-xl text-[#F1F5F9]">{project.title}</p>
              </div>
            ) : (
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="aspect-[16/9] max-h-[340px] w-full object-cover"
              />
            )}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div>
              <h3 className="font-display text-sm font-semibold text-[#F1F5F9]">
                Problem
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B4C0CF]">
                {project.problem}
              </p>
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold text-[#F1F5F9]">
                Approach
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B4C0CF]">
                {project.approach}
              </p>
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold text-[#F1F5F9]">
                Outcome
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B4C0CF]">
                {project.outcome}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-[#1E2937] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[#9AA7B8]">
              Tools: <span className="text-[#E2E8F0]">{project.tools.join(' · ')}</span>
            </p>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#08111A] transition-colors hover:bg-[#7DD3FC]"
                >
                  {project.repoLabel ?? 'View repository'}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#2A3748] bg-[#10151C] px-4 py-2 text-xs font-medium text-[#F1F5F9] transition-colors hover:border-[#38BDF8]"
                >
                  {project.demoLabel ?? 'Live demo'}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#1E2937] bg-[#10151C] px-6 py-3.5">
          <button
            type="button"
            onClick={() => onNavigate('prev')}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-[#1B2432] hover:text-[#F1F5F9]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Previous project
          </button>
          <button
            type="button"
            onClick={() => onNavigate('next')}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-[#1B2432] hover:text-[#F1F5F9]"
          >
            Next project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
