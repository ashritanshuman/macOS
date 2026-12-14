import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, CheckCheck, Trash2 } from 'lucide-react';
import { useOSStore } from '@/state/useOSStore';
import { AppIcon } from '@/os/dock/AppIcons';

export const NotificationCenter: React.FC = () => {
  const isOpen = useOSStore((s) => s.notificationCenterOpen);
  const notifications = useOSStore((s) => s.notifications);
  const openApp = useOSStore((s) => s.openApp);
  const setNotificationCenterOpen = useOSStore((s) => s.setNotificationCenterOpen);
  const markAllNotificationsRead = useOSStore((s) => s.markAllNotificationsRead);
  const clearNotifications = useOSStore((s) => s.clearNotifications);

  const panelRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (panelRef.current?.contains(target)) return;
      if (target.closest('[data-notification-center-trigger="true"]')) return;
      setNotificationCenterOpen(false);
    };
    window.addEventListener('pointerdown', onPointerDown, true);
    return () => window.removeEventListener('pointerdown', onPointerDown, true);
  }, [isOpen, setNotificationCenterOpen]);

  const today = new Date();
  const weekday = today.toLocaleDateString([], { weekday: 'long' });
  const monthDay = today.toLocaleDateString([], { month: 'long', day: 'numeric' });

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          ref={panelRef}
          role="dialog"
          aria-label="Notification Center"
          data-testid="notification-center"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 32 }}
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          className="liquid-glass-menu fixed top-9 right-3 bottom-24 z-[900] flex w-[330px] max-w-[calc(100vw-24px)] flex-col rounded-2xl p-3.5 text-[var(--text-primary)]"
        >
          {/* Calendar Widget */}
          <div className="liquid-glass-pill mb-3 rounded-xl p-3.5">
            <div className="text-[11px] font-semibold tracking-wide text-red-400 uppercase">
              {weekday}
            </div>
            <div className="text-[22px] font-bold tracking-tight">{monthDay}</div>
            <div className="mt-1 text-[12px] text-[var(--text-muted)]">
              Interactive macOS Liquid Glass Portfolio
            </div>
          </div>

          <div className="mb-2 flex items-center justify-between px-1">
            <span className="flex items-center gap-1.5 text-[12.5px] font-semibold">
              <Bell size={13} /> Notifications
            </span>
            <div className="flex items-center gap-1">
              {notifications.length > 0 && (
                <>
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    title="Mark all as read"
                    className="rounded-md p-1 text-[var(--text-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]"
                  >
                    <CheckCheck size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={clearNotifications}
                    title="Clear all"
                    className="rounded-md p-1 text-[var(--text-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]"
                  >
                    <Trash2 size={13} />
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="mac-scroll flex flex-1 flex-col gap-2 overflow-y-auto pr-0.5">
            {notifications.length === 0 ? (
              <div className="flex flex-1 items-center justify-center text-[12.5px] text-[var(--text-muted)]">
                No new notifications
              </div>
            ) : (
              notifications.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => openApp(n.appId)}
                  className="liquid-glass-pill flex items-start gap-2.5 rounded-xl p-2.5 text-left transition-colors hover:bg-[var(--surface-hover)]"
                >
                  <AppIcon appId={n.appId} size={28} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-[12.5px] font-semibold">{n.title}</span>
                      <span className="shrink-0 text-[10.5px] text-[var(--text-muted)]">{n.time}</span>
                    </div>
                    <p className="mt-0.5 text-[12px] leading-snug text-[var(--text-secondary)]">
                      {n.body}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
