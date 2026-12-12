import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  AppId,
  ContextMenuItem,
  ContextMenuState,
  DesktopIconItem,
  FinderSection,
  NotificationItem,
  OSSettings,
  SnapZone,
  TrashItem,
  WindowBounds,
  WindowState,
} from '../types/os';
import { playOSSound } from '../utils/sound';

export const MENU_BAR_HEIGHT = 28;
export const DOCK_BOTTOM_RESERVE = 88;
export const DESKTOP_GRID_X = 96;
export const DESKTOP_GRID_Y = 104;

export interface AppDefinition {
  appId: AppId;
  title: string;
  defaultSize: { width: number; height: number };
  minSize: { width: number; height: number };
}

export const APP_DEFINITIONS: Record<AppId, AppDefinition> = {
  finder: {
    appId: 'finder',
    title: 'Finder — About Me',
    defaultSize: { width: 820, height: 540 },
    minSize: { width: 540, height: 380 },
  },
  projects: {
    appId: 'projects',
    title: 'Projects',
    defaultSize: { width: 900, height: 590 },
    minSize: { width: 560, height: 400 },
  },
  skills: {
    appId: 'skills',
    title: 'Skills',
    defaultSize: { width: 800, height: 540 },
    minSize: { width: 520, height: 380 },
  },
  experience: {
    appId: 'experience',
    title: 'Experience',
    defaultSize: { width: 780, height: 560 },
    minSize: { width: 500, height: 380 },
  },
  resume: {
    appId: 'resume',
    title: 'Resume Preview',
    defaultSize: { width: 760, height: 610 },
    minSize: { width: 480, height: 400 },
  },
  terminal: {
    appId: 'terminal',
    title: 'Terminal — zsh',
    defaultSize: { width: 700, height: 450 },
    minSize: { width: 440, height: 300 },
  },
  safari: {
    appId: 'safari',
    title: 'Safari — Links',
    defaultSize: { width: 820, height: 540 },
    minSize: { width: 500, height: 360 },
  },
  mail: {
    appId: 'mail',
    title: 'Mail — Contact',
    defaultSize: { width: 760, height: 540 },
    minSize: { width: 480, height: 380 },
  },
  settings: {
    appId: 'settings',
    title: 'System Settings',
    defaultSize: { width: 760, height: 540 },
    minSize: { width: 540, height: 400 },
  },
  trash: {
    appId: 'trash',
    title: 'Trash',
    defaultSize: { width: 640, height: 440 },
    minSize: { width: 420, height: 320 },
  },
};

export const DOCK_APP_ORDER: AppId[] = [
  'finder',
  'projects',
  'skills',
  'experience',
  'resume',
  'terminal',
  'safari',
  'mail',
  'settings',
  'trash',
];

function getViewportDimensions() {
  if (typeof window === 'undefined') {
    return { width: 1440, height: 900 };
  }
  return { width: window.innerWidth, height: window.innerHeight };
}

export function clampWindowBounds(
  position: { x: number; y: number },
  size: { width: number; height: number },
  minSize: { width: number; height: number }
): { position: { x: number; y: number }; size: { width: number; height: number } } {
  const vp = getViewportDimensions();
  const maxAllowedW = Math.max(minSize.width, vp.width - 24);
  const maxAllowedH = Math.max(minSize.height, vp.height - MENU_BAR_HEIGHT - 24);
  const clampedW = Math.min(Math.max(size.width, minSize.width), maxAllowedW);
  const clampedH = Math.min(Math.max(size.height, minSize.height), maxAllowedH);

  const minVisibleX = 110;
  const minX = -(clampedW - minVisibleX);
  const maxX = Math.max(0, vp.width - minVisibleX);
  const minY = MENU_BAR_HEIGHT;
  const maxY = Math.max(MENU_BAR_HEIGHT, vp.height - 48);

  return {
    position: {
      x: Math.round(Math.min(Math.max(position.x, minX), maxX)),
      y: Math.round(Math.min(Math.max(position.y, minY), maxY)),
    },
    size: {
      width: Math.round(clampedW),
      height: Math.round(clampedH),
    },
  };
}

function getCenteredPosition(size: { width: number; height: number }, cascadeOffset = 0) {
  const vp = getViewportDimensions();
  const usableH = vp.height - MENU_BAR_HEIGHT - DOCK_BOTTOM_RESERVE;
  const rawX = (vp.width - size.width) / 2 + cascadeOffset;
  const rawY = MENU_BAR_HEIGHT + Math.max(16, (usableH - size.height) / 2) + cascadeOffset;
  return clampWindowBounds({ x: rawX, y: rawY }, size, { width: 320, height: 240 }).position;
}

function createInitialWindows(): Record<AppId, WindowState> {
  const result = {} as Record<AppId, WindowState>;
  (Object.keys(APP_DEFINITIONS) as AppId[]).forEach((appId, index) => {
    const def = APP_DEFINITIONS[appId];
    const cascade = ((index % 5) - 2) * 22;
    const isDefaultOpen = appId === 'finder';
    const clamped = clampWindowBounds(
      getCenteredPosition(def.defaultSize, isDefaultOpen ? 0 : cascade),
      def.defaultSize,
      def.minSize
    );
    result[appId] = {
      appId,
      title: def.title,
      isOpen: isDefaultOpen,
      isMinimized: false,
      isMaximized: false,
      position: clamped.position,
      size: clamped.size,
      minSize: def.minSize,
      zIndex: isDefaultOpen ? 10 : 1,
      snapZone: null,
      launchCount: isDefaultOpen ? 1 : 0,
    };
  });
  return result;
}

export function createInitialDesktopIcons(): DesktopIconItem[] {
  const startX = 24;
  const startY = MENU_BAR_HEIGHT + 22;
  return [
    { id: 'icon-finder', appId: 'finder', label: 'About Me', position: { x: startX, y: startY }, inTrash: false },
    { id: 'icon-projects', appId: 'projects', label: 'Projects', position: { x: startX, y: startY + DESKTOP_GRID_Y }, inTrash: false },
    { id: 'icon-skills', appId: 'skills', label: 'Skills', position: { x: startX, y: startY + DESKTOP_GRID_Y * 2 }, inTrash: false },
    { id: 'icon-experience', appId: 'experience', label: 'Experience', position: { x: startX, y: startY + DESKTOP_GRID_Y * 3 }, inTrash: false },
    { id: 'icon-resume', appId: 'resume', label: 'Resume', position: { x: startX, y: startY + DESKTOP_GRID_Y * 4 }, inTrash: false },
    { id: 'icon-contact', appId: 'mail', label: 'Contact', position: { x: startX + DESKTOP_GRID_X, y: startY }, inTrash: false },
    { id: 'icon-trash', appId: 'trash', label: 'Trash', position: { x: startX + DESKTOP_GRID_X, y: startY + DESKTOP_GRID_Y }, inTrash: false },
  ];
}

const DEFAULT_SETTINGS: OSSettings = {
  appearance: 'light',
  accentColor: 'blue',
  wallpaperId: 'liquid-pearl',
  customWallpaperUrl: '',
  dockSize: 54,
  dockMagnification: true,
  dockAutoHide: false,
  showDesktopIcons: true,
  gridSnapEnabled: true,
  animationsEnabled: true,
  reducedMotion: false,
  windowSnapping: true,
  soundEnabled: false,
  brightness: 100,
  volume: 75,
  wifiEnabled: true,
  bluetoothEnabled: true,
  focusMode: false,
};

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-welcome',
    appId: 'finder',
    title: 'Welcome to macOS Portfolio',
    body: 'Press Cmd/Ctrl + K for Spotlight, or open Terminal to explore via CLI.',
    time: 'Just now',
    read: false,
  },
  {
    id: 'notif-config',
    appId: 'settings',
    title: 'Personalize Your Workspace',
    body: 'Switch wallpapers, appearance, and Liquid Glass tinting in System Settings.',
    time: 'Tip',
    read: false,
  },
];

export interface OSStoreState {
  windows: Record<AppId, WindowState>;
  activeWindowId: AppId | null;
  topZIndex: number;
  bouncingAppId: AppId | null;

  desktopIcons: DesktopIconItem[];
  selectedDesktopIconIds: string[];
  trashItems: TrashItem[];

  settings: OSSettings;

  spotlightOpen: boolean;
  recentSearches: string[];
  controlCenterOpen: boolean;
  notificationCenterOpen: boolean;
  activeMenuDropdown: string | null;
  contextMenu: ContextMenuState | null;
  aboutModalOpen: boolean;
  mobileActiveApp: AppId | null;

  notifications: NotificationItem[];

  // Deep-navigation states shared cleanly with apps
  finderSection: FinderSection;
  selectedProjectId: string | null;
  settingsTab: 'appearance' | 'wallpaper' | 'dock' | 'desktop' | 'accessibility' | 'sound';

  // Window actions
  openApp: (appId: AppId, options?: { finderSection?: FinderSection; projectId?: string; settingsTab?: OSStoreState['settingsTab'] }) => void;
  closeWindow: (appId: AppId) => void;
  minimizeWindow: (appId: AppId) => void;
  toggleMaximizeWindow: (appId: AppId) => void;
  focusWindow: (appId: AppId) => void;
  updateWindowBounds: (appId: AppId, position: { x: number; y: number }, size?: { width: number; height: number }) => void;
  snapWindow: (appId: AppId, zone: SnapZone) => void;
  resetAllWindows: () => void;

  // Desktop & Trash actions
  selectDesktopIcon: (iconId: string | null, multi?: boolean) => void;
  moveDesktopIcon: (iconId: string, position: { x: number; y: number }) => void;
  resetDesktopIcons: () => void;
  moveIconToTrash: (iconId: string) => void;
  restoreTrashItem: (trashId: string) => void;
  restoreAllTrash: () => void;
  emptyTrash: () => void;

  // Settings actions
  updateSettings: (partial: Partial<OSSettings>) => void;
  resetSettings: () => void;

  // Overlay & UI actions
  setSpotlightOpen: (open: boolean) => void;
  addRecentSearch: (query: string) => void;
  setControlCenterOpen: (open: boolean) => void;
  setNotificationCenterOpen: (open: boolean) => void;
  setActiveMenuDropdown: (menu: string | null) => void;
  setContextMenu: (menu: ContextMenuState | null) => void;
  openContextMenu: (x: number, y: number, items: ContextMenuItem[]) => void;
  setAboutModalOpen: (open: boolean) => void;
  setMobileActiveApp: (appId: AppId | null) => void;
  dismissAllOverlays: () => void;

  // App navigation setters
  setFinderSection: (section: FinderSection) => void;
  setSelectedProjectId: (id: string | null) => void;
  setSettingsTab: (tab: OSStoreState['settingsTab']) => void;

  // Notifications
  markAllNotificationsRead: () => void;
  clearNotifications: () => void;
}

export const useOSStore = create<OSStoreState>()(
  persist(
    (set, get) => ({
      windows: createInitialWindows(),
      activeWindowId: 'finder',
      topZIndex: 11,
      bouncingAppId: null,

      desktopIcons: createInitialDesktopIcons(),
      selectedDesktopIconIds: [],
      trashItems: [
        {
          id: 'trash-sample-draft',
          name: 'Old_Portfolio_v1.draft',
          kind: 'document',
          deletedAt: 'Earlier today',
          description: 'Archived static layout replaced by macOS Liquid Glass desktop.',
        },
      ],

      settings: DEFAULT_SETTINGS,

      spotlightOpen: false,
      recentSearches: ['Projects', 'Skills', 'Resume'],
      controlCenterOpen: false,
      notificationCenterOpen: false,
      activeMenuDropdown: null,
      contextMenu: null,
      aboutModalOpen: false,
      mobileActiveApp: null,

      notifications: INITIAL_NOTIFICATIONS,

      finderSection: 'about',
      selectedProjectId: null,
      settingsTab: 'appearance',

      openApp: (appId, options) => {
        const state = get();
        const current = state.windows[appId];
        const nextZ = state.topZIndex + 1;
        const wasClosed = !current.isOpen;

        const def = APP_DEFINITIONS[appId];
        const openCount = Object.values(state.windows).filter((w) => w.isOpen).length;
        const nextPos = wasClosed
          ? getCenteredPosition(current.size || def.defaultSize, (openCount % 4) * 20 - 20)
          : current.position;
        const clamped = clampWindowBounds(nextPos, current.size, current.minSize);

        playOSSound('open', state.settings.soundEnabled, state.settings.volume);

        set((prev) => ({
          windows: {
            ...prev.windows,
            [appId]: {
              ...current,
              isOpen: true,
              isMinimized: false,
              position: clamped.position,
              size: clamped.size,
              zIndex: nextZ,
              launchCount: current.launchCount + (wasClosed ? 1 : 0),
            },
          },
          activeWindowId: appId,
          topZIndex: nextZ,
          bouncingAppId: wasClosed ? appId : prev.bouncingAppId,
          mobileActiveApp: appId,
          spotlightOpen: false,
          controlCenterOpen: false,
          notificationCenterOpen: false,
          activeMenuDropdown: null,
          contextMenu: null,
          finderSection: options?.finderSection ?? prev.finderSection,
          selectedProjectId: options?.projectId !== undefined ? options.projectId : prev.selectedProjectId,
          settingsTab: options?.settingsTab ?? prev.settingsTab,
        }));

        if (wasClosed) {
          setTimeout(() => {
            if (get().bouncingAppId === appId) {
              set({ bouncingAppId: null });
            }
          }, 650);
        }
      },

      closeWindow: (appId) => {
        const state = get();
        playOSSound('close', state.settings.soundEnabled, state.settings.volume);

        set((prev) => {
          const updated = {
            ...prev.windows,
            [appId]: {
              ...prev.windows[appId],
              isOpen: false,
              isMinimized: false,
              isMaximized: false,
              snapZone: null,
            },
          };
          const remaining = Object.values(updated)
            .filter((w) => w.isOpen && !w.isMinimized)
            .sort((a, b) => b.zIndex - a.zIndex);
          return {
            windows: updated,
            activeWindowId: remaining[0]?.appId ?? null,
            mobileActiveApp: prev.mobileActiveApp === appId ? null : prev.mobileActiveApp,
          };
        });
      },

      minimizeWindow: (appId) => {
        const state = get();
        if (!state.windows[appId].isOpen) return;
        playOSSound('minimize', state.settings.soundEnabled, state.settings.volume);

        set((prev) => {
          const updated = {
            ...prev.windows,
            [appId]: {
              ...prev.windows[appId],
              isMinimized: true,
            },
          };
          const remaining = Object.values(updated)
            .filter((w) => w.isOpen && !w.isMinimized)
            .sort((a, b) => b.zIndex - a.zIndex);
          return {
            windows: updated,
            activeWindowId: remaining[0]?.appId ?? null,
          };
        });
      },

      toggleMaximizeWindow: (appId) => {
        const state = get();
        const win = state.windows[appId];
        const vp = getViewportDimensions();
        const nextZ = state.topZIndex + 1;

        if (win.isMaximized || win.snapZone === 'maximize') {
          const restore = win.preMaximizeBounds ?? {
            x: getCenteredPosition(APP_DEFINITIONS[appId].defaultSize).x,
            y: getCenteredPosition(APP_DEFINITIONS[appId].defaultSize).y,
            width: APP_DEFINITIONS[appId].defaultSize.width,
            height: APP_DEFINITIONS[appId].defaultSize.height,
          };
          const clamped = clampWindowBounds(
            { x: restore.x, y: restore.y },
            { width: restore.width, height: restore.height },
            win.minSize
          );
          set((prev) => ({
            windows: {
              ...prev.windows,
              [appId]: {
                ...win,
                isMaximized: false,
                snapZone: null,
                position: clamped.position,
                size: clamped.size,
                zIndex: nextZ,
              },
            },
            activeWindowId: appId,
            topZIndex: nextZ,
          }));
          return;
        }

        const currentBounds: WindowBounds = {
          x: win.position.x,
          y: win.position.y,
          width: win.size.width,
          height: win.size.height,
        };
        const maxWidth = Math.max(win.minSize.width, vp.width - 16);
        const maxHeight = Math.max(win.minSize.height, vp.height - MENU_BAR_HEIGHT - DOCK_BOTTOM_RESERVE);

        set((prev) => ({
          windows: {
            ...prev.windows,
            [appId]: {
              ...win,
              isMaximized: true,
              snapZone: 'maximize',
              preMaximizeBounds: currentBounds,
              position: { x: 8, y: MENU_BAR_HEIGHT + 4 },
              size: { width: maxWidth, height: maxHeight },
              zIndex: nextZ,
            },
          },
          activeWindowId: appId,
          topZIndex: nextZ,
        }));
      },

      focusWindow: (appId) => {
        const state = get();
        const win = state.windows[appId];
        if (!win.isOpen) return;
        const nextZ = state.activeWindowId === appId && !win.isMinimized ? win.zIndex : state.topZIndex + 1;
        set((prev) => ({
          windows: {
            ...prev.windows,
            [appId]: {
              ...win,
              isMinimized: false,
              zIndex: nextZ,
            },
          },
          activeWindowId: appId,
          topZIndex: Math.max(prev.topZIndex, nextZ),
          activeMenuDropdown: null,
          contextMenu: null,
        }));
      },

      updateWindowBounds: (appId, position, size) => {
        set((prev) => {
          const win = prev.windows[appId];
          const clamped = clampWindowBounds(position, size ?? win.size, win.minSize);
          return {
            windows: {
              ...prev.windows,
              [appId]: {
                ...win,
                position: clamped.position,
                size: clamped.size,
                isMaximized: false,
                snapZone: null,
              },
            },
          };
        });
      },

      snapWindow: (appId, zone) => {
        if (!zone) return;
        const state = get();
        const win = state.windows[appId];
        if (zone === 'maximize') {
          if (!win.isMaximized) {
            state.toggleMaximizeWindow(appId);
          }
          return;
        }

        const vp = getViewportDimensions();
        const usableH = Math.max(win.minSize.height, vp.height - MENU_BAR_HEIGHT - DOCK_BOTTOM_RESERVE);
        const halfW = Math.max(win.minSize.width, Math.floor((vp.width - 24) / 2));
        const nextZ = state.topZIndex + 1;
        const preBounds: WindowBounds = win.preMaximizeBounds ?? {
          x: win.position.x,
          y: win.position.y,
          width: win.size.width,
          height: win.size.height,
        };

        const targetX = zone === 'left' ? 8 : Math.max(8, vp.width - halfW - 8);
        set((prev) => ({
          windows: {
            ...prev.windows,
            [appId]: {
              ...win,
              isMaximized: false,
              snapZone: zone,
              preMaximizeBounds: preBounds,
              position: { x: targetX, y: MENU_BAR_HEIGHT + 4 },
              size: { width: halfW, height: usableH },
              zIndex: nextZ,
            },
          },
          activeWindowId: appId,
          topZIndex: nextZ,
        }));
      },

      resetAllWindows: () => {
        set({
          windows: createInitialWindows(),
          activeWindowId: 'finder',
          topZIndex: 11,
        });
      },

      selectDesktopIcon: (iconId, multi = false) => {
        set((prev) => {
          if (!iconId) return { selectedDesktopIconIds: [] };
          if (multi) {
            const exists = prev.selectedDesktopIconIds.includes(iconId);
            return {
              selectedDesktopIconIds: exists
                ? prev.selectedDesktopIconIds.filter((id) => id !== iconId)
                : [...prev.selectedDesktopIconIds, iconId],
            };
          }
          return { selectedDesktopIconIds: [iconId] };
        });
      },

      moveDesktopIcon: (iconId, position) => {
        const vp = getViewportDimensions();
        const { gridSnapEnabled } = get().settings;
        const minX = 12;
        const maxX = Math.max(minX, vp.width - 96);
        const minY = MENU_BAR_HEIGHT + 16;
        const maxY = Math.max(minY, vp.height - DOCK_BOTTOM_RESERVE - 96);

        let nextX = Math.min(Math.max(position.x, minX), maxX);
        let nextY = Math.min(Math.max(position.y, minY), maxY);

        if (gridSnapEnabled) {
          const originX = 24;
          const originY = MENU_BAR_HEIGHT + 22;
          nextX = Math.min(Math.max(originX + Math.round((nextX - originX) / DESKTOP_GRID_X) * DESKTOP_GRID_X, minX), maxX);
          nextY = Math.min(Math.max(originY + Math.round((nextY - originY) / DESKTOP_GRID_Y) * DESKTOP_GRID_Y, minY), maxY);
        }

        set((prev) => ({
          desktopIcons: prev.desktopIcons.map((icon) =>
            icon.id === iconId ? { ...icon, position: { x: nextX, y: nextY } } : icon
          ),
        }));
      },

      resetDesktopIcons: () => {
        set({
          desktopIcons: createInitialDesktopIcons(),
          selectedDesktopIconIds: [],
        });
      },

      moveIconToTrash: (iconId) => {
        const state = get();
        const icon = state.desktopIcons.find((i) => i.id === iconId);
        if (!icon || icon.appId === 'trash' || icon.inTrash) return;
        playOSSound('trash', state.settings.soundEnabled, state.settings.volume);

        set((prev) => ({
          desktopIcons: prev.desktopIcons.map((i) => (i.id === iconId ? { ...i, inTrash: true } : i)),
          selectedDesktopIconIds: prev.selectedDesktopIconIds.filter((id) => id !== iconId),
          trashItems: [
            {
              id: `trash-${icon.id}-${Date.now()}`,
              name: icon.label,
              kind: 'shortcut',
              deletedAt: 'Just now',
              iconAppId: icon.appId,
              originalIconId: icon.id,
              description: `Desktop shortcut to ${APP_DEFINITIONS[icon.appId].title}`,
            },
            ...prev.trashItems,
          ],
        }));
      },

      restoreTrashItem: (trashId) => {
        const state = get();
        const item = state.trashItems.find((t) => t.id === trashId);
        if (!item) return;
        playOSSound('open', state.settings.soundEnabled, state.settings.volume);

        set((prev) => ({
          trashItems: prev.trashItems.filter((t) => t.id !== trashId),
          desktopIcons: item.originalIconId
            ? prev.desktopIcons.map((icon) =>
              icon.id === item.originalIconId ? { ...icon, inTrash: false } : icon
            )
            : prev.desktopIcons,
        }));
      },

      restoreAllTrash: () => {
        const state = get();
        const shortcutIds = new Set(
          state.trashItems.map((t) => t.originalIconId).filter((id): id is string => Boolean(id))
        );
        set((prev) => ({
          trashItems: [],
          desktopIcons: prev.desktopIcons.map((icon) =>
            shortcutIds.has(icon.id) ? { ...icon, inTrash: false } : icon
          ),
        }));
      },

      emptyTrash: () => {
        const state = get();
        playOSSound('trash', state.settings.soundEnabled, state.settings.volume);
        set({ trashItems: [] });
      },

      updateSettings: (partial) => {
        set((prev) => ({
          settings: { ...prev.settings, ...partial },
        }));
      },

      resetSettings: () => {
        set({ settings: DEFAULT_SETTINGS });
      },

      setSpotlightOpen: (open) => {
        set({
          spotlightOpen: open,
          controlCenterOpen: false,
          notificationCenterOpen: false,
          activeMenuDropdown: null,
          contextMenu: null,
        });
      },

      addRecentSearch: (query) => {
        const trimmed = query.trim();
        if (!trimmed) return;
        set((prev) => ({
          recentSearches: [trimmed, ...prev.recentSearches.filter((q) => q !== trimmed)].slice(0, 5),
        }));
      },

      setControlCenterOpen: (open) => {
        set({
          controlCenterOpen: open,
          spotlightOpen: false,
          notificationCenterOpen: false,
          activeMenuDropdown: null,
          contextMenu: null,
        });
      },

      setNotificationCenterOpen: (open) => {
        set({
          notificationCenterOpen: open,
          spotlightOpen: false,
          controlCenterOpen: false,
          activeMenuDropdown: null,
          contextMenu: null,
        });
      },

      setActiveMenuDropdown: (menu) => {
        set({
          activeMenuDropdown: menu,
          contextMenu: null,
          controlCenterOpen: false,
          notificationCenterOpen: false,
        });
      },

      setContextMenu: (menu) => set({ contextMenu: menu }),

      openContextMenu: (x, y, items) => {
        set({
          contextMenu: { x, y, items },
          activeMenuDropdown: null,
          controlCenterOpen: false,
          notificationCenterOpen: false,
        });
      },

      setAboutModalOpen: (open) => set({ aboutModalOpen: open, activeMenuDropdown: null }),
      setMobileActiveApp: (appId) => set({ mobileActiveApp: appId }),

      dismissAllOverlays: () =>
        set({
          spotlightOpen: false,
          controlCenterOpen: false,
          notificationCenterOpen: false,
          activeMenuDropdown: null,
          contextMenu: null,
          aboutModalOpen: false,
        }),

      setFinderSection: (section) => set({ finderSection: section }),
      setSelectedProjectId: (id) => set({ selectedProjectId: id }),
      setSettingsTab: (tab) => set({ settingsTab: tab }),

      markAllNotificationsRead: () =>
        set((prev) => ({
          notifications: prev.notifications.map((n) => ({ ...n, read: true })),
        })),

      clearNotifications: () => set({ notifications: [] }),
    }),
    {
      name: 'macos-portfolio-os-v3',
      partialize: (state) => ({
        settings: state.settings,
        recentSearches: state.recentSearches,
      }),
    }
  )
);
