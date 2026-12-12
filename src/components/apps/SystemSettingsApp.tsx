import React, { useState } from 'react';
import {
  Accessibility,
  AppWindow as AppWindowIcon,
  Image as ImageIcon,
  Monitor,
  Palette,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { ACCENT_COLORS, WALLPAPERS } from '../../data/wallpapers';
import { useOSStore } from '../../store/useOSStore';
import { AccentColorId } from '../../types/os';

const TABS = [
  { id: 'appearance', label: 'Appearance', icon: <Palette size={15} /> },
  { id: 'wallpaper', label: 'Wallpaper', icon: <ImageIcon size={15} /> },
  { id: 'dock', label: 'Dock', icon: <AppWindowIcon size={15} /> },
  { id: 'desktop', label: 'Desktop & Windows', icon: <Monitor size={15} /> },
  { id: 'accessibility', label: 'Motion', icon: <Accessibility size={15} /> },
  { id: 'sound', label: 'Sound', icon: <Volume2 size={15} /> },
] as const;

const ToggleRow: React.FC<{
  label: string;
  description: string;
  checked: boolean;
  onChange: (val: boolean) => void;
}> = ({ label, description, checked, onChange }) => (
  <div className="flex items-center justify-between gap-4 py-2.5">
    <div>
      <div className="text-[13.5px] font-medium">{label}</div>
      <div className="text-[12px] text-[var(--text-muted)]">{description}</div>
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-10 shrink-0 rounded-full transition-colors ${checked ? 'bg-[var(--accent-color)]' : 'bg-[var(--glass-border)]'
        }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-4' : 'translate-x-0'
          }`}
      />
    </button>
  </div>
);

const SystemSettingsApp: React.FC = () => {
  const settings = useOSStore((s) => s.settings);
  const activeTab = useOSStore((s) => s.settingsTab);
  const setSettingsTab = useOSStore((s) => s.setSettingsTab);
  const updateSettings = useOSStore((s) => s.updateSettings);
  const resetSettings = useOSStore((s) => s.resetSettings);
  const resetDesktopIcons = useOSStore((s) => s.resetDesktopIcons);
  const resetAllWindows = useOSStore((s) => s.resetAllWindows);

  const [customUrlInput, setCustomUrlInput] = useState(settings.customWallpaperUrl);

  return (
    <div className="flex h-full flex-col sm:flex-row">
      {/* Settings Sidebar */}
      <aside className="flex shrink-0 flex-row gap-1 overflow-x-auto border-b border-[var(--glass-border)] bg-[var(--glass-sidebar)] p-2.5 sm:w-52 sm:flex-col sm:border-r sm:border-b-0 sm:p-3">
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSettingsTab(tab.id)}
              className={`flex shrink-0 items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors ${active
                  ? 'bg-[var(--accent-color)] text-white shadow-sm'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]'
                }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </aside>

      {/* Panel Body */}
      <div className="mac-scroll flex-1 overflow-y-auto p-5 sm:p-6">
        {activeTab === 'appearance' && (
          <div className="space-y-5">
            <div>
              <h2 className="text-[17px] font-semibold">Appearance</h2>
              <p className="text-[12.5px] text-[var(--text-muted)]">
                Adjust system theme and Liquid Glass accent tinting.
              </p>
            </div>

            <div className="liquid-glass-pill rounded-2xl p-4">
              <div className="mb-3 text-[13px] font-medium">Theme Mode</div>
              <div className="grid grid-cols-3 gap-3">
                {(
                  [
                    { id: 'light', label: 'Light', preview: 'bg-gradient-to-br from-slate-100 to-white text-slate-900' },
                    { id: 'dark', label: 'Dark', preview: 'bg-gradient-to-br from-slate-900 to-zinc-800 text-white' },
                    { id: 'auto', label: 'Auto', preview: 'bg-gradient-to-r from-slate-100 via-slate-400 to-slate-900 text-white' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    data-testid={`appearance-${item.id}`}
                    onClick={() => updateSettings({ appearance: item.id })}
                    className={`rounded-xl border p-2 text-center transition-all ${settings.appearance === item.id
                        ? 'border-[var(--accent-color)] ring-2 ring-[var(--accent-ring)]'
                        : 'border-[var(--glass-border)] hover:bg-[var(--surface-subtle)]'
                      }`}
                  >
                    <div className={`mb-2 h-12 rounded-lg border border-black/10 ${item.preview}`} />
                    <span className="text-[12.5px] font-medium">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="liquid-glass-pill rounded-2xl p-4">
              <div className="mb-3 text-[13px] font-medium">Accent Color</div>
              <div className="flex flex-wrap gap-3">
                {(Object.keys(ACCENT_COLORS) as AccentColorId[]).map((id) => {
                  const color = ACCENT_COLORS[id];
                  const active = settings.accentColor === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-label={`Accent color ${color.label}`}
                      onClick={() => updateSettings({ accentColor: id })}
                      className="flex flex-col items-center gap-1"
                    >
                      <span
                        className={`h-7 w-7 rounded-full border border-white/40 shadow-sm transition-transform ${active ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-transparent' : ''
                          }`}
                        style={{ backgroundColor: color.hex }}
                      />
                      <span className="text-[11px] text-[var(--text-muted)]">{color.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'wallpaper' && (
          <div className="space-y-5">
            <div>
              <h2 className="text-[17px] font-semibold">Wallpaper</h2>
              <p className="text-[12.5px] text-[var(--text-muted)]">
                Wallpapers dynamically tint translucent windows and ambient depth.
              </p>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {WALLPAPERS.map((wp) => {
                const active = settings.wallpaperId === wp.id && !settings.customWallpaperUrl;
                return (
                  <button
                    key={wp.id}
                    type="button"
                    data-testid={`wallpaper-${wp.id}`}
                    onClick={() =>
                      updateSettings({
                        wallpaperId: wp.id,
                        customWallpaperUrl: '',
                      })
                    }
                    className={`liquid-glass-pill overflow-hidden rounded-2xl p-2 text-left transition-all ${active ? 'ring-2 ring-[var(--accent-color)]' : 'hover:bg-[var(--surface-hover)]'
                      }`}
                  >
                    <div
                      className="h-24 w-full rounded-xl"
                      style={{ background: wp.previewGradient }}
                    />
                    <div className="mt-2 flex items-center justify-between px-1">
                      <span className="text-[13px] font-semibold">{wp.name}</span>
                      <span className="text-[11px] text-[var(--text-muted)]">{wp.styleLabel}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="liquid-glass-pill rounded-2xl p-4">
              <div className="text-[13px] font-medium">Custom Image Wallpaper URL</div>
              <div className="mt-2 flex gap-2">
                <input
                  type="url"
                  value={customUrlInput}
                  onChange={(e) => setCustomUrlInput(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="flex-1 rounded-xl border border-[var(--glass-border)] bg-[var(--surface-subtle)] px-3 py-1.5 text-[12.5px] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => updateSettings({ customWallpaperUrl: customUrlInput.trim() })}
                  className="rounded-xl bg-[var(--accent-color)] px-3.5 py-1.5 text-[12.5px] font-medium text-white"
                >
                  Apply
                </button>
                {settings.customWallpaperUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setCustomUrlInput('');
                      updateSettings({ customWallpaperUrl: '' });
                    }}
                    className="rounded-xl bg-[var(--surface-subtle)] px-3 py-1.5 text-[12.5px]"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'dock' && (
          <div className="space-y-4">
            <h2 className="text-[17px] font-semibold">Dock Preferences</h2>
            <div className="liquid-glass-pill divide-y divide-[var(--glass-border)] rounded-2xl px-4 py-2">
              <div className="py-3">
                <div className="mb-2 flex justify-between text-[13px] font-medium">
                  <span>Dock Icon Size</span>
                  <span className="tabular-nums text-[var(--text-muted)]">{settings.dockSize}px</span>
                </div>
                <input
                  type="range"
                  min={40}
                  max={68}
                  value={settings.dockSize}
                  onChange={(e) => updateSettings({ dockSize: Number(e.target.value) })}
                  className="h-1.5 w-full cursor-pointer accent-[var(--accent-color)]"
                />
              </div>

              <ToggleRow
                label="Magnification"
                description="Scale Dock icons smoothly as the pointer glides across them."
                checked={settings.dockMagnification}
                onChange={(val) => updateSettings({ dockMagnification: val })}
              />

              <ToggleRow
                label="Automatically hide and show the Dock"
                description="Slide Dock down when not hovered to maximize workspace."
                checked={settings.dockAutoHide}
                onChange={(val) => updateSettings({ dockAutoHide: val })}
              />
            </div>
          </div>
        )}

        {activeTab === 'desktop' && (
          <div className="space-y-4">
            <h2 className="text-[17px] font-semibold">Desktop & Window Behavior</h2>
            <div className="liquid-glass-pill divide-y divide-[var(--glass-border)] rounded-2xl px-4 py-1">
              <ToggleRow
                label="Show Desktop Icons"
                description="Display portfolio shortcuts directly on the wallpaper."
                checked={settings.showDesktopIcons}
                onChange={(val) => updateSettings({ showDesktopIcons: val })}
              />
              <ToggleRow
                label="Snap Desktop Icons to Grid"
                description="Align dragged desktop icons neatly onto grid cells."
                checked={settings.gridSnapEnabled}
                onChange={(val) => updateSettings({ gridSnapEnabled: val })}
              />
              <ToggleRow
                label="Edge Window Snapping"
                description="Tile windows left, right, or maximize when dragged to screen edges."
                checked={settings.windowSnapping}
                onChange={(val) => updateSettings({ windowSnapping: val })}
              />
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={resetDesktopIcons}
                className="rounded-xl bg-[var(--surface-subtle)] px-3.5 py-2 text-[12.5px] font-medium hover:bg-[var(--surface-hover)]"
              >
                Reset Desktop Icon Positions
              </button>
              <button
                type="button"
                onClick={resetAllWindows}
                className="rounded-xl bg-[var(--surface-subtle)] px-3.5 py-2 text-[12.5px] font-medium hover:bg-[var(--surface-hover)]"
              >
                Reset Window Layout
              </button>
              <button
                type="button"
                onClick={resetSettings}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--surface-subtle)] px-3.5 py-2 text-[12.5px] font-medium text-red-400 hover:bg-red-500/15"
              >
                <RotateCcw size={13} /> Restore Defaults
              </button>
            </div>
          </div>
        )}

        {activeTab === 'accessibility' && (
          <div className="space-y-4">
            <h2 className="text-[17px] font-semibold">Motion & Accessibility</h2>
            <div className="liquid-glass-pill divide-y divide-[var(--glass-border)] rounded-2xl px-4 py-1">
              <ToggleRow
                label="Animations & Ambient Wallpaper Drift"
                description="Enable spring-based window transitions and subtle background motion."
                checked={settings.animationsEnabled}
                onChange={(val) => updateSettings({ animationsEnabled: val })}
              />
              <ToggleRow
                label="Reduce Motion"
                description="Minimize spring bounces, Dock magnification, and animated transitions."
                checked={settings.reducedMotion}
                onChange={(val) => updateSettings({ reducedMotion: val })}
              />
            </div>
          </div>
        )}

        {activeTab === 'sound' && (
          <div className="space-y-4">
            <h2 className="text-[17px] font-semibold">Sound Effects</h2>
            <div className="liquid-glass-pill divide-y divide-[var(--glass-border)] rounded-2xl px-4 py-1">
              <ToggleRow
                label="Play User Interface Sound Effects"
                description="Synthesize subtle macOS-inspired audio cues on window open, minimize, and trash."
                checked={settings.soundEnabled}
                onChange={(val) => updateSettings({ soundEnabled: val })}
              />
              <div className="py-3">
                <div className="mb-2 flex justify-between text-[13px] font-medium">
                  <span>Effect Volume</span>
                  <span className="tabular-nums text-[var(--text-muted)]">{settings.volume}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={settings.volume}
                  onChange={(e) => updateSettings({ volume: Number(e.target.value) })}
                  className="h-1.5 w-full cursor-pointer accent-[var(--accent-color)]"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SystemSettingsApp;
