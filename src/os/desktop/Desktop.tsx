import React from 'react';
import { getWallpaperById } from '@/config/wallpapers';
import { useOSStore } from '@/state/useOSStore';
import { DesktopIcon } from '@/os/desktop/DesktopIcon';

interface DesktopProps {
  isDark: boolean;
  darkDesktopInk: boolean;
  reducedMotion: boolean;
  children?: React.ReactNode;
}

export const Desktop: React.FC<DesktopProps> = ({ isDark, darkDesktopInk, reducedMotion, children }) => {
  const settings = useOSStore((s) => s.settings);
  const desktopIcons = useOSStore((s) => s.desktopIcons);
  const selectDesktopIcon = useOSStore((s) => s.selectDesktopIcon);
  const dismissAllOverlays = useOSStore((s) => s.dismissAllOverlays);
  const openContextMenu = useOSStore((s) => s.openContextMenu);
  const openApp = useOSStore((s) => s.openApp);
  const resetDesktopIcons = useOSStore((s) => s.resetDesktopIcons);
  const updateSettings = useOSStore((s) => s.updateSettings);
  const setSpotlightOpen = useOSStore((s) => s.setSpotlightOpen);

  const wallpaper = getWallpaperById(settings.wallpaperId);
  const activeBackground = settings.customWallpaperUrl
    ? `url(${settings.customWallpaperUrl}) center/cover no-repeat`
    : isDark
    ? wallpaper.darkBackground
    : wallpaper.lightBackground;

  const brightnessOpacity = Math.max(0, (100 - settings.brightness) / 100) * 0.65;

  const handleDesktopClick = () => {
    selectDesktopIcon(null);
    dismissAllOverlays();
  };

  const handleDesktopContextMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    openContextMenu(e.clientX, e.clientY, [
      {
        id: 'open-finder',
        label: 'Open Finder (About Me)',
        onSelect: () => openApp('finder'),
      },
      {
        id: 'open-spotlight',
        label: 'Spotlight Search',
        shortcut: '⌘K',
        onSelect: () => setSpotlightOpen(true),
      },
      { id: 'div-1', divider: true },
      {
        id: 'grid-snap',
        label: settings.gridSnapEnabled ? '✓ Snap to Grid' : 'Snap to Grid',
        onSelect: () => updateSettings({ gridSnapEnabled: !settings.gridSnapEnabled }),
      },
      {
        id: 'show-icons',
        label: settings.showDesktopIcons ? 'Hide Desktop Icons' : 'Show Desktop Icons',
        onSelect: () => updateSettings({ showDesktopIcons: !settings.showDesktopIcons }),
      },
      {
        id: 'reset-icons',
        label: 'Clean Up Desktop Icons',
        onSelect: () => resetDesktopIcons(),
      },
      { id: 'div-2', divider: true },
      {
        id: 'change-wallpaper',
        label: 'Change Wallpaper…',
        onSelect: () => openApp('settings', { settingsTab: 'wallpaper' }),
      },
      {
        id: 'system-settings',
        label: 'System Settings…',
        onSelect: () => openApp('settings'),
      },
    ]);
  };

  return (
    <div
      data-testid="macos-desktop"
      onClick={handleDesktopClick}
      onContextMenu={handleDesktopContextMenu}
      className="relative h-full w-full overflow-hidden"
    >
      {/* Dynamic Wallpaper Layer */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[-2%] transition-[background] duration-700 ${
          settings.animationsEnabled && !reducedMotion && !settings.customWallpaperUrl
            ? 'animate-wallpaper-drift'
            : ''
        }`}
        style={{ background: activeBackground }}
      />

      {/* Ambient Atmospheric Depth Orbs */}
      {!settings.customWallpaperUrl && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute -top-24 -left-24 h-[46vw] w-[46vw] rounded-full blur-3xl opacity-55"
            style={{ background: wallpaper.orbColors[0] }}
          />
          <div
            className="absolute -bottom-32 -right-24 h-[44vw] w-[44vw] rounded-full blur-3xl opacity-50"
            style={{ background: wallpaper.orbColors[1] }}
          />
        </div>
      )}

      {/* Subtle Brightness Dimmer */}
      {brightnessOpacity > 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[900] bg-black transition-opacity duration-150"
          style={{ opacity: brightnessOpacity }}
        />
      )}

      {/* Desktop Icons */}
      {settings.showDesktopIcons && (
        <div className="absolute inset-0 z-[2]">
          {desktopIcons
            .filter((icon) => !icon.inTrash)
            .map((icon) => (
              <DesktopIcon key={icon.id} icon={icon} darkDesktopInk={darkDesktopInk} />
            ))}
        </div>
      )}

      {/* Window Manager & Chrome */}
      {children}
    </div>
  );
};
