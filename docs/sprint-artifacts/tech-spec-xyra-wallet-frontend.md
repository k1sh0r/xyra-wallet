# Tech-Spec: Janction Wallet Extension Frontend (Dashboard MVP)

**Created:** 2025-12-04
**Status:** Ready for Development

## Overview

### Problem Statement
We need a high-fidelity frontend prototype for the Janction Wallet browser extension. It must demonstrate the core user experience (dashboard, balance, token list) without requiring a backend or blockchain connection yet.

### Solution
Build a **Next.js Static HTML Application** (SPA) optimized for browser extension deployment. Use **Tailwind CSS** for styling, strictly adhering to the "Kana Colors" dark mode design system to ensure a premium, futuristic aesthetic.

### Scope (In/Out)
**IN:**
- Next.js + Tailwind CSS project setup.
- Browser Extension Manifest (V3).
- Dark Mode UI implementation (Kana Colors).
- **Dashboard Screen**:
    - Header (Account selector, Network status).
    - Total Balance Display.
    - Action Buttons (Deposit, Send, Receive) - Visual only.
    - Token List (Bitcoin, Ethereum, Solana, Tether) - Mock data.
    - Bottom Navigation - Visual only.

**OUT:**
- Real blockchain integration (Connect/Sign).
- State management (Redux/Context) beyond simple UI state.
- Navigation to other pages (Swap, Settings, etc.).
- "Collectibles" tab content.
- Light mode (Dark mode only for MVP).

## Context for Development

### Codebase Patterns
- **Framework**: Next.js 14+ (Pages router or App router with `output: 'export'`).
- **Styling**: Tailwind CSS with custom config mapping `Kana Colors`.
- **Icons**: Lucide React or Heroicons (matching the clean line style).
- **Font**: Sans-serif (Inter or similar system font).

### Files to Reference
- `.temp/Kana Colors.json`: Source of truth for color variables.
- `public/manifest.json`: Browser extension configuration.

### Technical Decisions
- **Static Export**: Using `output: 'export'` to generate HTML/CSS/JS for the extension, as there is no Node.js runtime.
- **Memory/Hash Routing**: Standard history API might be flaky in extensions; strictly single-page dashboard for now avoids this complexity.
- **Mock Data**: All token data will be hardcoded in a `data/tokens.ts` file.

## Implementation Plan

### Tasks

- [ ] **Project Initialization**:
    - Initialize Next.js project (TypeScript, Tailwind).
    - Configure `next.config.js` for static export.
    - Create `public/manifest.json` (Manifest V3).
- [ ] **Design System Setup**:
    - specific `tailwind.config.ts` with `Kana Colors` (Surface 0, Surface 1, Primary Cyan, Success Green, etc.).
    - Set global body styles (Dark background).
- [ ] **Component Implementation**:
    - `components/Layout.tsx`: Wrapper for the 375px-ish width container.
    - `components/Header.tsx`: Account and Network selector.
    - `components/BalanceDisplay.tsx`: Large text balance with percentage change.
    - `components/ActionButtons.tsx`: Circular buttons with icons.
    - `components/TokenList.tsx`: List of assets with icons and values.
    - `components/BottomNav.tsx`: Fixed bottom navigation bar.
- [ ] **Dashboard Assembly**:
    - Assemble components on `pages/index.tsx`.
    - Verify pixel-perfect spacing and gradients.

### Acceptance Criteria

- [ ] **AC 1**: Project builds to `out/` directory containing `index.html` and `manifest.json`.
- [ ] **AC 2**: Loading the unpacked extension in Chrome shows the popup correctly.
- [ ] **AC 3**: UI matches the "Dark Mode" aesthetic:
    - Background is `Surface 0`/`Surface 1`.
    - Primary actions use the Cyan accent.
    - Text is white/grey based on hierarchy.
- [ ] **AC 4**: Hover states exist for interactive elements (Buttons, List items).
- [ ] **AC 5**: Token list displays at least 4 mock tokens (BTC, ETH, SOL, USDT).

## Additional Context

### Dependencies
- `next`
- `react`, `react-dom`
- `tailwindcss`, `postcss`, `autoprefixer`
- `lucide-react` (for icons)

### Notes
- The "Tokens" tab should be active by default.
- Ensure the popup width/height is set in `body` (e.g., `w-[375px] h-[600px]`).
