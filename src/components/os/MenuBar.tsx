import React, { useEffect, useRef, useState } from 'react';
import {
  BatteryCharging,
  Bluetooth,
  Search,
  SlidersHorizontal,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { APP_DEFINITIONS, useOSStore } from '../../store/useOSStore';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';
import { ContextMenuItem } from '../../types/os';

interface MenuBarProps {
  darkDesktopInk: boolean;
}

export const MenuBar: React.FC<MenuBarProps> = ({ darkDesktopInk }) => {
  const activeWindowId = useOSStore((s) => s.activeWindowId);
  const windows = useOSStore((s) => s.windows);
  const settings = useOSStore((s) => s.settings);
  const activeMenuDropdown = useOSStore((s) => s.activeMenuDropdown);
  const notifications = useOSStore((s) => s.notifications);
  const controlCenterOpen = useOSStore((s) => s.controlCenterOpen);
  const notificationCenterOpen = useOSStore((s) => s.notificationCenterOpen);

  const setActiveMenuDropdown = useOSStore((s) => s.setActiveMenuDropdown);
  const setSpotlightOpen = useOSStore((s) => s.setSpotlightOpen);
  const setControlCenterOpen = useOSStore((s) => s.setControlCenterOpen);
  const setNotificationCenterOpen = useOSStore((s) => s.setNotificationCenterOpen);
  const setAboutModalOpen = useOSStore((s) => s.setAboutModalOpen);
  const openApp = useOSStore((s) => s.openApp);
  const closeWindow = useOSStore((s) => s.closeWindow);
  const minimizeWindow = useOSStore((s) => s.minimizeWindow);
  const toggleMaximizeWindow = useOSStore((s) => s.toggleMaximizeWindow);
  const snapWindow = useOSStore((s) => s.snapWindow);
  const resetAllWindows = useOSStore((s) => s.resetAllWindows);
  const updateSettings = useOSStore((s) => s.updateSettings);

  const [now, setNow] = useState(() => new Date());
  const barRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000 * 15);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!activeMenuDropdown) return;
    const onPointerDown = (e: PointerEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setActiveMenuDropdown(null);
      }
    };
    window.addEventListener('pointerdown', onPointerDown, true);
    return () => window.removeEventListener('pointerdown', onPointerDown, true);
  }, [activeMenuDropdown, setActiveMenuDropdown]);

  const activeAppTitle = activeWindowId
    ? APP_DEFINITIONS[activeWindowId].title.split(' — ')[0]
    : 'Finder';

  const activeWindow = activeWindowId ? windows[activeWindowId] : null;
  const unreadCount = notifications.filter((n) => !n.read).length;

  const formattedTime = now.toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
  const formattedDate = now.toLocaleDateString([], {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  const copyText = (text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
  };

  const menus: { id: string; label: string; items: ContextMenuItem[] }[] = [
    {
      id: 'apple',
      label: '',
      items: [
        {
          id: 'about-mac',
          label: 'About This Portfolio',
          onSelect: () => setAboutModalOpen(true),
        },
        { id: 'div-a1', divider: true },
        {
          id: 'sys-settings',
          label: 'System Settings…',
          onSelect: () => openApp('settings'),
        },
        {
          id: 'spotlight',
          label: 'Spotlight Search',
          shortcut: '⌘K',
          onSelect: () => setSpotlightOpen(true),
        },
        { id: 'div-a2', divider: true },
        {
          id: 'reset-win',
          label: 'Reset Window Layout',
          onSelect: () => resetAllWindows(),
        },
      ],
    },
    {
      id: 'file',
      label: 'File',
      items: [
        {
          id: 'open-finder',
          label: 'New Finder Window',
          onSelect: () => openApp('finder'),
        },
        {
          id: 'open-projects',
          label: 'Browse Projects',
          onSelect: () => openApp('projects'),
        },
        {
          id: 'open-resume',
          label: 'Open Resume PDF',
          onSelect: () => openApp('resume'),
        },
        { id: 'div-f1', divider: true },
        {
          id: 'close-win',
          label: 'Close Window',
          shortcut: '⌘W',
          disabled: !activeWindow?.isOpen,
          onSelect: () => activeWindowId && closeWindow(activeWindowId),
        },
      ],
    },
    {
      id: 'edit',
      label: 'Edit',
      items: [
        {
          id: 'copy-email',
          label: `Copy Email (${PORTFOLIO_CONFIG.profile.email})`,
          onSelect: () => copyText(PORTFOLIO_CONFIG.profile.email),
        },
        {
          id: 'copy-github',
          label: 'Copy GitHub Link',
          onSelect: () => copyText(PORTFOLIO_CONFIG.profile.github),
        },
        {
          id: 'select-all',
          label: 'Open Terminal CLI',
          onSelect: () => openApp('terminal'),
        },
      ],
    },
    {
      id: 'view',
      label: 'View',
      items: [
        {
          id: 'toggle-dark',
          label:
            settings.appearance === 'dark'
              ? 'Switch to Light Appearance'
              : 'Switch to Dark Appearance',
          onSelect: () =>
            updateSettings({
              appearance: settings.appearance === 'dark' ? 'light' : 'dark',
            }),
        },
        {
          id: 'toggle-icons',
          label: settings.showDesktopIcons ? 'Hide Desktop Icons' : 'Show Desktop Icons',
          onSelect: () => updateSettings({ showDesktopIcons: !settings.showDesktopIcons }),
        },
        {
          id: 'toggle-grid',
          label: settings.gridSnapEnabled ? '✓ Snap Icons to Grid' : 'Snap Icons to Grid',
          onSelect: () => updateSettings({ gridSnapEnabled: !settings.gridSnapEnabled }),
        },
        {
          id: 'toggle-motion',
          label: settings.reducedMotion ? '✓ Reduced Motion' : 'Reduced Motion',
          onSelect: () => updateSettings({ reducedMotion: !settings.reducedMotion }),
        },
      ],
    },
    {
      id: 'window',
      label: 'Window',
      items: [
        {
          id: 'win-min',
          label: 'Minimize',
          shortcut: '⌘M',
          disabled: !activeWindow?.isOpen,
          onSelect: () => activeWindowId && minimizeWindow(activeWindowId),
        },
        {
          id: 'win-zoom',
          label: activeWindow?.isMaximized ? 'Restore Size' : 'Zoom / Maximize',
          disabled: !activeWindow?.isOpen,
          onSelect: () => activeWindowId && toggleMaximizeWindow(activeWindowId),
        },
        { id: 'div-w1', divider: true },
        {
          id: 'win-left',
          label: 'Move Window to Left Side',
          disabled: !activeWindow?.isOpen,
          onSelect: () => activeWindowId && snapWindow(activeWindowId, 'left'),
        },
        {
          id: 'win-right',
          label: 'Move Window to Right Side',
          disabled: !activeWindow?.isOpen,
          onSelect: () => activeWindowId && snapWindow(activeWindowId, 'right'),
        },
      ],
    },
    {
      id: 'help',
      label: 'Help',
      items: [
        {
          id: 'help-spotlight',
          label: 'Search Portfolio (⌘K)',
          onSelect: () => setSpotlightOpen(true),
        },
        {
          id: 'help-terminal',
          label: 'Interactive CLI Guide',
          onSelect: () => openApp('terminal'),
        },
        {
          id: 'help-contact',
          label: 'Contact via Mail',
          onSelect: () => openApp('mail'),
        },
      ],
    },
  ];

  const handleMenuClick = (menuId: string) => {
    setActiveMenuDropdown(activeMenuDropdown === menuId ? null : menuId);
  };

  const hoverItemClass = darkDesktopInk ? 'hover:bg-black/10' : 'hover:bg-white/15';
  const activeItemClass = darkDesktopInk ? 'bg-black/15' : 'bg-white/25';

  return (
    <header
      ref={barRef}
      data-testid="macos-menubar"
      data-ink={darkDesktopInk ? 'dark' : 'light'}
      onClick={(e) => e.stopPropagation()}
      className={`liquid-glass-menubar no-print fixed top-0 right-0 left-0 z-[800] flex h-7 items-center justify-between px-2.5 text-[13px] font-medium transition-colors duration-200 ${
        darkDesktopInk
          ? 'text-zinc-950'
          : 'text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.28)]'
      }`}
    >
      {/* Left: Apple Menu, Active App Name, Contextual Menus */}
      <nav aria-label="Application menu bar" className="flex items-center gap-0.5">
        {menus.slice(0, 1).map((menu) => (
          <div key={menu.id} className="relative">
            <button
              type="button"
              aria-label="Apple menu"
              aria-expanded={activeMenuDropdown === menu.id}
              onClick={() => handleMenuClick(menu.id)}
              onMouseEnter={() => activeMenuDropdown && setActiveMenuDropdown(menu.id)}
              className={`rounded px-2 py-0.5 text-[15px] leading-none transition-colors ${
                activeMenuDropdown === menu.id ? activeItemClass : hoverItemClass
              }`}
            >
              <svg width="13" height="16" viewBox="0 0 814 1000" fill="currentColor" aria-hidden="true">
                <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z" />
              </svg>
            </button>
            <MenuDropdown
              isOpen={activeMenuDropdown === menu.id}
              items={menu.items}
              onClose={() => setActiveMenuDropdown(null)}
            />
          </div>
        ))}

        <span className="px-2 font-semibold tracking-[-0.01em]">{activeAppTitle}</span>

        {menus.slice(1).map((menu) => (
          <div key={menu.id} className="relative hidden sm:block">
            <button
              type="button"
              aria-expanded={activeMenuDropdown === menu.id}
              onClick={() => handleMenuClick(menu.id)}
              onMouseEnter={() => activeMenuDropdown && setActiveMenuDropdown(menu.id)}
              className={`rounded px-2 py-0.5 text-[12.5px] transition-colors ${
                activeMenuDropdown === menu.id ? activeItemClass : hoverItemClass
              }`}
            >
              {menu.label}
            </button>
            <MenuDropdown
              isOpen={activeMenuDropdown === menu.id}
              items={menu.items}
              onClose={() => setActiveMenuDropdown(null)}
            />
          </div>
        ))}
      </nav>

      {/* Right: Status Icons, Control Center, Spotlight, Date/Time */}
      <div className="flex items-center gap-1">
        <button
          type="button"
          title={settings.wifiEnabled ? 'Wi-Fi: Connected' : 'Wi-Fi: Off'}
          aria-label="Toggle Wi-Fi"
          onClick={() => updateSettings({ wifiEnabled: !settings.wifiEnabled })}
          className={`hidden rounded px-1.5 py-0.5 sm:inline-flex ${hoverItemClass}`}
        >
          {settings.wifiEnabled ? <Wifi size={14} /> : <WifiOff size={14} className="opacity-60" />}
        </button>

        <button
          type="button"
          title={settings.bluetoothEnabled ? 'Bluetooth: On' : 'Bluetooth: Off'}
          aria-label="Toggle Bluetooth"
          onClick={() => updateSettings({ bluetoothEnabled: !settings.bluetoothEnabled })}
          className={`hidden rounded px-1.5 py-0.5 md:inline-flex ${hoverItemClass} ${
            settings.bluetoothEnabled ? '' : 'opacity-45'
          }`}
        >
          <Bluetooth size={13.5} />
        </button>

        <div
          title="Battery 100%"
          className="hidden items-center gap-1 rounded px-1.5 py-0.5 text-[11.5px] opacity-95 lg:inline-flex"
        >
          <span className="tabular-nums">100%</span>
          <BatteryCharging size={15} />
        </div>

        <button
          type="button"
          data-testid="menubar-spotlight"
          aria-label="Spotlight Search"
          title="Spotlight Search (⌘K)"
          onClick={() => setSpotlightOpen(true)}
          className={`rounded px-1.5 py-0.5 ${hoverItemClass}`}
        >
          <Search size={13.5} />
        </button>

        <button
          type="button"
          data-testid="menubar-control-center"
          data-control-center-trigger="true"
          aria-label="Control Center"
          aria-expanded={controlCenterOpen}
          title="Control Center"
          onClick={() => setControlCenterOpen(!controlCenterOpen)}
          className={`rounded px-1.5 py-0.5 transition-colors ${
            controlCenterOpen ? activeItemClass : hoverItemClass
          }`}
        >
          <SlidersHorizontal size={13.5} />
        </button>

        <button
          type="button"
          data-testid="menubar-notifications"
          data-notification-center-trigger="true"
          aria-label="Notification Center"
          aria-expanded={notificationCenterOpen}
          onClick={() => setNotificationCenterOpen(!notificationCenterOpen)}
          className={`relative flex items-center gap-1.5 rounded px-2 py-0.5 text-[12.5px] transition-colors ${
            notificationCenterOpen ? activeItemClass : hoverItemClass
          }`}
        >
          <span className="hidden sm:inline">{formattedDate}</span>
          <span className="tabular-nums">{formattedTime}</span>
          {unreadCount > 0 && !settings.focusMode && (
            <span
              aria-label={`${unreadCount} unread notifications`}
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent-color)]"
            />
          )}
        </button>
      </div>
    </header>
  );
};

interface MenuDropdownProps {
  isOpen: boolean;
  items: ContextMenuItem[];
  onClose: () => void;
}

const MenuDropdown: React.FC<MenuDropdownProps> = ({ isOpen, items, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -4, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -4, scale: 0.98 }}
          transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
          role="menu"
          className="liquid-glass-menu absolute top-[26px] left-0 z-[900] min-w-[228px] rounded-xl p-1.5 text-[13px] text-[var(--text-primary)] drop-shadow-none"
        >
          {items.map((item) =>
            item.divider ? (
              <div
                key={item.id}
                role="separator"
                className="my-1 h-px bg-[var(--glass-border)] opacity-60"
              />
            ) : (
              <button
                key={item.id}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={() => {
                  item.onSelect?.();
                  onClose();
                }}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left transition-colors ${
                  item.disabled
                    ? 'cursor-not-allowed opacity-40'
                    : item.danger
                    ? 'text-red-500 hover:bg-red-500/15'
                    : 'hover:bg-[var(--accent-color)] hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {item.shortcut && (
                  <span className="ml-4 text-[11px] opacity-65">{item.shortcut}</span>
                )}
              </button>
            )
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
