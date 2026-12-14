import React, { useState } from 'react';
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
  User,
  Wrench,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, isRealUrl } from '@/config/portfolio';
import { useOSStore } from '@/state/useOSStore';
import { FinderSection } from '@/shared/types/os';
import { downloadResumePdf } from '@/apps/resume/ResumeApp';

const SIDEBAR_ITEMS: { id: FinderSection; label: string; icon: React.ReactNode }[] = [
  { id: 'about', label: 'About Me', icon: <User size={15} /> },
  { id: 'projects', label: 'Projects', icon: <FolderGit2 size={15} /> },
  { id: 'skills', label: 'Skills', icon: <Wrench size={15} /> },
  { id: 'experience', label: 'Experience', icon: <Briefcase size={15} /> },
  { id: 'education', label: 'Education', icon: <GraduationCap size={15} /> },
  { id: 'contact', label: 'Contact', icon: <Mail size={15} /> },
];

const FinderApp: React.FC = () => {
  const activeSection = useOSStore((s) => s.finderSection);
  const setFinderSection = useOSStore((s) => s.setFinderSection);
  const openApp = useOSStore((s) => s.openApp);

  const [history, setHistory] = useState<FinderSection[]>([activeSection]);
  const [historyIdx, setHistoryIdx] = useState(0);

  const { profile, projects, skillCategories, experience } = PORTFOLIO_CONFIG;
  const hasRealImage =
    isRealUrl(profile.profileImage) || profile.profileImage.startsWith('/') || profile.profileImage.startsWith('data:');

  const navigateTo = (section: FinderSection) => {
    if (section === activeSection) return;
    const next = [...history.slice(0, historyIdx + 1), section];
    setHistory(next);
    setHistoryIdx(next.length - 1);
    setFinderSection(section);
  };

  const goBack = () => {
    if (historyIdx <= 0) return;
    const nextIdx = historyIdx - 1;
    setHistoryIdx(nextIdx);
    setFinderSection(history[nextIdx]);
  };

  const goForward = () => {
    if (historyIdx >= history.length - 1) return;
    const nextIdx = historyIdx + 1;
    setHistoryIdx(nextIdx);
    setFinderSection(history[nextIdx]);
  };

  const currentLabel = SIDEBAR_ITEMS.find((i) => i.id === activeSection)?.label ?? 'About Me';

  return (
    <div className="flex h-full w-full flex-col sm:flex-row">
      {/* Finder Sidebar */}
      <aside className="flex shrink-0 flex-row gap-1 overflow-x-auto border-b border-[var(--glass-border)] bg-[var(--glass-sidebar)] p-2.5 sm:w-48 sm:flex-col sm:border-r sm:border-b-0 sm:p-3">
        <div className="hidden px-2 py-1 text-[11px] font-semibold tracking-wide text-[var(--text-muted)] sm:block">
          Favorites
        </div>
        {SIDEBAR_ITEMS.map((item) => {
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigateTo(item.id)}
              className={`flex shrink-0 items-center gap-2 rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors ${
                active
                  ? 'bg-[var(--accent-color)] text-white shadow-sm'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span className={active ? 'text-white' : 'text-[var(--accent-color)]'}>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </aside>

      {/* Main Finder Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Toolbar & Breadcrumbs */}
        <div className="flex h-11 shrink-0 items-center justify-between border-b border-[var(--glass-border)] px-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Back"
                disabled={historyIdx <= 0}
                onClick={goBack}
                className="rounded-md p-1 text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] disabled:opacity-30"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                aria-label="Forward"
                disabled={historyIdx >= history.length - 1}
                onClick={goForward}
                className="rounded-md p-1 text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] disabled:opacity-30"
              >
                <ChevronRight size={16} />
              </button>
            </div>
            <div className="flex items-center gap-1.5 text-[12.5px] text-[var(--text-muted)]">
              <span>Portfolio</span>
              <span>/</span>
              <span className="font-semibold text-[var(--text-primary)]">{currentLabel}</span>
            </div>
          </div>

          <button
            type="button"
            data-testid="finder-download-resume"
            onClick={downloadResumePdf}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-color)] px-3 py-1 text-[12px] font-medium text-white shadow-sm transition-opacity hover:opacity-90"
          >
            <Download size={13} /> Download Resume
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="mac-scroll flex-1 overflow-y-auto p-5 sm:p-6">
          {activeSection === 'about' && (
            <div className="selectable-text space-y-5">
              {/* Profile Hero */}
              <div className="liquid-glass-pill flex flex-col items-start gap-5 rounded-2xl p-5 sm:flex-row sm:items-center">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-gradient-to-br from-[#0A84FF]/30 to-[#5E5CE6]/30 shadow-inner">
                  {hasRealImage ? (
                    <img
                      src={profile.profileImage}
                      alt={profile.name}
                      className="h-full w-full bg-white object-cover object-top"
                    />
                  ) : (
                    <span className="text-[22px] font-bold tracking-tight text-[var(--accent-color)]">
                      AA
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-[22px] font-bold tracking-tight text-[var(--text-primary)]">
                      {profile.name}
                    </h1>
                    <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11.5px] font-medium text-[var(--accent-color)]">
                      {profile.availability}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[14.5px] font-medium text-[var(--text-secondary)]">
                    {profile.role}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-[12px] text-[var(--text-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={13} /> {profile.location}
                    </span>
                    <span>·</span>
                    <span>{profile.email}</span>
                  </div>
                </div>
              </div>

              {/* Bio & Background */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="liquid-glass-pill rounded-2xl p-4">
                  <h3 className="text-[13px] font-semibold text-[var(--text-primary)]">Introduction</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                    {profile.bio}
                  </p>
                </div>

                <div className="liquid-glass-pill rounded-2xl p-4">
                  <h3 className="text-[13px] font-semibold text-[var(--text-primary)]">Personal Background</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                    {profile.background}
                  </p>
                </div>
              </div>

              {/* Current Focus & Interests */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="liquid-glass-pill rounded-2xl p-4">
                  <h3 className="flex items-center gap-1.5 text-[13px] font-semibold text-[var(--text-primary)]">
                    <Sparkles size={14} className="text-[var(--accent-color)]" /> Current Focus
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                    {profile.currentFocus}
                  </p>
                </div>

                <div className="liquid-glass-pill rounded-2xl p-4">
                  <h3 className="text-[13px] font-semibold text-[var(--text-primary)]">Interests</h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {profile.interests.map((interest, idx) => (
                      <span
                        key={idx}
                        className="rounded-lg border border-[var(--glass-border)] bg-[var(--surface-subtle)] px-2.5 py-1 text-[12px] font-medium text-[var(--text-secondary)]"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => openApp('projects')}
                  className="rounded-xl bg-[var(--surface-subtle)] px-3.5 py-2 text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  Explore Projects →
                </button>
                <button
                  type="button"
                  onClick={() => openApp('mail')}
                  className="rounded-xl bg-[var(--surface-subtle)] px-3.5 py-2 text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  Send Message →
                </button>
              </div>
            </div>
          )}

          {activeSection === 'projects' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-[17px] font-semibold">Projects Folder</h2>
                  <p className="text-[12.5px] text-[var(--text-muted)]">
                    {projects.length} items configured in src/data/portfolio.ts
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openApp('projects')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-color)] px-3 py-1.5 text-[12.5px] font-medium text-white"
                >
                  Open Projects App <ExternalLink size={13} />
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {projects.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => openApp('projects', { projectId: p.id })}
                    className="liquid-glass-pill rounded-xl p-4 text-left transition-colors hover:bg-[var(--surface-hover)]"
                  >
                    <div className="text-[14px] font-semibold text-[var(--text-primary)]">{p.title}</div>
                    <div className="mt-0.5 text-[12px] text-[var(--accent-color)]">{p.category}</div>
                    <p className="mt-1.5 line-clamp-2 text-[12.5px] text-[var(--text-secondary)]">
                      {p.summary}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'skills' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-[17px] font-semibold">Skills Directory</h2>
                  <p className="text-[12.5px] text-[var(--text-muted)]">
                    {skillCategories.length} categories
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openApp('skills')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-color)] px-3 py-1.5 text-[12.5px] font-medium text-white"
                >
                  Open Skills App <ExternalLink size={13} />
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {skillCategories.map((cat) => (
                  <div key={cat.id} className="liquid-glass-pill rounded-xl p-3.5">
                    <div className="text-[13.5px] font-semibold">{cat.title}</div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {cat.items.map((item, i) => (
                        <span
                          key={i}
                          className="rounded-md bg-[var(--surface-subtle)] px-2 py-0.5 text-[11.5px] text-[var(--text-secondary)]"
                        >
                          {item.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'experience' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-[17px] font-semibold">Experience Timeline</h2>
                  <p className="text-[12.5px] text-[var(--text-muted)]">
                    Work history, internships, and milestones
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openApp('experience')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-color)] px-3 py-1.5 text-[12.5px] font-medium text-white"
                >
                  Open Experience App <ExternalLink size={13} />
                </button>
              </div>
              <div className="space-y-2.5">
                {experience.map((exp) => (
                  <div key={exp.id} className="liquid-glass-pill rounded-xl p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[14px] font-semibold">{exp.title}</span>
                      <span className="text-[11.5px] text-[var(--text-muted)]">{exp.period}</span>
                    </div>
                    <div className="text-[12.5px] text-[var(--accent-color)]">{exp.organization}</div>
                    <p className="mt-1 text-[12.5px] text-[var(--text-secondary)]">{exp.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'education' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-[17px] font-semibold">Education & Responsibility</h2>
                  <p className="text-[12.5px] text-[var(--text-muted)]">
                    Academic degree & club leadership
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openApp('experience')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-color)] px-3 py-1.5 text-[12.5px] font-medium text-white"
                >
                  View Full Timeline <ExternalLink size={13} />
                </button>
              </div>
              <div className="space-y-3">
                {experience
                  .filter((e) => e.kind === 'education' || e.kind === 'responsibility')
                  .map((item) => (
                    <div key={item.id} className="liquid-glass-pill rounded-xl p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[14.5px] font-semibold">{item.title}</span>
                        <span className="text-[12px] text-[var(--text-muted)]">{item.period}</span>
                      </div>
                      <div className="mt-0.5 text-[13px] text-[var(--accent-color)]">
                        {item.organization}
                      </div>
                      <p className="mt-2 text-[13px] text-[var(--text-secondary)]">{item.summary}</p>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {activeSection === 'contact' && (
            <div className="space-y-4">
              <h2 className="text-[17px] font-semibold">Contact Channels</h2>
              <div className="liquid-glass-pill space-y-2.5 rounded-2xl p-4 text-[13.5px]">
                <div className="flex justify-between gap-4">
                  <span className="text-[var(--text-muted)]">Email</span>
                  <span className="selectable-text font-medium">{profile.email}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[var(--text-muted)]">GitHub</span>
                  <span className="selectable-text font-medium">{profile.github}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[var(--text-muted)]">LinkedIn</span>
                  <span className="selectable-text font-medium">{profile.linkedin}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openApp('mail')}
                className="rounded-xl bg-[var(--accent-color)] px-4 py-2 text-[13px] font-medium text-white"
              >
                Open Mail Compose Window
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FinderApp;
