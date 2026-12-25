# macOS Portfolio — Personal Developer Portfolio

<h3 align="center">A portfolio that feels like an operating system, not just a website.</h3>

<p align="center">
  An interactive, macOS-inspired personal portfolio built with React, TypeScript, Vite, Tailwind CSS, Zustand, and Framer Motion. It recreates a desktop operating system in the browser with draggable and resizable Liquid Glass windows, Genie-effect minimize/restore animations, a magnified Dock, Menu Bar, Spotlight search, Control Center, and interactive portfolio applications.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Design-macOS_Inspired-black?style=for-the-badge&logo=apple&logoColor=white" />
  <img src="https://img.shields.io/badge/Status-Active-success?style=for-the-badge" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" />
</p>

---

## ✨ Overview

Why should a portfolio look like every other portfolio?

This project reimagines the traditional developer portfolio as an interactive macOS-inspired desktop environment. Instead of navigating through conventional web pages, visitors can explore a desktop-like interface with windows, a dock, a menu bar, and a familiar operating-system aesthetic.

The goal is simple: combine **creative UI engineering, interactive experiences, and personal branding** into one cohesive digital space.

## 🚀 Features

- **macOS-Inspired Interface** – A desktop experience inspired by Apple's macOS design language.
- **Interactive Windows** – Explore different sections through desktop-style application windows.
- **Dock Experience** – Quick access to different portfolio sections through a macOS-inspired dock.
- **Top Menu Bar** – A familiar desktop menu bar for navigation and system-style information.
- **Window Animations** – Smooth transitions and interactions for a more realistic desktop experience.
- **Responsive Design** – Adaptable interface for desktop, tablet, and mobile devices.
- **Personalized Desktop** – Custom wallpapers, icons, typography, and visual elements.
- **Project Showcase** – A dedicated space to explore my development projects.
- **About & Skills** – Learn about my background, technical interests, and expertise.
- **Contact Integration** – Easy access to connect and collaborate.

## 🖥️ Interface Preview

<!-- Add screenshots or GIFs of your portfolio here -->

| Desktop Environment | Application Windows |
|:---:|:---:|
| Add Desktop Screenshot | Add Windows Screenshot |

| Dock & Menu Bar | Mobile Experience |
|:---:|:---:|
| Add Dock Screenshot | Add Mobile Screenshot |

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Structure |
| CSS3 | Styling and animations |
| JavaScript | Interactions and functionality |
| [Add Framework] | [Purpose] |
| [Add Libraries] | [Purpose] |

*Update this section to reflect the actual technologies used in the project.*

## 📂 Project Structure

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

*The structure above is illustrative. Adjust it according to your actual project.*

## ⚡ Getting Started

Want to run this project locally?

### 1. Clone the repository

```bash
git clone https://github.com/ashritanshuman/macOS.git
```

### 2. Navigate to the project directory

```bash
cd macOS
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

*If your project uses plain HTML, CSS, and JavaScript, you can simply open `index.html` or use VS Code Live Server instead.*

## 🎨 Design Philosophy

This portfolio is built around three principles:

**1. Familiarity**

Leverage the familiar macOS desktop experience to make exploration intuitive.

**2. Minimalism**

Keep the interface clean, focused, and visually consistent without unnecessary visual clutter.

**3. Interaction**

Make the portfolio something visitors can explore rather than just scroll through.

## 🌐 Live Demo

<p align="center">
  <a href="https://ashritdev.vercel.app/">
    <strong>Explore the Live Portfolio →</strong>
  </a>
</p>

## 🗺️ Roadmap

- [x] macOS-inspired desktop interface
- [x] Desktop navigation experience
- [x] Portfolio sections and project showcase
- [ ] More interactive desktop applications
- [ ] Enhanced mobile experience
- [ ] Additional customization options
- [ ] Performance and accessibility improvements

## 🤝 Contributing

This is a personal portfolio project, but ideas, suggestions, and constructive feedback are always welcome.

If you find a bug or have an improvement in mind:

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Submit a pull request.

## 📬 Connect With Me

**Ashrit Anshuman**

- Portfolio: [ashritai.vercel.app](https://ashritai.vercel.app/)
- GitHub: [@ashritanshuman](https://github.com/ashritanshuman)
- LinkedIn: [Add LinkedIn Profile]

---

<p align="center">
  Designed and developed with curiosity, creativity, and code.
  <br/>
  <strong>© 2026 Ashrit Anshuman</strong>
</p>

<p align="center">
  If you like this project, consider giving it a ⭐ on GitHub!
</p>
