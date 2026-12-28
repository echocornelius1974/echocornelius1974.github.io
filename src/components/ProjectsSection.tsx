import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import type { ProjectFilter, ProjectItem } from '../types/portfolio';
import { filterProjects } from '../utils/portfolioLogic';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  filters: ProjectFilter[];
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({
  projects,
  filters,
  onSelectProject,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(
    () => filterProjects(projects, activeFilter, searchQuery),
    [projects, activeFilter, searchQuery]
  );

  const handleReset = () => {
    setActiveFilter('All');
    setSearchQuery('');
  };

  return (
    <section
      id="projects"
      className="scroll-mt-16 mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs text-[#38BDF8]">03. Projects</p>
          <h2 className="font-display mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-[-0.025em] text-[#F1F5F9]">
            Security tools in active build
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#9AA7B8]">
          Open any project to inspect the problem, my role, tools used, and current outcome.
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-4 border-b border-[#1E2937] pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter projects by status"
          className="inline-flex w-fit items-center gap-1 rounded-xl bg-[#11161E] p-1 border border-[#1E2937]"
        >
          {filters.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveFilter(filter)}
                className={`min-h-[38px] whitespace-nowrap shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                  active
                    ? 'bg-[#1D2735] text-[#F1F5F9]'
                    : 'text-[#9AA7B8] hover:text-[#F1F5F9]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <label htmlFor="project-search" className="sr-only">
            Search projects
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7B8B9E]"
            aria-hidden="true"
          />
          <input
            id="project-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search projects or tools..."
            className="min-h-[42px] w-full rounded-lg border border-[#1E2937] bg-[#10151C] py-2 pl-10 pr-9 text-sm text-[#F1F5F9] placeholder:text-[#6E7D90] focus:border-[#38BDF8] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearchQuery('')}
              className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#9AA7B8] hover:bg-[#1A222E] hover:text-[#F1F5F9]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-[#8A98A9]">
        <p data-testid="project-count" className="tabular-nums">
          Showing {filteredProjects.length} of {projects.length} projects
        </p>
        {(activeFilter !== 'All' || searchQuery.trim()) && (
          <button
            type="button"
            onClick={handleReset}
            className="font-medium text-[#38BDF8] hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#1E2937] bg-[#10151C] px-6 py-16 text-center">
          <p className="font-serif text-xl text-[#F1F5F9]">No matching projects found</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#9AA7B8]">
            Try clearing your search term or switching back to all projects.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-6 inline-flex min-h-[42px] items-center rounded-lg bg-[#38BDF8] px-5 py-2 text-sm font-semibold text-[#08111A] transition-colors hover:bg-[#7DD3FC]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div
          data-testid="project-grid"
          className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2"
        >
          {filteredProjects.map((project) => {
            const imgFailed = failedImages[project.id];
            return (
              <article
                key={project.id}
                data-testid="project-card"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#1E2937] bg-[#10151C] transition-colors duration-200 hover:border-[#38BDF8]/70"
              >
                <button
                  type="button"
                  aria-label={`Read details for ${project.title} — ${project.status}`}
                  onClick={() => onSelectProject(project)}
                  className="flex flex-1 flex-col text-left focus-visible:outline-offset-[-2px]"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#151C26]">
                    {imgFailed ? (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#131C28] to-[#0B0F14] p-6 text-center">
                        <span className="font-display text-xl font-semibold text-[#F1F5F9]">
                          {project.title}
                        </span>
                        <span className="mt-1 text-xs text-[#9AA7B8]">
                          {project.category}
                        </span>
                      </div>
                    ) : (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [project.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-4 text-xs text-[#9AA7B8]">
                        <span>
                          <span>{project.status}</span>
                          <span aria-hidden="true" className="mx-2 text-[#3A4758]">
                            ·
                          </span>
                          <span>{project.category}</span>
                          <span aria-hidden="true" className="mx-2 text-[#3A4758]">
                            ·
                          </span>
                          <span className="font-mono tabular-nums">{project.year}</span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#9AA7B8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#38BDF8]"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="font-display mt-3 text-2xl font-semibold text-[#F1F5F9] transition-colors group-hover:text-[#38BDF8]">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#B4C0CF]">
                        {project.summary}
                      </p>

                      <p className="mt-4 text-xs text-[#8A98A9]">
                        Role: <span className="text-[#CBD5E1]">{project.role}</span>
                      </p>
                    </div>

                    <p className="mt-5 border-t border-[#1E2937] pt-4 text-xs text-[#9AA7B8]">
                      {project.tools.slice(0, 4).join(' · ')}
                    </p>
                  </div>
                </button>

                {(project.repoUrl || project.demoUrl) && (
                  <div className="flex items-center gap-5 border-t border-[#1E2937] bg-[#0D1219] px-6 py-3.5 text-xs font-medium sm:px-7">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-[#F1F5F9] transition-colors hover:text-[#38BDF8]"
                    >
                      Project brief
                    </button>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[#9AA7B8] transition-colors hover:text-[#38BDF8]"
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
                        className="inline-flex items-center gap-1 text-[#9AA7B8] transition-colors hover:text-[#38BDF8]"
                      >
                        {project.demoLabel ?? 'Live demo'}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
