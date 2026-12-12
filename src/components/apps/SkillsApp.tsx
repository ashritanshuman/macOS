import React, { useState } from 'react';
import { Code2, Database, Layers, Palette, Server, Terminal } from 'lucide-react';
import { PORTFOLIO_CONFIG, SkillLevel } from '../../data/portfolio';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  languages: <Code2 size={16} />,
  frontend: <Layers size={16} />,
  backend: <Server size={16} />,
  databases: <Database size={16} />,
  tools: <Terminal size={16} />,
  design: <Palette size={16} />,
};

const LEVEL_SEGMENTS: Record<SkillLevel, number> = {
  Core: 3,
  Proficient: 2,
  Familiar: 1,
};

const SkillsApp: React.FC = () => {
  const { skillCategories, skillsSectionLabel } = PORTFOLIO_CONFIG;
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((c) => c.id === selectedCategory);

  return (
    <div className="flex h-full flex-col">
      {/* Category Filter Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--glass-border)] px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-lg px-2.5 py-1 text-[12px] font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'bg-[var(--accent-color)] text-white'
                : 'text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)]'
            }`}
          >
            All Categories
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-lg px-2.5 py-1 text-[12px] font-medium transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-[var(--accent-color)] text-white'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
        <span className="text-[11.5px] text-[var(--text-muted)]">{skillsSectionLabel}</span>
      </div>

      {/* Skills Grid */}
      <div className="mac-scroll flex-1 overflow-y-auto p-5">
        <div className="grid gap-4 md:grid-cols-2">
          {visibleCategories.map((category) => (
            <div key={category.id} className="liquid-glass-pill rounded-2xl p-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-color)]">
                  {CATEGORY_ICONS[category.id] ?? <Code2 size={16} />}
                </div>
                <div>
                  <h2 className="text-[14.5px] font-semibold">{category.title}</h2>
                  <p className="text-[11.5px] text-[var(--text-muted)]">{category.description}</p>
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                {category.items.map((skill, idx) => {
                  const segments = LEVEL_SEGMENTS[skill.level];
                  return (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-3 rounded-xl bg-[var(--surface-subtle)] px-3 py-2"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-[13px] font-medium text-[var(--text-primary)]">
                          {skill.name}
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)]">{skill.note}</div>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-1">
                        <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                          {skill.level}
                        </span>
                        <div className="flex gap-1" aria-label={`Proficiency: ${skill.level}`}>
                          {[1, 2, 3].map((step) => (
                            <span
                              key={step}
                              className={`h-1.5 w-4 rounded-full ${
                                step <= segments
                                  ? 'bg-[var(--accent-color)]'
                                  : 'bg-[var(--glass-border)]'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillsApp;
