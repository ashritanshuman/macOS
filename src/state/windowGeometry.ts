import { APP_DEFINITIONS } from '@/config/apps.config';
import { AppId, DesktopIconItem, WindowState } from '@/shared/types/os';

export const MENU_BAR_HEIGHT = 28;
export const DOCK_BOTTOM_RESERVE = 88;
export const DESKTOP_GRID_X = 96;
export const DESKTOP_GRID_Y = 104;

export function getViewportDimensions() {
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

export function getCenteredPosition(size: { width: number; height: number }, cascadeOffset = 0) {
  const vp = getViewportDimensions();
  const usableH = vp.height - MENU_BAR_HEIGHT - DOCK_BOTTOM_RESERVE;
  const rawX = (vp.width - size.width) / 2 + cascadeOffset;
  const rawY = MENU_BAR_HEIGHT + Math.max(16, (usableH - size.height) / 2) + cascadeOffset;
  return clampWindowBounds({ x: rawX, y: rawY }, size, { width: 320, height: 240 }).position;
}

export function createInitialWindows(): Record<AppId, WindowState> {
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
