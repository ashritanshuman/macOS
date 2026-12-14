import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useOSStore } from '@/state/useOSStore';
import { PORTFOLIO_CONFIG } from '@/config/portfolio';
import TerminalApp from '@/apps/terminal/TerminalApp';
import ContactApp from '@/apps/contact/ContactApp';
import SystemSettingsApp from '@/apps/settings/SystemSettingsApp';
import ProjectsApp from '@/apps/projects/ProjectsApp';
import ResumeApp from '@/apps/resume/ResumeApp';
import FinderApp from '@/apps/finder/FinderApp';
import { Spotlight } from '@/os/overlays/Spotlight';
import App from '@/app/App';

describe('Interactive OS Apps & Overlays', () => {
  beforeEach(() => {
    useOSStore.getState().resetAllWindows();
    useOSStore.getState().resetSettings();
    useOSStore.getState().updateSettings({ reducedMotion: true });
  });

  it('executes Terminal commands and navigates to corresponding portfolio windows', () => {
    render(<TerminalApp />);
    const input = screen.getByTestId('terminal-input') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'whoami' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(
      screen.getByText(`${PORTFOLIO_CONFIG.profile.name} — ${PORTFOLIO_CONFIG.profile.role}`)
    ).toBeInTheDocument();

    fireEvent.change(input, { target: { value: 'projects' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(useOSStore.getState().windows.projects.isOpen).toBe(true);
    expect(useOSStore.getState().activeWindowId).toBe('projects');
  });

  it('validates Mail/Contact form inputs and shows feedback', () => {
    render(<ContactApp />);
    const submit = screen.getByRole('button', { name: /send message/i });
    fireEvent.click(submit);
    expect(screen.getByRole('alert')).toHaveTextContent(/enter your name/i);
  });

  it('updates OS appearance and wallpaper from System Settings', () => {
    render(<SystemSettingsApp />);
    fireEvent.click(screen.getByTestId('appearance-light'));
    expect(useOSStore.getState().settings.appearance).toBe('light');

    fireEvent.click(screen.getByRole('button', { name: /wallpaper/i }));
    fireEvent.click(screen.getByTestId('wallpaper-monterey-silk'));
    expect(useOSStore.getState().settings.wallpaperId).toBe('monterey-silk');
  });

  it('filters Spotlight results and opens selected app on Enter', () => {
    useOSStore.getState().setSpotlightOpen(true);
    render(<Spotlight />);
    const input = screen.getByTestId('spotlight-input');
    fireEvent.change(input, { target: { value: 'Terminal' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(useOSStore.getState().windows.terminal.isOpen).toBe(true);
    expect(useOSStore.getState().spotlightOpen).toBe(false);
  });

  it('toggles Grid/List view and opens detailed project preview in ProjectsApp', () => {
    render(<ProjectsApp />);
    fireEvent.click(screen.getByRole('button', { name: 'List view' }));
    expect(screen.getByTestId('project-row-study-group-finder')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('project-row-study-group-finder'));
    expect(screen.getByText('Problem Statement')).toBeInTheDocument();
    expect(screen.getByText('Solution')).toBeInTheDocument();
  });

  it('renders resume.tex structure in ResumeApp and triggers AshritCV.pdf download', () => {
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    render(<ResumeApp />);

    expect(screen.getByText('ASHRIT ANSHUMAN PRADHAN')).toBeInTheDocument();
    expect(screen.getByText('Positions of Responsibility')).toBeInTheDocument();
    expect(screen.getByText('ITM Developer Club (IDC)')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('resume-download-btn'));
    expect(clickSpy).toHaveBeenCalledTimes(1);
    clickSpy.mockRestore();
  });

  it('downloads AshritCV.pdf directly from Finder About Me Download Resume button', () => {
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    render(<FinderApp />);

    fireEvent.click(screen.getByTestId('finder-download-resume'));
    expect(clickSpy).toHaveBeenCalledTimes(1);
    clickSpy.mockRestore();
  });

  it('renders full desktop OS shell with MenuBar, Dock, Control Center, and Cmd+K Spotlight', () => {
    render(<App />);
    expect(screen.getByTestId('macos-menubar')).toBeInTheDocument();
    expect(screen.getByTestId('macos-dock')).toBeInTheDocument();
    expect(screen.getByTestId('macos-desktop')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('menubar-control-center'));
    expect(screen.getByTestId('control-center')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'k', metaKey: true });
    expect(screen.getByTestId('spotlight-modal')).toBeInTheDocument();
  });

  it('uses dark topbar ink on Liquid Glass Pearl in light theme and light ink in dark theme', () => {
    useOSStore.getState().updateSettings({ wallpaperId: 'liquid-pearl', appearance: 'light' });
    render(<App />);
    const menubar = screen.getByTestId('macos-menubar');
    expect(menubar).toHaveAttribute('data-ink', 'dark');
    expect(menubar).toHaveClass('text-zinc-950');

    act(() => {
      useOSStore.getState().updateSettings({ appearance: 'dark' });
    });
    expect(screen.getByTestId('macos-menubar')).toHaveAttribute('data-ink', 'light');
  });

  it('closes Control Center and Notification Center when clicking anywhere outside them', () => {
    render(<App />);
    fireEvent.click(screen.getByTestId('menubar-control-center'));
    expect(screen.getByTestId('control-center')).toBeInTheDocument();

    // Clicking inside an open window (which stops click propagation) still closes Control Center
    fireEvent.pointerDown(screen.getByTestId('window-finder'));
    expect(useOSStore.getState().controlCenterOpen).toBe(false);

    // Notification Center also closes on outside pointerdown (e.g. on the Dock)
    fireEvent.click(screen.getByTestId('menubar-notifications'));
    expect(screen.getByTestId('notification-center')).toBeInTheDocument();
    fireEvent.pointerDown(screen.getByTestId('macos-dock'));
    expect(useOSStore.getState().notificationCenterOpen).toBe(false);
  });
});
