# macOS Liquid Glass Portfolio

An interactive, macOS-inspired personal portfolio built with React, TypeScript, Vite, Tailwind CSS, Zustand, and Framer Motion. It recreates a desktop operating system in the browser with draggable and resizable Liquid Glass windows, Genie-effect minimize/restore animations, a magnified Dock, Menu Bar, Spotlight search, Control Center, and interactive portfolio applications.

## Folder Structure

```text
.
├── docs/                       # Source documents and reference assets
├── public/                     # Static public assets (CV PDF, avatar, favicon, wallpaper)
├── src/
│   ├── app/                    # Root application shell
│   │   └── App.tsx
│   ├── apps/                   # Interactive portfolio applications
│   │   ├── contact/            # Mail-inspired contact form app
│   │   ├── experience/         # Experience, education, and achievements timeline
│   │   ├── finder/             # Finder-style About Me and profile overview
│   │   ├── projects/           # Filterable project explorer and detail view
│   │   ├── resume/             # Built-in resume viewer with download/print
│   │   ├── safari/             # External links browser view
│   │   ├── settings/           # Interactive System Settings panel
│   │   ├── skills/             # Categorized technical skills dashboard
│   │   ├── terminal/           # Interactive developer terminal
│   │   ├── trash/              # Trash app
│   │   ├── appRegistry.tsx     # Lazy-loaded application registry
│   │   └── apps.test.tsx       # Application component tests
│   ├── config/                 # Portfolio data, app definitions, and wallpapers
│   │   ├── apps.config.ts
│   │   ├── portfolio.ts
│   │   └── wallpapers.ts
│   ├── os/                     # Core macOS desktop environment and system UI
│   │   ├── desktop/            # Desktop surface, wallpaper, and desktop icons
│   │   ├── dock/               # Floating magnified Dock and custom app icons
│   │   ├── menu-bar/           # Top menu bar with menus, status icons, and clock
│   │   ├── mobile/             # Responsive mobile/tablet OS shell
│   │   ├── overlays/           # Spotlight, Control Center, Context Menu, Notifications, About modal
│   │   └── window-manager/     # Window frame, focus/z-index manager, and Genie animation
│   ├── shared/                 # Shared hooks, types, and utilities
│   │   ├── hooks/              # Keyboard shortcuts and viewport hooks
│   │   ├── types/              # OS and application TypeScript types
│   │   └── utils/              # Sound feedback utilities
│   ├── state/                  # Global Zustand OS store and window geometry helpers
│   │   ├── useOSStore.ts
│   │   ├── useOSStore.test.ts
│   │   └── windowGeometry.ts
│   ├── styles/                 # Global styles and Liquid Glass CSS utilities
│   │   └── index.css
│   ├── test/                   # Vitest setup
│   │   └── setup.ts
│   └── main.tsx                # Application entry point
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vercel.json
├── vite.config.ts
└── vitest.config.ts
```
