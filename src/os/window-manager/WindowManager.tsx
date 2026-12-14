import React, { Suspense, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { SnapZone } from '@/shared/types/os';
import { DOCK_BOTTOM_RESERVE, MENU_BAR_HEIGHT, useOSStore } from '@/state/useOSStore';
import { AppLoadingSkeleton, renderAppContent } from '@/apps/appRegistry';
import { AppWindow } from '@/os/window-manager/AppWindow';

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
