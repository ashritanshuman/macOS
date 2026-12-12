import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Globe, Lock, RefreshCw } from 'lucide-react';
import { PORTFOLIO_CONFIG, isRealUrl } from '../../data/portfolio';
import { useOSStore } from '../../store/useOSStore';

const SafariApp: React.FC = () => {
  const openApp = useOSStore((s) => s.openApp);
  const { safariBookmarks, profile } = PORTFOLIO_CONFIG;
  const [selectedUrl, setSelectedUrl] = useState(safariBookmarks[0]?.url ?? 'https://github.com/ashritanshuman');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyLink = (id: string, value: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <div className="flex h-full flex-col">
      {/* Safari Toolbar */}
      <div className="flex items-center gap-3 border-b border-[var(--glass-border)] px-4 py-2.5">
        <div className="flex flex-1 items-center gap-2 rounded-xl border border-[var(--glass-border)] bg-[var(--surface-subtle)] px-3 py-1.5 text-[12.5px]">
          <Lock size={12.5} className="shrink-0 text-[var(--text-muted)]" />
          <span className="truncate text-[var(--text-secondary)]">{selectedUrl}</span>
          <RefreshCw size={12.5} className="ml-auto shrink-0 text-[var(--text-muted)]" />
        </div>
      </div>

      {/* Start Page Content */}
      <div className="mac-scroll flex-1 overflow-y-auto p-6">
        <div className="mx-auto max-w-2xl space-y-6">
          <div>
            <h2 className="text-[19px] font-bold tracking-tight">Favorites & External Links</h2>
            <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
              Curated profiles, live project deployments, and external links for {profile.name}.
            </p>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            {safariBookmarks.map((bookmark) => {
              const real = isRealUrl(bookmark.url);
              return (
                <div
                  key={bookmark.id}
                  onMouseEnter={() => setSelectedUrl(bookmark.url)}
                  className="liquid-glass-pill flex flex-col justify-between rounded-2xl p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-color)]">
                          <Globe size={16} />
                        </span>
                        <h3 className="text-[14px] font-semibold">{bookmark.title}</h3>
                      </div>
                      <span className="rounded-md bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]">
                        {bookmark.badge}
                      </span>
                    </div>
                    <p className="mt-2 text-[12.5px] text-[var(--text-secondary)]">
                      {bookmark.subtitle}
                    </p>
                    <div className="selectable-text mt-2 truncate rounded-lg bg-[var(--surface-subtle)] px-2.5 py-1.5 text-[12px] text-[var(--text-muted)]">
                      {bookmark.url}
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => copyLink(bookmark.id, bookmark.url)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--surface-subtle)] px-2.5 py-1.5 text-[12px] font-medium hover:bg-[var(--surface-hover)]"
                    >
                      {copiedId === bookmark.id ? (
                        <>
                          <Check size={13} className="text-emerald-400" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy size={13} /> Copy
                        </>
                      )}
                    </button>

                    {real ? (
                      <a
                        href={bookmark.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-color)] px-3 py-1.5 text-[12px] font-medium text-white"
                      >
                        Visit Site <ExternalLink size={13} />
                      </a>
                    ) : bookmark.id === 'resume' ? (
                      <button
                        type="button"
                        onClick={() => openApp('resume')}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-color)] px-3 py-1.5 text-[12px] font-medium text-white"
                      >
                        Open Resume App
                      </button>
                    ) : (
                      <span className="flex-1 text-right text-[11px] text-[var(--text-muted)]">
                        Add https:// URL to open
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafariApp;
