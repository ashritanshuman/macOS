import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Clock,
  CornerDownLeft,
  FolderGit2,
  Search,
  Sparkles,
  Wrench,
  Briefcase,
} from 'lucide-react';
import { AppId, FinderSection } from '@/shared/types/os';
import { PORTFOLIO_CONFIG } from '@/config/portfolio';
import { APP_DEFINITIONS, DOCK_APP_ORDER, useOSStore } from '@/state/useOSStore';
import { AppIcon } from '@/os/dock/AppIcons';

interface SpotlightResult {
  id: string;
  category: 'Applications' | 'Projects' | 'Skills' | 'Experience' | 'Actions';
  title: string;
  subtitle: string;
  appId: AppId;
  projectId?: string;
  finderSection?: FinderSection;
  action?: () => void;
}

function highlightMatch(text: string, query: string): React.ReactNode {
  const q = query.trim();
  if (!q) return text;
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="rounded bg-[var(--accent-soft)] px-0.5 text-[var(--accent-color)]">
        {text.slice(idx, idx + q.length)}
      </mark>
      {text.slice(idx + q.length)}
    </>
  );
}

export const Spotlight: React.FC = () => {
  const isOpen = useOSStore((s) => s.spotlightOpen);
  const recentSearches = useOSStore((s) => s.recentSearches);
  const settings = useOSStore((s) => s.settings);
  const setSpotlightOpen = useOSStore((s) => s.setSpotlightOpen);
  const openApp = useOSStore((s) => s.openApp);
  const addRecentSearch = useOSStore((s) => s.addRecentSearch);
  const updateSettings = useOSStore((s) => s.updateSettings);

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const allItems = useMemo<SpotlightResult[]>(() => {
    const appResults: SpotlightResult[] = DOCK_APP_ORDER.map((appId) => ({
      id: `app-${appId}`,
      category: 'Applications',
      title: APP_DEFINITIONS[appId].title,
      subtitle: 'Open application window',
      appId,
    }));

    const projectResults: SpotlightResult[] = PORTFOLIO_CONFIG.projects.map((p) => ({
      id: `proj-${p.id}`,
      category: 'Projects',
      title: p.title,
      subtitle: `${p.category} · ${p.technologies.join(', ')}`,
      appId: 'projects',
      projectId: p.id,
    }));

    const skillResults: SpotlightResult[] = PORTFOLIO_CONFIG.skillCategories.flatMap((cat) =>
      cat.items.map((item, idx) => ({
        id: `skill-${cat.id}-${idx}`,
        category: 'Skills' as const,
        title: item.name,
        subtitle: `${cat.title} · ${item.level}`,
        appId: 'skills' as const,
      }))
    );

    const expResults: SpotlightResult[] = PORTFOLIO_CONFIG.experience.map((exp) => ({
      id: `exp-${exp.id}`,
      category: 'Experience',
      title: exp.title,
      subtitle: `${exp.organization} · ${exp.period}`,
      appId: 'experience',
    }));

    const actionResults: SpotlightResult[] = [
      {
        id: 'act-theme',
        category: 'Actions',
        title: settings.appearance === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        subtitle: 'Toggle macOS appearance',
        appId: 'settings',
        action: () =>
          updateSettings({ appearance: settings.appearance === 'dark' ? 'light' : 'dark' }),
      },
      {
        id: 'act-wallpaper',
        category: 'Actions',
        title: 'Change Wallpaper',
        subtitle: 'Open System Settings → Wallpaper',
        appId: 'settings',
        action: () => openApp('settings', { settingsTab: 'wallpaper' }),
      },
    ];

    return [...appResults, ...projectResults, ...skillResults, ...expResults, ...actionResults];
  }, [openApp, settings.appearance, updateSettings]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return allItems.slice(0, 7);
    }
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [allItems, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const executeResult = (item: SpotlightResult) => {
    if (query.trim()) {
      addRecentSearch(query.trim());
    }
    if (item.action) {
      item.action();
      setSpotlightOpen(false);
    } else {
      openApp(item.appId, {
        projectId: item.projectId,
        finderSection: item.finderSection,
      });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      executeResult(filtered[selectedIndex]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setSpotlightOpen(false);
    }
  };

  const getCategoryIcon = (item: SpotlightResult) => {
    if (item.category === 'Applications') {
      return <AppIcon appId={item.appId} size={26} />;
    }
    if (item.category === 'Projects') return <FolderGit2 size={18} className="text-[var(--accent-color)]" />;
    if (item.category === 'Skills') return <Wrench size={18} className="text-purple-400" />;
    if (item.category === 'Experience') return <Briefcase size={18} className="text-amber-400" />;
    return <Sparkles size={18} className="text-[var(--accent-color)]" />;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[950] flex items-start justify-center bg-black/25 px-4 pt-[14vh] backdrop-blur-[2px]"
          onClick={() => setSpotlightOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-label="Spotlight Search"
            data-testid="spotlight-modal"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="liquid-glass-menu w-full max-w-[620px] overflow-hidden rounded-2xl"
          >
            {/* Search Bar */}
            <div className="flex items-center gap-3 border-b border-[var(--glass-border)] px-4 py-3.5">
              <Search size={20} className="shrink-0 text-[var(--text-secondary)]" />
              <input
                ref={inputRef}
                type="text"
                data-testid="spotlight-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Spotlight Search — apps, projects, skills, experience…"
                className="w-full border-0 bg-transparent text-[17px] font-normal text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:outline-none focus-visible:outline-none"
              />
              <kbd className="rounded-md border border-[var(--glass-border)] px-1.5 py-0.5 text-[11px] text-[var(--text-muted)]">
                ESC
              </kbd>
            </div>

            {/* Recent Searches when empty */}
            {!query.trim() && recentSearches.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 border-b border-[var(--glass-border)] px-4 py-2 text-[12px]">
                <span className="flex items-center gap-1 text-[var(--text-muted)]">
                  <Clock size={12} /> Recent:
                </span>
                {recentSearches.map((recent) => (
                  <button
                    key={recent}
                    type="button"
                    onClick={() => setQuery(recent)}
                    className="rounded-full bg-[var(--surface-subtle)] px-2.5 py-0.5 text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
                  >
                    {recent}
                  </button>
                ))}
              </div>
            )}

            {/* Results */}
            <div className="mac-scroll max-h-[360px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center text-[13.5px] text-[var(--text-muted)]">
                  No results matching “{query}”
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => executeResult(item)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition-colors ${
                        active
                          ? 'bg-[var(--accent-color)] text-white'
                          : 'text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
                          {getCategoryIcon(item)}
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-[13.5px] font-medium">
                            {active ? item.title : highlightMatch(item.title, query)}
                          </div>
                          <div
                            className={`truncate text-[11.5px] ${
                              active ? 'text-white/80' : 'text-[var(--text-muted)]'
                            }`}
                          >
                            {item.category} · {item.subtitle}
                          </div>
                        </div>
                      </div>
                      {active ? (
                        <CornerDownLeft size={14} className="shrink-0 opacity-90" />
                      ) : (
                        <ArrowRight size={13} className="shrink-0 opacity-35" />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
