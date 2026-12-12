import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useOSStore } from '../../store/useOSStore';

export const ContextMenu: React.FC = () => {
  const contextMenu = useOSStore((s) => s.contextMenu);
  const setContextMenu = useOSStore((s) => s.setContextMenu);

  useEffect(() => {
    if (!contextMenu) return;
    const close = () => setContextMenu(null);
    window.addEventListener('pointerdown', close);
    return () => window.removeEventListener('pointerdown', close);
  }, [contextMenu, setContextMenu]);

  if (!contextMenu) return null;

  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  const menuW = 224;
  const estimatedH = contextMenu.items.length * 32 + 12;

  const left = Math.min(contextMenu.x, vw - menuW - 10);
  const top = Math.min(contextMenu.y, vh - estimatedH - 10);

  return (
    <AnimatePresence>
      <motion.div
        role="menu"
        data-testid="context-menu"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.12 }}
        style={{ left: Math.max(8, left), top: Math.max(32, top), width: menuW }}
        className="liquid-glass-menu fixed z-[990] rounded-xl p-1.5 text-[13px] text-[var(--text-primary)]"
      >
        {contextMenu.items.map((item) =>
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
                setContextMenu(null);
              }}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left transition-colors ${
                item.disabled
                  ? 'cursor-not-allowed opacity-40'
                  : item.danger
                  ? 'text-red-400 hover:bg-red-500/20'
                  : 'hover:bg-[var(--accent-color)] hover:text-white'
              }`}
            >
              <span>{item.label}</span>
              {item.shortcut && <span className="text-[11px] opacity-65">{item.shortcut}</span>}
            </button>
          )
        )}
      </motion.div>
    </AnimatePresence>
  );
};
