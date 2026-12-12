import React, { Suspense, lazy, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AppId, SnapZone } from '../../types/os';
import { DOCK_BOTTOM_RESERVE, MENU_BAR_HEIGHT, useOSStore } from '../../store/useOSStore';
import { AppWindow } from './AppWindow';

const FinderApp = lazy(() => import('../apps/FinderApp'));
const ProjectsApp = lazy(() => import('../apps/ProjectsApp'));
const SkillsApp = lazy(() => import('../apps/SkillsApp'));
const ExperienceApp = lazy(() => import('../apps/ExperienceApp'));
const ResumeApp = lazy(() => import('../apps/ResumeApp'));
const TerminalApp = lazy(() => import('../apps/TerminalApp'));
const SafariApp = lazy(() => import('../apps/SafariApp'));
const ContactApp = lazy(() => import('../apps/ContactApp'));
const SystemSettingsApp = lazy(() => import('../apps/SystemSettingsApp'));
const TrashApp = lazy(() => import('../apps/TrashApp'));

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

interface WindowManagerProps {
  reducedMotion: boolean;
}

export const WindowManager: React.FC<WindowManagerProps> = ({ reducedMotion }) => {
  const windows = useOSStore((s) => s.windows);
  const activeWindowId = useOSStore((s) => s.activeWindowId);
  const [snapPreview, setSnapPreview] = useState<SnapZone>(null);

  const openWindows = Object.values(windows).filter((w) => w.isOpen);

  return (
    <div className="pointer-events-none fixed inset-0 z-[20]">
      {/* Snap Zone Translucent Preview */}
      {snapPreview && (
        <div
          aria-hidden="true"
          style={{
            top: MENU_BAR_HEIGHT + 6,
            bottom: DOCK_BOTTOM_RESERVE + 6,
            left: snapPreview === 'right' ? 'calc(50% + 4px)' : 8,
            right: snapPreview === 'left' ? 'calc(50% + 4px)' : 8,
          }}
          className="fixed z-[15] rounded-2xl border-2 border-[var(--accent-color)] bg-[var(--accent-soft)] backdrop-blur-md transition-all duration-150"
        />
      )}

      <AnimatePresence>
        {openWindows.map((win) => (
          <AppWindow
            key={win.appId}
            win={win}
            isActive={activeWindowId === win.appId && !win.isMinimized}
            reducedMotion={reducedMotion}
            onSnapPreview={setSnapPreview}
          >
            <Suspense fallback={<AppLoadingSkeleton />}>
              {renderAppContent(win.appId)}
            </Suspense>
          </AppWindow>
        ))}
      </AnimatePresence>
    </div>
  );
};
