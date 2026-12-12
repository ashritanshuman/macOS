import React, { useState } from 'react';
import { Award, Briefcase, ChevronDown, GraduationCap, MapPin } from 'lucide-react';
import { ExperienceKind, PORTFOLIO_CONFIG } from '../../data/portfolio';

const KIND_META: Record<ExperienceKind, { label: string; icon: React.ReactNode }> = {
  work: { label: 'Work', icon: <Briefcase size={14} /> },
  education: { label: 'Education', icon: <GraduationCap size={14} /> },
  responsibility: { label: 'Leadership', icon: <Award size={14} /> },
};

const ExperienceApp: React.FC = () => {
  const { experience, experienceSectionLabel } = PORTFOLIO_CONFIG;
  const [filter, setFilter] = useState<'all' | ExperienceKind>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    [experience[0]?.id ?? '']: true,
    [experience[1]?.id ?? '']: true,
    [experience[2]?.id ?? '']: true,
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const items = filter === 'all' ? experience : experience.filter((e) => e.kind === filter);

  return (
    <div className="flex h-full flex-col">
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--glass-border)] px-4 py-2.5">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'work', label: 'Work' },
              { id: 'responsibility', label: 'Positions of Responsibility' },
              { id: 'education', label: 'Education' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-lg px-2.5 py-1 text-[12px] font-medium transition-colors ${
                filter === tab.id
                  ? 'bg-[var(--accent-color)] text-white'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <span className="text-[11.5px] text-[var(--text-muted)]">{experienceSectionLabel}</span>
      </div>

      {/* Timeline */}
      <div className="mac-scroll selectable-text flex-1 overflow-y-auto p-5 sm:p-6">
        <div className="relative space-y-4 pl-6 before:absolute before:top-2 before:bottom-2 before:left-2.5 before:w-px before:bg-[var(--glass-border)]">
          {items.map((item) => {
            const isOpen = Boolean(expandedIds[item.id]);
            const meta = KIND_META[item.kind];
            return (
              <div key={item.id} className="relative">
                <span className="absolute top-4 -left-[22px] flex h-5 w-5 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--accent-color)] text-white shadow-sm">
                  {meta.icon}
                </span>

                <div className="liquid-glass-pill overflow-hidden rounded-2xl">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleExpand(item.id)}
                    className="flex w-full items-start justify-between gap-3 p-4 text-left transition-colors hover:bg-[var(--surface-subtle)]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[14.5px] font-semibold text-[var(--text-primary)]">
                          {item.title}
                        </h3>
                        <span className="rounded-md bg-[var(--accent-soft)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--accent-color)]">
                          {meta.label}
                        </span>
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[12.5px] text-[var(--text-secondary)]">
                        <span className="font-medium">{item.organization}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                          <MapPin size={12} /> {item.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span className="text-[12px] text-[var(--text-muted)]">{item.period}</span>
                      <ChevronDown
                        size={16}
                        className={`text-[var(--text-muted)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="border-t border-[var(--glass-border)] px-4 pt-3 pb-4 text-[13px] text-[var(--text-secondary)]">
                      <p className="leading-relaxed">{item.summary}</p>
                      <ul className="mt-2.5 list-disc space-y-1 pl-5">
                        {item.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="rounded-md bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ExperienceApp;
