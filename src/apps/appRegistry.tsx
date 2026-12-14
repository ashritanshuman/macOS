import React, { lazy } from 'react';
import { AppId } from '@/shared/types/os';

const FinderApp = lazy(() => import('@/apps/finder/FinderApp'));
const ProjectsApp = lazy(() => import('@/apps/projects/ProjectsApp'));
const SkillsApp = lazy(() => import('@/apps/skills/SkillsApp'));
const ExperienceApp = lazy(() => import('@/apps/experience/ExperienceApp'));
const ResumeApp = lazy(() => import('@/apps/resume/ResumeApp'));
const TerminalApp = lazy(() => import('@/apps/terminal/TerminalApp'));
const SafariApp = lazy(() => import('@/apps/safari/SafariApp'));
const ContactApp = lazy(() => import('@/apps/contact/ContactApp'));
const SystemSettingsApp = lazy(() => import('@/apps/settings/SystemSettingsApp'));
const TrashApp = lazy(() => import('@/apps/trash/TrashApp'));

export function renderAppContent(appId: AppId) {
  switch (appId) {
    case 'finder':
      return <FinderApp />;
    case 'projects':
      return <ProjectsApp />;
    case 'skills':
      return <SkillsApp />;
    case 'experience':
      return <ExperienceApp />;
    case 'resume':
      return <ResumeApp />;
    case 'terminal':
      return <TerminalApp />;
    case 'safari':
      return <SafariApp />;
    case 'mail':
      return <ContactApp />;
    case 'settings':
      return <SystemSettingsApp />;
    case 'trash':
      return <TrashApp />;
  }
}

export const AppLoadingSkeleton: React.FC = () => (
  <div className="flex h-full w-full flex-col gap-3 p-6">
    <div className="h-5 w-44 animate-pulse rounded-lg bg-[var(--surface-subtle)]" />
    <div className="h-24 w-full animate-pulse rounded-xl bg-[var(--surface-subtle)]" />
    <div className="grid grid-cols-2 gap-3">
      <div className="h-28 animate-pulse rounded-xl bg-[var(--surface-subtle)]" />
      <div className="h-28 animate-pulse rounded-xl bg-[var(--surface-subtle)]" />
    </div>
  </div>
);
