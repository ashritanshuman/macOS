import React, { Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, Search, SlidersHorizontal, Wifi } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '@/config/portfolio';
import { getWallpaperById } from '@/config/wallpapers';
import { APP_DEFINITIONS, DOCK_APP_ORDER, useOSStore } from '@/state/useOSStore';
import { AppId } from '@/shared/types/os';
import { AppIcon } from '@/os/dock/AppIcons';
import { AppLoadingSkeleton, renderAppContent } from '@/apps/appRegistry';

interface MobileShellProps {
  isDark: boolean;
  darkDesktopInk: boolean;
  reducedMotion: boolean;
}

const MOBILE_DOCK_APPS: AppId[] = ['finder', 'projects', 'mail', 'settings'];

const MOBILE_APP_LABELS: Record<AppId, string> = {
  finder: 'Finder',
  projects: 'Projects',
  skills: 'Skills',
  experience: 'Experience',
  resume: 'Resume',
  terminal: 'Terminal',
  safari: 'Safari',
  mail: 'Mail',
  settings: 'Settings',
  trash: 'Trash',
};

export const MobileShell: React.FC<MobileShellProps> = ({ isDark, darkDesktopInk, reducedMotion }) => {
  const settings = useOSStore((s) => s.settings);
  const mobileActiveApp = useOSStore((s) => s.mobileActiveApp);
  const trashHasItems = useOSStore((s) => s.trashItems.length > 0);
  const openApp = useOSStore((s) => s.openApp);
  const setMobileActiveApp = useOSStore((s) => s.setMobileActiveApp);
  const setSpotlightOpen = useOSStore((s) => s.setSpotlightOpen);
  const setControlCenterOpen = useOSStore((s) => s.setControlCenterOpen);
  const dismissAllOverlays = useOSStore((s) => s.dismissAllOverlays);

  const wallpaper = getWallpaperById(settings.wallpaperId);
  const activeBackground = settings.customWallpaperUrl
    ? `url(${settings.customWallpaperUrl}) center/cover no-repeat`
    : isDark
    ? wallpaper.darkBackground
    : wallpaper.lightBackground;

  const now = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  return (
    <div
      data-testid="mobile-shell"
      onClick={() => dismissAllOverlays()}
      className="relative flex h-full w-full flex-col overflow-hidden"
    >
      {/* Dynamic Wallpaper */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: activeBackground }}
      />

      {/* Mobile Top Status Bar */}
      <header
        className={`relative z-20 flex h-11 shrink-0 items-center justify-between px-4 text-[13px] font-semibold ${
          darkDesktopInk ? 'text-zinc-950' : 'text-white'
        }`}
      >
        <span className="tabular-nums">{now}</span>
        <div className="flex items-center gap-2">
          {settings.wifiEnabled && <Wifi size={14} />}
          <button
            type="button"
            aria-label="Open Spotlight Search"
            onClick={(e) => {
              e.stopPropagation();
              setSpotlightOpen(true);
            }}
            className={`rounded-full p-1.5 backdrop-blur-md ${
              darkDesktopInk ? 'bg-black/10' : 'bg-white/15'
            }`}
          >
            <Search size={14} />
          </button>
          <button
            type="button"
            data-control-center-trigger="true"
            aria-label="Open Control Center"
            onClick={(e) => {
              e.stopPropagation();
              setControlCenterOpen(true);
            }}
            className={`rounded-full p-1.5 backdrop-blur-md ${
              darkDesktopInk ? 'bg-black/10' : 'bg-white/15'
            }`}
          >
            <SlidersHorizontal size={14} />
          </button>
        </div>
      </header>

      {/* Home Screen Grid */}
      <main className="relative z-10 flex flex-1 flex-col justify-between px-5 pt-3 pb-4">
        {/* Identity Widget */}
        <button
          type="button"
          onClick={() => openApp('finder')}
          className="liquid-glass-window rounded-3xl p-4 text-left"
        >
          <div className="text-[12px] font-semibold text-[var(--accent-color)]">
            macOS Portfolio
          </div>
          <div className="mt-1 text-[19px] font-bold tracking-tight text-[var(--text-primary)]">
            {PORTFOLIO_CONFIG.profile.name}
          </div>
          <div className="text-[13px] text-[var(--text-secondary)]">
            {PORTFOLIO_CONFIG.profile.role}
          </div>
        </button>

        {/* App Launcher Grid */}
        <div className="my-auto grid grid-cols-4 gap-x-3 gap-y-5 py-4">
          {DOCK_APP_ORDER.map((appId) => {
            const label = MOBILE_APP_LABELS[appId];
            return (
              <button
                key={appId}
                type="button"
                onClick={() => openApp(appId)}
                className="flex flex-col items-center gap-1.5 active:scale-95"
              >
                <AppIcon
                  appId={appId}
                  size={52}
                  trashHasItems={appId === 'trash' ? trashHasItems : false}
                />
                <span
                  className={`max-w-full truncate text-[11.5px] font-medium ${
                    darkDesktopInk
                      ? 'text-zinc-950 drop-shadow-[0_1px_1px_rgba(255,255,255,0.7)]'
                      : 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]'
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile Floating Dock */}
        <nav
          aria-label="Mobile Dock"
          className="liquid-glass-dock mx-auto flex items-center gap-4 rounded-[24px] px-4 py-2.5"
        >
          {MOBILE_DOCK_APPS.map((appId) => (
            <button
              key={appId}
              type="button"
              aria-label={APP_DEFINITIONS[appId].title}
              onClick={() => openApp(appId)}
              className="active:scale-90"
            >
              <AppIcon appId={appId} size={46} />
            </button>
          ))}
        </nav>
      </main>

      {/* Fullscreen Active App Sheet */}
      <AnimatePresence>
        {mobileActiveApp && (
          <motion.section
            role="dialog"
            aria-label={APP_DEFINITIONS[mobileActiveApp].title}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className="liquid-glass-window fixed inset-0 z-30 flex flex-col rounded-none border-0"
          >
            <div className="flex h-12 shrink-0 items-center justify-between border-b border-[var(--glass-border)] px-3">
              <button
                type="button"
                onClick={() => setMobileActiveApp(null)}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[13.5px] font-medium text-[var(--accent-color)]"
              >
                <ChevronLeft size={18} /> Desktop
              </button>
              <span className="truncate text-[14px] font-semibold">
                {APP_DEFINITIONS[mobileActiveApp].title}
              </span>
              <div className="w-16" aria-hidden="true" />
            </div>

            <div className="min-h-0 flex-1 overflow-hidden">
              <Suspense fallback={<AppLoadingSkeleton />}>
                {renderAppContent(mobileActiveApp)}
              </Suspense>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
};
