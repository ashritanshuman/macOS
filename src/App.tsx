import { useEffect } from 'react';
import { ACCENT_COLORS, getWallpaperById, shouldUseDarkDesktopInk } from './data/wallpapers';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useViewport } from './hooks/useViewport';
import { useOSStore } from './store/useOSStore';
import { Desktop } from './components/os/Desktop';
import { MenuBar } from './components/os/MenuBar';
import { WindowManager } from './components/os/WindowManager';
import { Dock } from './components/os/Dock';
import { Spotlight } from './components/os/Spotlight';
import { ControlCenter } from './components/os/ControlCenter';
import { NotificationCenter } from './components/os/NotificationCenter';
import { ContextMenu } from './components/os/ContextMenu';
import { AboutModal } from './components/os/AboutModal';
import { MobileShell } from './components/os/MobileShell';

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
