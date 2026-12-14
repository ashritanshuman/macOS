import { AppId } from '@/shared/types/os';

export interface AppDefinition {
  appId: AppId;
  title: string;
  defaultSize: { width: number; height: number };
  minSize: { width: number; height: number };
}

export const APP_DEFINITIONS: Record<AppId, AppDefinition> = {
  finder: {
    appId: 'finder',
    title: 'Finder — About Me',
    defaultSize: { width: 820, height: 540 },
    minSize: { width: 540, height: 380 },
  },
  projects: {
    appId: 'projects',
    title: 'Projects',
    defaultSize: { width: 900, height: 590 },
    minSize: { width: 560, height: 400 },
  },
  skills: {
    appId: 'skills',
    title: 'Skills',
    defaultSize: { width: 800, height: 540 },
    minSize: { width: 520, height: 380 },
  },
  experience: {
    appId: 'experience',
    title: 'Experience',
    defaultSize: { width: 780, height: 560 },
    minSize: { width: 500, height: 380 },
  },
  resume: {
    appId: 'resume',
    title: 'Resume Preview',
    defaultSize: { width: 760, height: 610 },
    minSize: { width: 480, height: 400 },
  },
  terminal: {
    appId: 'terminal',
    title: 'Terminal — zsh',
    defaultSize: { width: 700, height: 450 },
    minSize: { width: 440, height: 300 },
  },
  safari: {
    appId: 'safari',
    title: 'Safari — Links',
    defaultSize: { width: 820, height: 540 },
    minSize: { width: 500, height: 360 },
  },
  mail: {
    appId: 'mail',
    title: 'Mail — Contact',
    defaultSize: { width: 760, height: 540 },
    minSize: { width: 480, height: 380 },
  },
  settings: {
    appId: 'settings',
    title: 'System Settings',
    defaultSize: { width: 760, height: 540 },
    minSize: { width: 540, height: 400 },
  },
  trash: {
    appId: 'trash',
    title: 'Trash',
    defaultSize: { width: 640, height: 440 },
    minSize: { width: 420, height: 320 },
  },
};

export const DOCK_APP_ORDER: AppId[] = [
  'finder',
  'projects',
  'skills',
  'experience',
  'resume',
  'terminal',
  'safari',
  'mail',
  'settings',
  'trash',
];
