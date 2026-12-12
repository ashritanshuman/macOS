import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bluetooth,
  Moon,
  Settings,
  Sun,
  SunMedium,
  Volume2,
  VolumeX,
  Wifi,
  Sparkles,
} from 'lucide-react';
import { useOSStore } from '../../store/useOSStore';

export const ControlCenter: React.FC = () => {
  const isOpen = useOSStore((s) => s.controlCenterOpen);
  const settings = useOSStore((s) => s.settings);
  const updateSettings = useOSStore((s) => s.updateSettings);
  const setControlCenterOpen = useOSStore((s) => s.setControlCenterOpen);
  const openApp = useOSStore((s) => s.openApp);

  const panelRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (panelRef.current?.contains(target)) return;
      if (target.closest('[data-control-center-trigger="true"]')) return;
      setControlCenterOpen(false);
    };
    window.addEventListener('pointerdown', onPointerDown, true);
    return () => window.removeEventListener('pointerdown', onPointerDown, true);
  }, [isOpen, setControlCenterOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          ref={panelRef}
          role="dialog"
          aria-label="Control Center"
          data-testid="control-center"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, y: -8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          className="liquid-glass-menu fixed top-9 right-3 z-[900] w-[320px] rounded-2xl p-3 text-[var(--text-primary)]"
        >
          <div className="grid grid-cols-2 gap-2.5">
            {/* Connectivity Card */}
            <div className="liquid-glass-pill flex flex-col gap-2 rounded-xl p-2.5">
              <button
                type="button"
                onClick={() => updateSettings({ wifiEnabled: !settings.wifiEnabled })}
                className="flex items-center gap-2.5 text-left"
              >
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                    settings.wifiEnabled
                      ? 'bg-[var(--accent-color)] text-white'
                      : 'bg-[var(--surface-subtle)] text-[var(--text-muted)]'
                  }`}
                >
                  <Wifi size={15} />
                </span>
                <div>
                  <div className="text-[12.5px] font-semibold leading-tight">Wi-Fi</div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    {settings.wifiEnabled ? 'Connected' : 'Off'}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => updateSettings({ bluetoothEnabled: !settings.bluetoothEnabled })}
                className="flex items-center gap-2.5 text-left"
              >
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                    settings.bluetoothEnabled
                      ? 'bg-[var(--accent-color)] text-white'
                      : 'bg-[var(--surface-subtle)] text-[var(--text-muted)]'
                  }`}
                >
                  <Bluetooth size={15} />
                </span>
                <div>
                  <div className="text-[12.5px] font-semibold leading-tight">Bluetooth</div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    {settings.bluetoothEnabled ? 'On' : 'Off'}
                  </div>
                </div>
              </button>
            </div>

            {/* Focus + Appearance */}
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => updateSettings({ focusMode: !settings.focusMode })}
                className={`liquid-glass-pill flex flex-1 items-center gap-2.5 rounded-xl p-2.5 text-left transition-colors ${
                  settings.focusMode ? 'ring-1 ring-[var(--accent-color)]' : ''
                }`}
              >
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full ${
                    settings.focusMode
                      ? 'bg-indigo-500 text-white'
                      : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  <Moon size={15} />
                </span>
                <div>
                  <div className="text-[12.5px] font-semibold leading-tight">Focus</div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    {settings.focusMode ? 'Do Not Disturb' : 'Off'}
                  </div>
                </div>
              </button>

              <div className="liquid-glass-pill flex items-center justify-between rounded-xl p-1.5">
                {(['light', 'dark', 'auto'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => updateSettings({ appearance: mode })}
                    className={`flex flex-1 items-center justify-center gap-1 rounded-lg py-1 text-[11px] font-medium capitalize transition-colors ${
                      settings.appearance === mode
                        ? 'bg-[var(--accent-color)] text-white shadow-sm'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)]'
                    }`}
                  >
                    {mode === 'light' && <Sun size={11} />}
                    {mode === 'dark' && <Moon size={11} />}
                    {mode === 'auto' && <Sparkles size={11} />}
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Display Brightness Slider */}
          <div className="liquid-glass-pill mt-2.5 rounded-xl p-2.5">
            <div className="mb-1.5 flex items-center justify-between text-[11.5px] font-medium">
              <span className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                <SunMedium size={13} /> Display
              </span>
              <span className="tabular-nums text-[var(--text-muted)]">{settings.brightness}%</span>
            </div>
            <input
              type="range"
              aria-label="Display brightness"
              min={35}
              max={100}
              value={settings.brightness}
              onChange={(e) => updateSettings({ brightness: Number(e.target.value) })}
              className="h-1.5 w-full cursor-pointer accent-[var(--accent-color)]"
            />
          </div>

          {/* UI Sound Slider */}
          <div className="liquid-glass-pill mt-2.5 rounded-xl p-2.5">
            <div className="mb-1.5 flex items-center justify-between text-[11.5px] font-medium">
              <button
                type="button"
                onClick={() => updateSettings({ soundEnabled: !settings.soundEnabled })}
                className="flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                {settings.soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
                <span>UI Sound {settings.soundEnabled ? 'On' : 'Muted'}</span>
              </button>
              <span className="tabular-nums text-[var(--text-muted)]">{settings.volume}%</span>
            </div>
            <input
              type="range"
              aria-label="UI sound volume"
              min={0}
              max={100}
              value={settings.volume}
              onChange={(e) =>
                updateSettings({
                  volume: Number(e.target.value),
                  soundEnabled: Number(e.target.value) > 0,
                })
              }
              className="h-1.5 w-full cursor-pointer accent-[var(--accent-color)]"
            />
          </div>

          <button
            type="button"
            onClick={() => openApp('settings')}
            className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--surface-subtle)] py-2 text-[12.5px] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
          >
            <Settings size={14} /> Open System Settings
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
