import React, { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_CONFIG, isRealUrl } from '../../data/portfolio';
import { APP_DEFINITIONS, DOCK_APP_ORDER, useOSStore } from '../../store/useOSStore';
import { AppId } from '../../types/os';

interface TerminalEntry {
  id: string;
  command?: string;
  lines: string[];
}

const KNOWN_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'experience',
  'contact',
  'github',
  'resume',
  'settings',
  'clear',
  'date',
  'whoami',
  'ls',
  'theme',
  'open',
];

const TerminalApp: React.FC = () => {
  const openApp = useOSStore((s) => s.openApp);
  const updateSettings = useOSStore((s) => s.updateSettings);
  const reducedMotion = useOSStore((s) => s.settings.reducedMotion);

  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 'init-1',
      lines: [
        `Portfolio OS Terminal — ${PORTFOLIO_CONFIG.profile.name}`,
        'Type "help" to view available commands. Use Tab to autocomplete.',
      ],
    },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [typingLines, setTypingLines] = useState<string[] | null>(null);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries, typingLines]);

  const appendOutputWithTyping = (commandText: string, outputLines: string[]) => {
    const id = `cmd-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    if (reducedMotion || outputLines.length === 0) {
      setEntries((prev) => [...prev, { id, command: commandText, lines: outputLines }]);
      return;
    }

    setEntries((prev) => [...prev, { id, command: commandText, lines: [] }]);
    setTypingLines([]);

    let lineIdx = 0;
    const step = () => {
      lineIdx += 1;
      const slice = outputLines.slice(0, lineIdx);
      setEntries((prev) =>
        prev.map((e) => (e.id === id ? { ...e, lines: slice } : e))
      );
      if (lineIdx < outputLines.length) {
        setTimeout(step, 42);
      } else {
        setTypingLines(null);
      }
    };
    setTimeout(step, 30);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) {
      appendOutputWithTyping('', []);
      return;
    }

    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIdx(-1);

    const [cmdRaw, ...args] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = args.join(' ').toLowerCase();
    const { profile, projects, skillCategories, experience } = PORTFOLIO_CONFIG;

    switch (cmd) {
      case 'help':
        appendOutputWithTyping(trimmed, [
          'Available commands:',
          '  about        Display bio & open Finder profile',
          '  projects     List projects & open Projects Explorer',
          '  skills       Show skill categories & open Skills',
          '  experience   Show timeline & open Experience',
          '  resume       Open Resume PDF viewer',
          '  contact      Show contact channels & open Mail',
          '  github       Print GitHub link & open Safari',
          '  open <app>   Launch any app (finder, projects, skills, terminal, safari, mail, settings, trash)',
          '  theme <mode> Switch appearance: light | dark | auto',
          '  ls           List portfolio applications',
          '  whoami       Print portfolio owner',
          '  date         Print current date & time',
          '  clear        Clear terminal history',
        ]);
        break;

      case 'whoami':
        appendOutputWithTyping(trimmed, [`${profile.name} — ${profile.role}`]);
        break;

      case 'date':
        appendOutputWithTyping(trimmed, [new Date().toString()]);
        break;

      case 'ls':
        appendOutputWithTyping(
          trimmed,
          DOCK_APP_ORDER.map((id) => `${id.padEnd(12, ' ')}  ${APP_DEFINITIONS[id].title}`)
        );
        break;

      case 'clear':
        setEntries([]);
        break;

      case 'about':
        appendOutputWithTyping(trimmed, [
          `Name: ${profile.name}`,
          `Role: ${profile.role}`,
          `Bio:  ${profile.bio}`,
          '→ Opening Finder (About Me)…',
        ]);
        openApp('finder', { finderSection: 'about' });
        break;

      case 'projects':
        appendOutputWithTyping(trimmed, [
          `${PORTFOLIO_CONFIG.projectsSectionLabel}:`,
          ...projects.map((p, idx) => `  ${idx + 1}. ${p.title} [${p.category}]`),
          '→ Opening Projects Explorer…',
        ]);
        openApp('projects');
        break;

      case 'skills':
        appendOutputWithTyping(trimmed, [
          `${PORTFOLIO_CONFIG.skillsSectionLabel}:`,
          ...skillCategories.map(
            (c) => `  • ${c.title}: ${c.items.map((i) => i.name).join(', ')}`
          ),
          '→ Opening Skills Dashboard…',
        ]);
        openApp('skills');
        break;

      case 'experience':
        appendOutputWithTyping(trimmed, [
          `${PORTFOLIO_CONFIG.experienceSectionLabel}:`,
          ...experience.map((e) => `  • ${e.title} @ ${e.organization} (${e.period})`),
          '→ Opening Experience Timeline…',
        ]);
        openApp('experience');
        break;

      case 'resume':
        appendOutputWithTyping(trimmed, [
          `Resume reference: ${profile.resumePdf}`,
          '→ Opening Resume Viewer…',
        ]);
        openApp('resume');
        break;

      case 'contact':
        appendOutputWithTyping(trimmed, [
          `Email:    ${profile.email}`,
          `GitHub:   ${profile.github}`,
          `LinkedIn: ${profile.linkedin}`,
          '→ Opening Mail Compose…',
        ]);
        openApp('mail');
        break;

      case 'github':
        appendOutputWithTyping(trimmed, [
          `GitHub: ${profile.github}`,
          isRealUrl(profile.github)
            ? '→ Launching GitHub in new tab & Safari Links…'
            : '→ Opening Safari Links (replace [YOUR GITHUB] in src/data/portfolio.ts)…',
        ]);
        if (isRealUrl(profile.github)) {
          window.open(profile.github, '_blank', 'noopener,noreferrer');
        }
        openApp('safari');
        break;

      case 'theme':
        if (arg === 'light' || arg === 'dark' || arg === 'auto') {
          updateSettings({ appearance: arg });
          appendOutputWithTyping(trimmed, [`Appearance set to "${arg}".`]);
        } else {
          appendOutputWithTyping(trimmed, ['Usage: theme <light|dark|auto>']);
        }
        break;

      case 'open': {
        const aliasMap: Record<string, AppId> = {
          about: 'finder',
          finder: 'finder',
          projects: 'projects',
          skills: 'skills',
          experience: 'experience',
          resume: 'resume',
          terminal: 'terminal',
          safari: 'safari',
          mail: 'mail',
          contact: 'mail',
          settings: 'settings',
          trash: 'trash',
        };
        const target = aliasMap[arg];
        if (target) {
          appendOutputWithTyping(trimmed, [`Launching ${APP_DEFINITIONS[target].title}…`]);
          openApp(target);
        } else {
          appendOutputWithTyping(trimmed, [
            `open: unknown application "${arg || '(empty)'}". Try "ls" to list apps.`,
          ]);
        }
        break;
      }

      default:
        appendOutputWithTyping(trimmed, [
          `zsh: command not found: ${cmd}. Type "help" for available commands.`,
        ]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = input;
      setInput('');
      runCommand(val);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const q = input.trim().toLowerCase();
      if (!q) return;
      const match = KNOWN_COMMANDS.find((c) => c.startsWith(q));
      if (match) setInput(match + (match === 'open' || match === 'theme' ? ' ' : ''));
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="selectable-text flex h-full flex-col bg-[#14161D]/92 p-4 font-mono text-[13px] leading-relaxed text-zinc-100"
      style={{ fontFamily: 'var(--font-mono)' }}
    >
      {/* Quick Command Chips */}
      <div className="mb-3 flex flex-wrap gap-1.5 border-b border-white/10 pb-2.5">
        {['help', 'about', 'projects', 'skills', 'experience', 'contact', 'clear'].map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              runCommand(cmd);
              inputRef.current?.focus();
            }}
            className="rounded-md bg-white/8 px-2 py-0.5 text-[11px] text-emerald-300 transition-colors hover:bg-white/15"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Scrollable Output */}
      <div ref={scrollRef} className="mac-scroll flex-1 space-y-2 overflow-y-auto pr-1">
        {entries.map((entry) => (
          <div key={entry.id} className="space-y-0.5">
            {entry.command !== undefined && (
              <div className="flex items-center gap-2">
                <span className="text-emerald-400">ashrit@portfolio</span>
                <span className="text-sky-400">~ %</span>
                <span className="text-white">{entry.command}</span>
              </div>
            )}
            {entry.lines.map((line, i) => (
              <div key={i} className="whitespace-pre-wrap text-zinc-300">
                {line}
              </div>
            ))}
          </div>
        ))}

        {/* Active Prompt */}
        <div className="flex items-center gap-2 pt-0.5">
          <span className="shrink-0 text-emerald-400">ashrit@portfolio</span>
          <span className="shrink-0 text-sky-400">~ %</span>
          <input
            ref={inputRef}
            type="text"
            aria-label="Terminal command input"
            data-testid="terminal-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoComplete="off"
            className="min-w-0 flex-1 border-0 bg-transparent text-white caret-emerald-400 outline-none focus:outline-none focus-visible:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

export default TerminalApp;
