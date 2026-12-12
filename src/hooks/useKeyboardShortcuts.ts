import { useEffect } from 'react';
import { useOSStore } from '../store/useOSStore';

export function useKeyboardShortcuts() {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;
      const key = e.key.toLowerCase();
      const state = useOSStore.getState();

      // Cmd/Ctrl + K -> Toggle Spotlight
      if (mod && key === 'k') {
        e.preventDefault();
        state.setSpotlightOpen(!state.spotlightOpen);
        return;
      }

      // Escape -> Close topmost overlay / dropdown / context menu
      if (e.key === 'Escape') {
        if (
          state.contextMenu ||
          state.activeMenuDropdown ||
          state.spotlightOpen ||
          state.controlCenterOpen ||
          state.notificationCenterOpen ||
          state.aboutModalOpen
        ) {
          e.preventDefault();
          state.dismissAllOverlays();
        }
        return;
      }

      // Avoid hijacking browser shortcuts when typing in inputs unless Cmd/Ctrl+W/M
      const target = e.target as HTMLElement | null;
      const isEditing =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if (mod && key === 'w' && state.activeWindowId) {
        e.preventDefault();
        state.closeWindow(state.activeWindowId);
        return;
      }

      if (mod && key === 'm' && state.activeWindowId && !isEditing) {
        e.preventDefault();
        state.minimizeWindow(state.activeWindowId);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
}
