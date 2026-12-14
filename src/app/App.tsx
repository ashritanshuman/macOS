import { useEffect } from 'react';
import { ACCENT_COLORS, getWallpaperById, shouldUseDarkDesktopInk } from '@/config/wallpapers';
import { useKeyboardShortcuts } from '@/shared/hooks/useKeyboardShortcuts';
import { useViewport } from '@/shared/hooks/useViewport';
import { useOSStore } from '@/state/useOSStore';
import { Desktop } from '@/os/desktop/Desktop';
import { MenuBar } from '@/os/menu-bar/MenuBar';
import { WindowManager } from '@/os/window-manager/WindowManager';
import { Dock } from '@/os/dock/Dock';
import { Spotlight } from '@/os/overlays/Spotlight';
import { ControlCenter } from '@/os/overlays/ControlCenter';
import { NotificationCenter } from '@/os/overlays/NotificationCenter';
import { ContextMenu } from '@/os/overlays/ContextMenu';
import { AboutModal } from '@/os/overlays/AboutModal';
import { MobileShell } from '@/os/mobile/MobileShell';

export function App() {
  useKeyboardShortcuts();
  const { mode, systemDark, systemReducedMotion } = useViewport();
  const settings = useOSStore((s) => s.settings);

  const isDark =
    settings.appearance === 'auto' ? systemDark : settings.appearance === 'dark';
  const reducedMotion = settings.reducedMotion || systemReducedMotion || !settings.animationsEnabled;
  const darkDesktopInk = shouldUseDarkDesktopInk(
    settings.wallpaperId,
    isDark,
    settings.customWallpaperUrl
  );

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', isDark ? 'dark' : 'light');
    root.setAttribute('data-reduced-motion', reducedMotion ? 'true' : 'false');

    const accent = ACCENT_COLORS[settings.accentColor] ?? ACCENT_COLORS.blue;
    root.style.setProperty('--accent-color', accent.hex);
    root.style.setProperty('--accent-soft', accent.soft);
    root.style.setProperty('--accent-ring', accent.ring);

    const wallpaper = getWallpaperById(settings.wallpaperId);
    root.style.setProperty(
      '--glass-bg',
      isDark ? wallpaper.darkGlassTint : wallpaper.lightGlassTint
    );
  }, [isDark, reducedMotion, settings.accentColor, settings.wallpaperId]);

  return (
    <>
      {mode === 'mobile' ? (
        <MobileShell isDark={isDark} darkDesktopInk={darkDesktopInk} reducedMotion={reducedMotion} />
      ) : (
        <Desktop isDark={isDark} darkDesktopInk={darkDesktopInk} reducedMotion={reducedMotion}>
          <MenuBar darkDesktopInk={darkDesktopInk} />
          <WindowManager reducedMotion={reducedMotion} />
          <Dock viewportMode={mode} darkDesktopInk={darkDesktopInk} reducedMotion={reducedMotion} />
        </Desktop>
      )}

      {/* System Overlays */}
      <Spotlight />
      <ControlCenter />
      <NotificationCenter />
      <ContextMenu />
      <AboutModal />
    </>
  );
}

export default App;
