# AUREX

**AUREX** is a lightweight desktop video creation studio with AI Autopilot as its central experience.

## First release — 0.1.0

- Tauri 2 + Rust desktop shell
- React + TypeScript interface
- Home Studio, AI Autopilot and Editor workspaces
- Windows x64 build through GitHub Actions

## Development

Requirements: Node.js 22+, Rust stable, and the Windows C++ Build Tools / WebView2 prerequisites for Tauri.

```bash
npm install
npm run tauri dev
```

## Production build

```bash
npm run tauri build
```

The initial CI workflow builds the Windows x64 executable and publishes it as a GitHub Actions artifact. Media processing and AI inference are not implemented in this UI foundation yet.
