import { AppId } from '@/shared/types/os';

const dockElements = new Map<AppId, HTMLElement>();

export function setDockIconElement(appId: AppId, el: HTMLElement | null) {
  if (!el) {
    dockElements.delete(appId);
    return;
  }
  dockElements.set(appId, el);
}

export function getDockIconRect(appId: AppId): DOMRect | null {
  const el = dockElements.get(appId);
  if (!el) return null;
  return el.getBoundingClientRect();
}
