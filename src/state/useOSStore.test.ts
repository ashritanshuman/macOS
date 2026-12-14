import { beforeEach, describe, expect, it } from 'vitest';
import { MENU_BAR_HEIGHT, useOSStore } from '@/state/useOSStore';

describe('useOSStore', () => {
  beforeEach(() => {
    useOSStore.getState().resetAllWindows();
    useOSStore.getState().resetDesktopIcons();
    useOSStore.getState().resetSettings();
    useOSStore.setState({
      spotlightOpen: false,
      controlCenterOpen: false,
      notificationCenterOpen: false,
      activeMenuDropdown: null,
      contextMenu: null,
    });
  });

  it('opens, focuses, minimizes, maximizes, and closes windows cleanly', () => {
    const store = useOSStore.getState();

    store.openApp('projects');
    let state = useOSStore.getState();
    expect(state.windows.projects.isOpen).toBe(true);
    expect(state.activeWindowId).toBe('projects');
    expect(state.windows.projects.zIndex).toBeGreaterThan(state.windows.finder.zIndex);

    store.minimizeWindow('projects');
    state = useOSStore.getState();
    expect(state.windows.projects.isMinimized).toBe(true);
    expect(state.activeWindowId).toBe('finder');

    store.toggleMaximizeWindow('finder');
    state = useOSStore.getState();
    expect(state.windows.finder.isMaximized).toBe(true);
    expect(state.windows.finder.snapZone).toBe('maximize');

    store.toggleMaximizeWindow('finder');
    state = useOSStore.getState();
    expect(state.windows.finder.isMaximized).toBe(false);

    store.closeWindow('finder');
    state = useOSStore.getState();
    expect(state.windows.finder.isOpen).toBe(false);
  });

  it('clamps window coordinates inside viewport and prevents title bar escaping top Menu Bar', () => {
    const store = useOSStore.getState();
    store.updateWindowBounds('finder', { x: 100, y: -200 });
    const win = useOSStore.getState().windows.finder;
    expect(win.position.y).toBeGreaterThanOrEqual(MENU_BAR_HEIGHT);
  });

  it('supports window snapping left and right', () => {
    const store = useOSStore.getState();
    store.snapWindow('finder', 'left');
    expect(useOSStore.getState().windows.finder.snapZone).toBe('left');
    store.snapWindow('finder', 'right');
    expect(useOSStore.getState().windows.finder.snapZone).toBe('right');
  });

  it('moves desktop icons to Trash and restores them back to the Desktop', () => {
    const store = useOSStore.getState();
    const initialTrashCount = store.trashItems.length;

    store.moveIconToTrash('icon-projects');
    let state = useOSStore.getState();
    expect(state.trashItems.length).toBe(initialTrashCount + 1);
    expect(state.desktopIcons.find((i) => i.id === 'icon-projects')?.inTrash).toBe(true);

    const trashedShortcut = state.trashItems.find((t) => t.originalIconId === 'icon-projects');
    expect(trashedShortcut).toBeDefined();

    state.restoreTrashItem(trashedShortcut!.id);
    state = useOSStore.getState();
    expect(state.desktopIcons.find((i) => i.id === 'icon-projects')?.inTrash).toBe(false);
  });

  it('updates settings reactively', () => {
    const store = useOSStore.getState();
    store.updateSettings({
      appearance: 'light',
      wallpaperId: 'sonoma-twilight',
      reducedMotion: true,
    });
    const s = useOSStore.getState().settings;
    expect(s.appearance).toBe('light');
    expect(s.wallpaperId).toBe('sonoma-twilight');
    expect(s.reducedMotion).toBe(true);
  });
});
