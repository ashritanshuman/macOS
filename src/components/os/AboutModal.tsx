import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';
import { useOSStore } from '../../store/useOSStore';

export const AboutModal: React.FC = () => {
  const isOpen = useOSStore((s) => s.aboutModalOpen);
  const setAboutModalOpen = useOSStore((s) => s.setAboutModalOpen);
  const openApp = useOSStore((s) => s.openApp);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[960] flex items-center justify-center bg-black/30 px-4 backdrop-blur-[2px]"
          onClick={() => setAboutModalOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-label="About This Portfolio"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="liquid-glass-menu relative w-full max-w-[360px] rounded-2xl p-6 text-center text-[var(--text-primary)]"
          >
            <button
              type="button"
              aria-label="Close About dialog"
              onClick={() => setAboutModalOpen(false)}
              className="absolute top-3.5 left-3.5 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]"
            >
              <X size={13} />
            </button>

            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0A84FF] to-[#5E5CE6] text-xl font-bold text-white shadow-lg">
              OS
            </div>
            <h3 className="text-[18px] font-bold tracking-tight">Portfolio OS</h3>
            <p className="text-[12.5px] text-[var(--text-muted)]">Liquid Glass Edition · 2026</p>

            <div className="liquid-glass-pill mt-4 space-y-1.5 rounded-xl p-3 text-left text-[12px]">
              <div className="flex justify-between gap-3">
                <span className="text-[var(--text-muted)]">Owner</span>
                <span className="font-medium">{PORTFOLIO_CONFIG.profile.name}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-[var(--text-muted)]">Role</span>
                <span className="font-medium">{PORTFOLIO_CONFIG.profile.role}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-[var(--text-muted)]">Architecture</span>
                <span className="font-medium">React + TypeScript + Motion</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setAboutModalOpen(false);
                openApp('finder');
              }}
              className="mt-4 w-full rounded-xl bg-[var(--accent-color)] py-2 text-[13px] font-medium text-white shadow-sm transition-opacity hover:opacity-90"
            >
              Open Finder Profile
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
