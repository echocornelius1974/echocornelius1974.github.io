import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeDivider } from './components/MarqueeDivider';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CredentialsSection } from './components/CredentialsSection';
import { WritingSection } from './components/WritingSection';
import { ContactFooter } from './components/ContactFooter';
import { ProjectModal } from './components/ProjectModal';
import { WritingModal } from './components/WritingModal';
import {
  ABOUT_CONTENT,
  CREDENTIALS,
  EDUCATION,
  INQUIRY_SCOPES,
  PORTFOLIO_PROFILE,
  PROJECT_FILTERS,
  PROJECTS,
  SKILL_GROUPS,
  WRITING_NOTES,
} from './data/portfolio';
import type { ProjectItem, WritingNote } from './types/portfolio';
import { getAdjacentProject } from './utils/portfolioLogic';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedNote, setSelectedNote] = useState<WritingNote | null>(null);

  const handleNavigateProject = (direction: 'prev' | 'next') => {
    if (!selectedProject) return;
    const nextProject = getAdjacentProject(PROJECTS, selectedProject.id, direction);
    if (nextProject) {
      setSelectedProject(nextProject);
    }
  };

  return (
    <div className="min-h-screen bg-[#090C10] text-[#F1F5F9]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#38BDF8] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#08111A]"
      >
        Skip to content
      </a>

      <Navbar brandName={PORTFOLIO_PROFILE.alias} />

      <main id="main-content">
        <HeroSection profile={PORTFOLIO_PROFILE} />
        <MarqueeDivider items={PORTFOLIO_PROFILE.marqueeItems} />
        <AboutSection about={ABOUT_CONTENT} />
        <SkillsSection skillGroups={SKILL_GROUPS} />
        <ProjectsSection
          projects={PROJECTS}
          filters={PROJECT_FILTERS}
          onSelectProject={setSelectedProject}
        />
        <CredentialsSection
          education={EDUCATION}
          credentials={CREDENTIALS}
        />
        <WritingSection
          notes={WRITING_NOTES}
          onSelectNote={setSelectedNote}
        />
      </main>

      <ContactFooter
        profile={PORTFOLIO_PROFILE}
        scopes={INQUIRY_SCOPES}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleNavigateProject}
      />

      <WritingModal
        note={selectedNote}
        onClose={() => setSelectedNote(null)}
      />
    </div>
  );
}
