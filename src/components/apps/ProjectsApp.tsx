import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  FolderOpen,
  Github,
  LayoutGrid,
  List,
  Search,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, ProjectItem, isRealUrl } from '../../data/portfolio';
import { useOSStore } from '../../store/useOSStore';

const ProjectsApp: React.FC = () => {
  const selectedProjectId = useOSStore((s) => s.selectedProjectId);
  const setSelectedProjectId = useOSStore((s) => s.setSelectedProjectId);

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [category, setCategory] = useState<string>('All');
  const [search, setSearch] = useState('');

  const { projects, projectsSectionLabel } = PORTFOLIO_CONFIG;

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      const catMatch = category === 'All' || p.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, category, search]);

  const activeProject: ProjectItem | null = useMemo(
    () => projects.find((p) => p.id === selectedProjectId) ?? null,
    [projects, selectedProjectId]
  );

  if (activeProject) {
    return (
      <div className="flex h-full flex-col">
        {/* Detail Toolbar */}
        <div className="flex h-11 shrink-0 items-center justify-between border-b border-[var(--glass-border)] px-4">
          <button
            type="button"
            onClick={() => setSelectedProjectId(null)}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[13px] font-medium text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft size={15} /> All Projects
          </button>
          <span className="text-[12px] text-[var(--text-muted)]">
            {activeProject.category} · {activeProject.year}
          </span>
        </div>

        {/* Detail Content */}
        <div className="mac-scroll selectable-text flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="mx-auto max-w-3xl space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-[22px] font-bold tracking-tight">{activeProject.title}</h1>
                <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
                  {activeProject.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {isRealUrl(activeProject.githubUrl) ? (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--surface-subtle)] px-3 py-1.5 text-[12.5px] font-medium hover:bg-[var(--surface-hover)]"
                  >
                    <Github size={14} /> GitHub
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--surface-subtle)] px-3 py-1.5 text-[12.5px] text-[var(--text-muted)]">
                    <Github size={14} /> {activeProject.githubUrl}
                  </span>
                )}

                {isRealUrl(activeProject.liveUrl) ? (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-color)] px-3 py-1.5 text-[12.5px] font-medium text-white"
                  >
                    <ExternalLink size={14} /> Live Demo
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-soft)] px-3 py-1.5 text-[12.5px] font-medium text-[var(--accent-color)]">
                    <ExternalLink size={14} /> {activeProject.liveUrl}
                  </span>
                )}
              </div>
            </div>

            {/* Screenshots Gallery */}
            <div className="grid gap-3 sm:grid-cols-2">
              {activeProject.screenshots.map((shot, idx) => (
                <div
                  key={idx}
                  className="liquid-glass-pill overflow-hidden rounded-2xl p-3"
                >
                  <div
                    className="flex h-32 items-center justify-center rounded-xl border border-white/15 p-4 text-center"
                    style={{
                      background: `linear-gradient(135deg, ${shot.accent}33 0%, rgba(15,23,42,0.45) 100%)`,
                    }}
                  >
                    <div>
                      <div className="text-[12.5px] font-semibold text-white">{shot.label}</div>
                      <div className="mt-1 text-[11px] text-white/75">{shot.caption}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Overview / Problem / Solution */}
            <div className="liquid-glass-pill rounded-2xl p-4">
              <h3 className="text-[13px] font-semibold">Project Overview</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                {activeProject.overview}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="liquid-glass-pill rounded-2xl p-4">
                <h3 className="text-[13px] font-semibold">Problem Statement</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                  {activeProject.problem}
                </p>
              </div>
              <div className="liquid-glass-pill rounded-2xl p-4">
                <h3 className="text-[13px] font-semibold">Solution</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                  {activeProject.solution}
                </p>
              </div>
            </div>

            {/* Technologies */}
            <div className="liquid-glass-pill rounded-2xl p-4">
              <h3 className="text-[13px] font-semibold">Key Highlights</h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                {activeProject.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>

            <div className="liquid-glass-pill rounded-2xl p-4">
              <h3 className="text-[13px] font-semibold">Technologies Used</h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {activeProject.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="rounded-lg bg-[var(--surface-subtle)] px-2.5 py-1 text-[12px] font-medium text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--glass-border)] px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-2.5 py-1 text-[12px] font-medium transition-colors ${
                category === cat
                  ? 'bg-[var(--accent-color)] text-white'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search
              size={13}
              className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter projects…"
              aria-label="Filter projects"
              className="w-44 rounded-lg border border-[var(--glass-border)] bg-[var(--surface-subtle)] py-1 pr-2.5 pl-7 text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
            />
          </div>

          <div className="flex rounded-lg border border-[var(--glass-border)] bg-[var(--surface-subtle)] p-0.5">
            <button
              type="button"
              aria-label="Grid view"
              onClick={() => setViewMode('grid')}
              className={`rounded-md p-1 ${
                viewMode === 'grid'
                  ? 'bg-[var(--accent-color)] text-white'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              <LayoutGrid size={14} />
            </button>
            <button
              type="button"
              aria-label="List view"
              onClick={() => setViewMode('list')}
              className={`rounded-md p-1 ${
                viewMode === 'list'
                  ? 'bg-[var(--accent-color)] text-white'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              <List size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Project Explorer Content */}
      <div className="mac-scroll flex-1 overflow-y-auto p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between text-[12px] text-[var(--text-muted)]">
          <span>{projectsSectionLabel}</span>
          <span>{filtered.length} item{filtered.length === 1 ? '' : 's'}</span>
        </div>

        {filtered.length === 0 ? (
          <div className="flex h-48 flex-col items-center justify-center text-center text-[var(--text-muted)]">
            <FolderOpen size={28} className="mb-2 opacity-60" />
            <p className="text-[13.5px]">No projects match your current filter.</p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <button
                key={project.id}
                type="button"
                data-testid={`project-card-${project.id}`}
                onClick={() => setSelectedProjectId(project.id)}
                className="liquid-glass-pill group flex flex-col overflow-hidden rounded-2xl p-3 text-left transition-all hover:bg-[var(--surface-hover)]"
              >
                <div
                  className="mb-3 flex h-28 w-full items-end justify-between rounded-xl p-3 text-white"
                  style={{
                    background: `linear-gradient(135deg, ${
                      project.screenshots[0]?.accent ?? '#0A84FF'
                    }cc 0%, rgba(18, 22, 36, 0.85) 100%)`,
                  }}
                >
                  <span className="rounded-md bg-black/30 px-2 py-0.5 text-[10.5px] font-medium backdrop-blur-sm">
                    {project.category}
                  </span>
                  <span className="text-[11px] opacity-80">{project.year}</span>
                </div>
                <h3 className="text-[14.5px] font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-color)]">
                  {project.title}
                </h3>
                <p className="mt-1 line-clamp-2 flex-1 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 3).map((tech, idx) => (
                    <span
                      key={idx}
                      className="rounded-md bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map((project) => (
              <button
                key={project.id}
                type="button"
                data-testid={`project-row-${project.id}`}
                onClick={() => setSelectedProjectId(project.id)}
                className="liquid-glass-pill flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3 text-left transition-colors hover:bg-[var(--surface-hover)]"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-[14px] font-semibold">{project.title}</span>
                    <span className="rounded-md bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent-color)]">
                      {project.category}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[12.5px] text-[var(--text-secondary)]">
                    {project.summary}
                  </p>
                </div>
                <div className="hidden items-center gap-1.5 sm:flex">
                  {project.technologies.slice(0, 3).map((t, i) => (
                    <span
                      key={i}
                      className="rounded-md bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectsApp;
