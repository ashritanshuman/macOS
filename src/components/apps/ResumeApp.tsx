import React, { useState } from 'react';
import {
  Download,
  ExternalLink,
  FileText,
  Printer,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';

export function downloadResumePdf() {
  const link = document.createElement('a');
  link.href = '/AshritCV.pdf';
  link.download = 'AshritCV.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function printResumePdf() {
  try {
    const existing = document.getElementById('ashrit-cv-print-frame') as HTMLIFrameElement | null;
    if (existing) existing.remove();

    const iframe = document.createElement('iframe');
    iframe.id = 'ashrit-cv-print-frame';
    iframe.src = '/AshritCV.pdf';
    iframe.style.position = 'fixed';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.style.opacity = '0';
    iframe.onload = () => {
      try {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
      } catch {
        window.open('/AshritCV.pdf', '_blank', 'noopener,noreferrer');
      }
    };
    document.body.appendChild(iframe);
  } catch {
    window.open('/AshritCV.pdf', '_blank', 'noopener,noreferrer');
  }
}

const ResumeApp: React.FC = () => {
  const { resumeStructured } = PORTFOLIO_CONFIG;
  const [zoom, setZoom] = useState(100);
  const [viewMode, setViewMode] = useState<'formatted' | 'pdf'>('formatted');

  return (
    <div className="flex h-full flex-col">
      {/* Preview Toolbar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-[var(--glass-border)] px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <div className="flex rounded-lg border border-[var(--glass-border)] bg-[var(--surface-subtle)] p-0.5 text-[12px]">
            <button
              type="button"
              onClick={() => setViewMode('formatted')}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                viewMode === 'formatted'
                  ? 'bg-[var(--accent-color)] text-white'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              resume.tex View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('pdf')}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                viewMode === 'pdf'
                  ? 'bg-[var(--accent-color)] text-white'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              AshritCV.pdf
            </button>
          </div>
        </div>

        {viewMode === 'formatted' && (
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Zoom out"
              onClick={() => setZoom((z) => Math.max(60, z - 10))}
              className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)]"
            >
              <ZoomOut size={15} />
            </button>
            <span className="w-11 text-center text-[12px] font-medium tabular-nums">{zoom}%</span>
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => setZoom((z) => Math.min(140, z + 10))}
              className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)]"
            >
              <ZoomIn size={15} />
            </button>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            data-testid="resume-print-btn"
            onClick={printResumePdf}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--surface-subtle)] px-2.5 py-1.5 text-[12px] font-medium hover:bg-[var(--surface-hover)]"
          >
            <Printer size={13.5} /> Print PDF
          </button>
          <button
            type="button"
            data-testid="resume-download-btn"
            onClick={downloadResumePdf}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-color)] px-3 py-1.5 text-[12px] font-medium text-white shadow-sm hover:opacity-90"
          >
            <Download size={13.5} /> Download PDF
          </button>
        </div>
      </div>

      {/* Document Viewport */}
      {viewMode === 'pdf' ? (
        <div className="flex flex-1 flex-col bg-zinc-900/40">
          <iframe
            title="AshritCV.pdf"
            src="/AshritCV.pdf#view=FitH"
            className="h-full w-full border-0"
          />
        </div>
      ) : (
        <div className="mac-scroll flex-1 overflow-auto bg-black/15 p-5 sm:p-7">
          {/* US Letter Single-Page LaTeX Reproduction matching resume.tex */}
          <article
            className="print-resume-sheet selectable-text mx-auto origin-top rounded-sm bg-white px-9 py-8 text-zinc-900 shadow-2xl transition-transform duration-150"
            style={{
              width: 720,
              minHeight: 932,
              transform: `scale(${zoom / 100})`,
              transformOrigin: 'top center',
              fontFamily: '"Carlito", "Calibri", -apple-system, BlinkMacSystemFont, sans-serif',
            }}
          >
            {/* Header */}
            <header className="text-center">
              <h1 className="text-[24px] font-bold tracking-[0.04em] text-zinc-950 uppercase">
                {resumeStructured.headerName}
              </h1>
              <div className="mt-0.5 text-[12px] text-zinc-800">{resumeStructured.location}</div>
              <div className="mt-1 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[11.5px] text-zinc-800">
                <span>{resumeStructured.phone}</span>
                <span className="text-zinc-400">|</span>
                <a
                  href={`mailto:${resumeStructured.email}`}
                  className="hover:underline"
                >
                  {resumeStructured.email}
                </a>
                <span className="text-zinc-400">|</span>
                <a
                  href={resumeStructured.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  {resumeStructured.linkedinLabel}
                </a>
                <span className="text-zinc-400">|</span>
                <a
                  href={resumeStructured.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  {resumeStructured.githubLabel}
                </a>
                <span className="text-zinc-400">|</span>
                <a
                  href={resumeStructured.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  {resumeStructured.portfolioLabel}
                </a>
              </div>
            </header>

            {/* Education */}
            <section className="mt-3.5">
              <h2 className="border-b border-zinc-900 pb-0.5 text-[13.5px] font-bold tracking-[0.03em] text-zinc-950 uppercase">
                Education
              </h2>
              <div className="mt-1.5 space-y-1.5">
                {resumeStructured.education.map((edu, idx) => (
                  <div key={idx}>
                    <div className="flex items-baseline justify-between text-[13px] font-bold text-zinc-950">
                      <span>{edu.institution}</span>
                      <span>{edu.period}</span>
                    </div>
                    <div className="flex items-baseline justify-between text-[11.5px] italic text-zinc-800">
                      <span>{edu.degree}</span>
                      <span>{edu.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Technical Skills */}
            <section className="mt-3">
              <h2 className="border-b border-zinc-900 pb-0.5 text-[13.5px] font-bold tracking-[0.03em] text-zinc-950 uppercase">
                Technical Skills
              </h2>
              <div className="mt-1.5 space-y-0.5 pl-3 text-[11.5px] leading-snug text-zinc-900">
                {resumeStructured.technicalSkills.map((group) => (
                  <div key={group.label}>
                    <span className="font-bold">{group.label}:</span>{' '}
                    <span>{group.values.join(', ')}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Experience */}
            <section className="mt-3">
              <h2 className="border-b border-zinc-900 pb-0.5 text-[13.5px] font-bold tracking-[0.03em] text-zinc-950 uppercase">
                Experience
              </h2>
              <div className="mt-1.5 space-y-2">
                {resumeStructured.experience.map((exp, idx) => (
                  <div key={idx}>
                    <div className="flex items-baseline justify-between text-[13px] font-bold text-zinc-950">
                      <span>{exp.company}</span>
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-baseline justify-between text-[11.5px] italic text-zinc-800">
                      <span>{exp.role}</span>
                      <span>{exp.location}</span>
                    </div>
                    <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[11.5px] leading-snug text-zinc-900">
                      {exp.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section className="mt-3">
              <h2 className="border-b border-zinc-900 pb-0.5 text-[13.5px] font-bold tracking-[0.03em] text-zinc-950 uppercase">
                Projects
              </h2>
              <div className="mt-1.5 space-y-2.5">
                {resumeStructured.projects.map((proj) => (
                  <div key={proj.name}>
                    <div className="flex items-baseline justify-between gap-2 text-[11.5px]">
                      <div>
                        <a
                          href={proj.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-zinc-950 hover:text-blue-700 hover:underline"
                        >
                          {proj.name}
                          <ExternalLink size={10} className="opacity-55" />
                        </a>
                        <span className="mx-1.5 text-zinc-500">|</span>
                        <span className="italic text-zinc-800">{proj.tech}</span>
                      </div>
                      <span className="shrink-0 font-bold text-zinc-950">{proj.date}</span>
                    </div>
                    <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[11.5px] leading-snug text-zinc-900">
                      {proj.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Positions of Responsibility */}
            <section className="mt-3">
              <h2 className="border-b border-zinc-900 pb-0.5 text-[13.5px] font-bold tracking-[0.03em] text-zinc-950 uppercase">
                Positions of Responsibility
              </h2>
              <div className="mt-1.5 space-y-1.5">
                {resumeStructured.responsibilities.map((resp, idx) => (
                  <div key={idx}>
                    <div className="flex items-baseline justify-between text-[13px] font-bold text-zinc-950">
                      <span>{resp.organization}</span>
                      <span>{resp.period}</span>
                    </div>
                    <div className="flex items-baseline justify-between text-[11.5px] italic text-zinc-800">
                      <span>{resp.role}</span>
                      <span>{resp.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <footer className="mt-5 flex items-center justify-between border-t border-zinc-200 pt-2 text-[10px] text-zinc-400">
              <span className="inline-flex items-center gap-1">
                <FileText size={10} /> Source: resume.tex · AshritCV.pdf
              </span>
              <span>Page 1 of 1</span>
            </footer>
          </article>
        </div>
      )}
    </div>
  );
};

export default ResumeApp;
