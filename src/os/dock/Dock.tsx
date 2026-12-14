import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { AppId, ViewportMode } from '@/shared/types/os';
import { APP_DEFINITIONS, DOCK_APP_ORDER, useOSStore } from '@/state/useOSStore';
import { setDockIconElement } from '@/os/dock/dockRegistry';
import { AppIcon } from '@/os/dock/AppIcons';

interface DockProps {
  viewportMode: ViewportMode;
  darkDesktopInk: boolean;
  reducedMotion: boolean;
}

export const Dock: React.FC<DockProps> = ({ viewportMode, darkDesktopInk, reducedMotion }) => {
  const windows = useOSStore((s) => s.windows);
  const activeWindowId = useOSStore((s) => s.activeWindowId);
  const bouncingAppId = useOSStore((s) => s.bouncingAppId);
  const settings = useOSStore((s) => s.settings);
  const trashHasItems = useOSStore((s) => s.trashItems.length > 0);

  const openApp = useOSStore((s) => s.openApp);
  const minimizeWindow = useOSStore((s) => s.minimizeWindow);
  const closeWindow = useOSStore((s) => s.closeWindow);
  const openContextMenu = useOSStore((s) => s.openContextMenu);

  const [mouseX, setMouseX] = useState<number | null>(null);
  const [hoveredApp, setHoveredApp] = useState<AppId | null>(null);
  const [autoHideRevealed, setAutoHideRevealed] = useState(false);

  const itemRefs = useRef<Partial<Record<AppId, HTMLButtonElement | null>>>({});

  useEffect(() => {
    DOCK_APP_ORDER.forEach((appId) => {
      setDockIconElement(appId, itemRefs.current[appId] ?? null);
    });
  }, []);

  const baseSize =
    viewportMode === 'tablet'
      ? Math.min(44, settings.dockSize)
      : settings.dockSize;

  const magnificationActive =
    settings.dockMagnification && !reducedMotion && viewportMode === 'desktop';

  const getItemScale = (appId: AppId): number => {
    if (!magnificationActive || mouseX === null) return 1;
    const el = itemRefs.current[appId];
    if (!el) return 1;
    const rect = el.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const distance = Math.abs(mouseX - center);
    const radius = 140;
    if (distance >= radius) return 1;
    const normalized = Math.cos((distance / radius) * (Math.PI / 2));
    return 1 + 0.52 * Math.pow(normalized, 1.45);
  };

  const handleDockClick = (appId: AppId) => {
    const win = windows[appId];
    if (win.isOpen && !win.isMinimized && activeWindowId === appId) {
      minimizeWindow(appId);
    } else {
      openApp(appId);
    }
  };

  const handleDockContextMenu = (e: React.MouseEvent, appId: AppId) => {
    e.preventDefault();
    e.stopPropagation();
    const win = windows[appId];
    const title = APP_DEFINITIONS[appId].title.split(' — ')[0];
    openContextMenu(e.clientX, e.clientY, [
      {
        id: 'dock-open',
        label: win.isOpen && !win.isMinimized ? `Show ${title}` : `Open ${title}`,
        onSelect: () => openApp(appId),
      },
      ...(win.isOpen && !win.isMinimized
        ? [
            {
              id: 'dock-min',
              label: 'Minimize',
              onSelect: () => minimizeWindow(appId),
            },
          ]
        : []),
      ...(win.isOpen
        ? [
            { id: 'div-d1', divider: true },
            {
              id: 'dock-quit',
              label: `Quit ${title}`,
              onSelect: () => closeWindow(appId),
            },
          ]
        : []),
    ]);
  };

  const isAutoHidden = settings.dockAutoHide && !autoHideRevealed && mouseX === null;

  return (
    <div
      className="no-print pointer-events-none fixed right-0 bottom-2.5 left-0 z-[700] flex justify-center px-3"
      onMouseEnter={() => setAutoHideRevealed(true)}
      onMouseLeave={() => setAutoHideRevealed(false)}
    >
      {/* Invisible bottom trigger edge when auto-hide is enabled */}
      {settings.dockAutoHide && (
        <div
          aria-hidden="true"
          className="pointer-events-auto fixed right-0 bottom-0 left-0 h-3"
          onMouseEnter={() => setAutoHideRevealed(true)}
        />
      )}

      <motion.nav
        aria-label="Application Dock"
        data-testid="macos-dock"
        onClick={(e) => e.stopPropagation()}
        onMouseMove={(e) => setMouseX(e.clientX)}
        onMouseLeave={() => {
          setMouseX(null);
          setHoveredApp(null);
        }}
        animate={{
          y: isAutoHidden ? 88 : 0,
          opacity: isAutoHidden ? 0.2 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 340,
          damping: 30,
        }}
        className="liquid-glass-dock no-scrollbar pointer-events-auto flex max-w-full items-end gap-1.5 overflow-visible rounded-[22px] px-2.5 pt-2 pb-1.5 sm:gap-2 sm:px-3"
      >
        {DOCK_APP_ORDER.map((appId) => {
          const win = windows[appId];
          const scale = getItemScale(appId);
          const slotWidth = baseSize + (scale - 1) * baseSize * 0.72;
          const lift = (scale - 1) * 24;
          const label = APP_DEFINITIONS[appId].title.split(' — ')[0];
          const isBouncing = bouncingAppId === appId && !reducedMotion;
          const showDividerBefore = appId === 'settings';

          return (
            <React.Fragment key={appId}>
              {showDividerBefore && (
                <div
                  aria-hidden="true"
                  className="mx-0.5 mb-2.5 h-8 w-px shrink-0 bg-white/25"
                />
              )}
              <motion.div
                className="relative flex flex-col items-center"
                animate={{ width: slotWidth }}
                transition={
                  reducedMotion
                    ? { duration: 0.01 }
                    : { type: 'spring', stiffness: 480, damping: 32, mass: 0.55 }
                }
              >
                {/* Hover Tooltip */}
                {hoveredApp === appId && (
                  <motion.div
                    role="tooltip"
                    initial={reducedMotion ? false : { opacity: 0, y: 4, scale: 0.94 }}
                    animate={{ opacity: 1, y: -lift - 6, scale: 1 }}
                    transition={{ duration: 0.12 }}
                    className="liquid-glass-menu pointer-events-none absolute -top-9 z-20 rounded-lg px-2.5 py-1 text-[12px] font-medium whitespace-nowrap text-[var(--text-primary)]"
                  >
                    {label}
                  </motion.div>
                )}

                <motion.button
                  ref={(el) => {
                    itemRefs.current[appId] = el;
                    setDockIconElement(appId, el);
                  }}
                  type="button"
                  data-testid={`dock-item-${appId}`}
                  aria-label={`${label}${win.isOpen ? ' (running)' : ''}`}
                  onClick={() => handleDockClick(appId)}
                  onContextMenu={(e) => handleDockContextMenu(e, appId)}
                  onMouseEnter={() => setHoveredApp(appId)}
                  onMouseLeave={() => setHoveredApp((prev) => (prev === appId ? null : prev))}
                  animate={{
                    scale,
                    y: isBouncing ? [0, -18, 0, -9, 0] : -lift,
                  }}
                  whileTap={reducedMotion ? undefined : { scale: scale * 0.9 }}
                  transition={
                    isBouncing
                      ? { duration: 0.6, times: [0, 0.25, 0.5, 0.75, 1], ease: 'easeInOut' }
                      : { type: 'spring', stiffness: 460, damping: 28, mass: 0.6 }
                  }
                  style={{
                    width: baseSize,
                    height: baseSize,
                    transformOrigin: 'bottom center',
                  }}
                  className="relative flex shrink-0 items-center justify-center rounded-2xl focus-visible:outline-none"
                >
                  <AppIcon
                    appId={appId}
                    size={baseSize}
                    trashHasItems={appId === 'trash' ? trashHasItems : false}
                  />
                </motion.button>

                {/* Active / Running dot indicator */}
                <div className="mt-1 flex h-1.5 items-center justify-center">
                  {win.isOpen && (
                    <span
                      className={`h-1 w-1 rounded-full transition-all ${
                        activeWindowId === appId && !win.isMinimized
                          ? darkDesktopInk
                            ? 'w-1.5 bg-zinc-900/90'
                            : 'w-1.5 bg-white shadow-[0_0_6px_rgba(255,255,255,0.9)]'
                          : darkDesktopInk
                          ? 'bg-zinc-900/50'
                          : 'bg-white/70'
                      }`}
                    />
                  )}
                </div>
              </motion.div>
            </React.Fragment>
          );
        })}
      </motion.nav>
    </div>
  );
};
