export type AppId =
  | 'finder'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'resume'
  | 'terminal'
  | 'safari'
  | 'mail'
  | 'settings'
  | 'trash';

export type AppearanceMode = 'light' | 'dark' | 'auto';

export type AccentColorId =
  | 'blue'
  | 'purple'
  | 'pink'
  | 'red'
  | 'orange'
  | 'green'
  | 'graphite';

export type SnapZone = 'left' | 'right' | 'maximize' | null;

export interface WindowBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface WindowState {
  appId: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
  minSize: { width: number; height: number };
  preMaximizeBounds?: WindowBounds;
  zIndex: number;
  snapZone: SnapZone;
  launchCount: number;
}

export interface DesktopIconItem {
  id: string;
  appId: AppId;
  label: string;
  position: { x: number; y: number };
  inTrash: boolean;
}

export interface TrashItem {
  id: string;
  name: string;
  kind: 'shortcut' | 'document' | 'note';
  deletedAt: string;
  iconAppId?: AppId;
  originalIconId?: string;
  description: string;
}

export interface ContextMenuItem {
  id: string;
  label?: string;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
  divider?: boolean;
  onSelect?: () => void;
}

export interface ContextMenuState {
  x: number;
  y: number;
  items: ContextMenuItem[];
}

export interface NotificationItem {
  id: string;
  appId: AppId;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

export interface OSSettings {
  appearance: AppearanceMode;
  accentColor: AccentColorId;
  wallpaperId: string;
  customWallpaperUrl: string;
  dockSize: number;
  dockMagnification: boolean;
  dockAutoHide: boolean;
  showDesktopIcons: boolean;
  gridSnapEnabled: boolean;
  animationsEnabled: boolean;
  reducedMotion: boolean;
  windowSnapping: boolean;
  soundEnabled: boolean;
  brightness: number;
  volume: number;
  wifiEnabled: boolean;
  bluetoothEnabled: boolean;
  focusMode: boolean;
}

export type FinderSection =
  | 'about'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'education'
  | 'contact';

export type ViewportMode = 'desktop' | 'tablet' | 'mobile';
