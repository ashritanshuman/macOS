import { AccentColorId } from '@/shared/types/os';

export interface WallpaperPreset {
  id: string;
  name: string;
  styleLabel: string;
  lightBackground: string;
  darkBackground: string;
  /** Subtle tint applied to translucent Liquid Glass surfaces */
  lightGlassTint: string;
  darkGlassTint: string;
  /** Preview swatch CSS gradient */
  previewGradient: string;
  accentSuggestion: AccentColorId;
  orbColors: [string, string, string];
  lightChromeTone?: 'dark' | 'light';
}

export const WALLPAPERS: WallpaperPreset[] = [
  {
    id: 'big-sur-horizon',
    name: 'Big Sur Iridescent',
    styleLabel: 'Dynamic Mesh',
    lightBackground:
      'radial-gradient(circle at 18% 22%, rgba(255, 138, 120, 0.92) 0%, transparent 48%), radial-gradient(circle at 82% 20%, rgba(114, 185, 255, 0.92) 0%, transparent 50%), radial-gradient(circle at 52% 82%, rgba(164, 120, 255, 0.88) 0%, transparent 54%), linear-gradient(135deg, #2d388a 0%, #7d4ca5 42%, #e67d70 76%, #f9c88b 100%)',
    darkBackground:
      'radial-gradient(circle at 18% 20%, rgba(215, 76, 98, 0.65) 0%, transparent 48%), radial-gradient(circle at 84% 18%, rgba(44, 118, 219, 0.68) 0%, transparent 50%), radial-gradient(circle at 50% 85%, rgba(116, 62, 204, 0.65) 0%, transparent 56%), linear-gradient(135deg, #0b1026 0%, #1d1b4b 45%, #3f1f4d 78%, #5e2a3b 100%)',
    lightGlassTint: 'rgba(246, 244, 252, 0.66)',
    darkGlassTint: 'rgba(26, 24, 42, 0.68)',
    previewGradient: 'linear-gradient(135deg, #4f79ff 0%, #a564d3 48%, #f38873 100%)',
    accentSuggestion: 'blue',
    orbColors: ['rgba(94, 148, 255, 0.45)', 'rgba(245, 120, 140, 0.35)', 'rgba(170, 112, 255, 0.38)'],
  },
  {
    id: 'sonoma-twilight',
    name: 'Sonoma Twilight',
    styleLabel: 'Atmospheric',
    lightBackground:
      'radial-gradient(circle at 75% 24%, rgba(110, 214, 200, 0.82) 0%, transparent 45%), radial-gradient(circle at 22% 72%, rgba(86, 134, 240, 0.82) 0%, transparent 55%), linear-gradient(155deg, #1b4b66 0%, #2a6f82 38%, #5c8db8 70%, #d8c7b8 100%)',
    darkBackground:
      'radial-gradient(circle at 75% 24%, rgba(46, 152, 142, 0.52) 0%, transparent 46%), radial-gradient(circle at 22% 72%, rgba(42, 82, 168, 0.62) 0%, transparent 55%), linear-gradient(155deg, #081521 0%, #0f2c3d 42%, #1d3c57 74%, #2d2c3e 100%)',
    lightGlassTint: 'rgba(238, 247, 249, 0.66)',
    darkGlassTint: 'rgba(17, 29, 39, 0.70)',
    previewGradient: 'linear-gradient(155deg, #1b4b66 0%, #3d9a9b 55%, #d6bfa9 100%)',
    accentSuggestion: 'green',
    orbColors: ['rgba(68, 198, 184, 0.38)', 'rgba(72, 136, 240, 0.34)', 'rgba(235, 194, 160, 0.25)'],
  },
  {
    id: 'monterey-silk',
    name: 'Monterey Silk',
    styleLabel: 'Sculpted Waves',
    lightBackground:
      'radial-gradient(circle at 25% 25%, rgba(206, 132, 255, 0.85) 0%, transparent 50%), radial-gradient(circle at 78% 72%, rgba(96, 136, 255, 0.85) 0%, transparent 52%), linear-gradient(135deg, #32186e 0%, #682b9c 45%, #b44fa4 78%, #6e8ef5 100%)',
    darkBackground:
      'radial-gradient(circle at 25% 25%, rgba(154, 72, 224, 0.56) 0%, transparent 50%), radial-gradient(circle at 78% 72%, rgba(56, 86, 210, 0.58) 0%, transparent 54%), linear-gradient(135deg, #100826 0%, #241046 48%, #461757 82%, #1b2858 100%)',
    lightGlassTint: 'rgba(247, 241, 254, 0.66)',
    darkGlassTint: 'rgba(28, 18, 44, 0.70)',
    previewGradient: 'linear-gradient(135deg, #341971 0%, #9b45a8 52%, #6284f2 100%)',
    accentSuggestion: 'purple',
    orbColors: ['rgba(186, 102, 255, 0.42)', 'rgba(92, 126, 255, 0.38)', 'rgba(232, 102, 178, 0.34)'],
  },
  {
    id: 'liquid-pearl',
    name: 'Liquid Glass Pearl',
    styleLabel: 'Minimal Studio',
    lightBackground:
      'radial-gradient(circle at 20% 20%, rgba(164, 212, 255, 0.9) 0%, transparent 48%), radial-gradient(circle at 82% 28%, rgba(212, 194, 255, 0.8) 0%, transparent 46%), radial-gradient(circle at 50% 88%, rgba(255, 216, 198, 0.85) 0%, transparent 50%), linear-gradient(145deg, #dbe8f8 0%, #e7e5f7 52%, #f4ebe8 100%)',
    darkBackground:
      'radial-gradient(circle at 22% 22%, rgba(64, 118, 194, 0.45) 0%, transparent 48%), radial-gradient(circle at 80% 30%, rgba(102, 82, 176, 0.42) 0%, transparent 46%), linear-gradient(145deg, #0d131c 0%, #151926 52%, #1c1b24 100%)',
    lightGlassTint: 'rgba(255, 255, 255, 0.44)',
    darkGlassTint: 'rgba(24, 27, 36, 0.66)',
    previewGradient: 'linear-gradient(145deg, #b8d8f8 0%, #dfd7f7 55%, #f5dfd5 100%)',
    accentSuggestion: 'graphite',
    orbColors: ['rgba(130, 190, 255, 0.35)', 'rgba(180, 160, 255, 0.3)', 'rgba(255, 196, 170, 0.3)'],
    lightChromeTone: 'dark',
  },
  {
    id: 'golden-gate-dark',
    name: 'Golden Gate Dark',
    styleLabel: 'Vector SVG',
    lightBackground: `url('/wallpaper.svg') center/cover no-repeat`,
    darkBackground: `url('/wallpaper.svg') center/cover no-repeat`,
    lightGlassTint: 'rgba(242, 243, 252, 0.68)',
    darkGlassTint: 'rgba(20, 21, 34, 0.72)',
    previewGradient: 'linear-gradient(135deg, #161624 0%, #2c2b46 52%, #485378 100%)',
    accentSuggestion: 'purple',
    orbColors: ['rgba(140, 144, 210, 0.14)', 'rgba(72, 83, 120, 0.16)', 'rgba(41, 41, 66, 0.14)'],
  },
  {
    id: 'sequoia-amber',
    name: 'Sequoia Sunset',
    styleLabel: 'Warm Horizon',
    lightBackground:
      'radial-gradient(circle at 80% 20%, rgba(255, 180, 102, 0.9) 0%, transparent 48%), radial-gradient(circle at 22% 76%, rgba(84, 118, 186, 0.85) 0%, transparent 55%), linear-gradient(140deg, #1f3354 0%, #594b6e 45%, #b5615c 76%, #f0a868 100%)',
    darkBackground:
      'radial-gradient(circle at 78% 22%, rgba(212, 116, 62, 0.56) 0%, transparent 48%), radial-gradient(circle at 20% 78%, rgba(44, 72, 132, 0.58) 0%, transparent 56%), linear-gradient(140deg, #0c1322 0%, #241d31 46%, #4a262c 78%, #633c29 100%)',
    lightGlassTint: 'rgba(252, 245, 240, 0.66)',
    darkGlassTint: 'rgba(34, 23, 28, 0.70)',
    previewGradient: 'linear-gradient(140deg, #273e63 0%, #b5615c 58%, #f0a868 100%)',
    accentSuggestion: 'orange',
    orbColors: ['rgba(255, 162, 92, 0.38)', 'rgba(196, 92, 108, 0.35)', 'rgba(92, 130, 206, 0.32)'],
  },
];

export const ACCENT_COLORS: Record<
  AccentColorId,
  { label: string; hex: string; soft: string; ring: string }
> = {
  blue: {
    label: 'Blue',
    hex: '#0A84FF',
    soft: 'rgba(10, 132, 255, 0.16)',
    ring: 'rgba(10, 132, 255, 0.45)',
  },
  purple: {
    label: 'Purple',
    hex: '#BF5AF2',
    soft: 'rgba(191, 90, 242, 0.16)',
    ring: 'rgba(191, 90, 242, 0.45)',
  },
  pink: {
    label: 'Pink',
    hex: '#FF375F',
    soft: 'rgba(255, 55, 95, 0.16)',
    ring: 'rgba(255, 55, 95, 0.45)',
  },
  red: {
    label: 'Red',
    hex: '#FF453A',
    soft: 'rgba(255, 69, 58, 0.16)',
    ring: 'rgba(255, 69, 58, 0.45)',
  },
  orange: {
    label: 'Orange',
    hex: '#FF9F0A',
    soft: 'rgba(255, 159, 10, 0.16)',
    ring: 'rgba(255, 159, 10, 0.45)',
  },
  green: {
    label: 'Green',
    hex: '#30D158',
    soft: 'rgba(48, 209, 88, 0.16)',
    ring: 'rgba(48, 209, 88, 0.45)',
  },
  graphite: {
    label: 'Graphite',
    hex: '#8E8E93',
    soft: 'rgba(142, 142, 147, 0.18)',
    ring: 'rgba(142, 142, 147, 0.45)',
  },
};

export function getWallpaperById(id: string): WallpaperPreset {
  return WALLPAPERS.find((w) => w.id === id) ?? WALLPAPERS[0];
}

export function shouldUseDarkDesktopInk(
  wallpaperId: string,
  isDark: boolean,
  customWallpaperUrl?: string
): boolean {
  if (isDark || customWallpaperUrl) return false;
  return getWallpaperById(wallpaperId).lightChromeTone === 'dark';
}
