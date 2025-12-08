# Tech-Spec: Janction Wallet Extension - Dashboard Frontend

**Created:** 2025-12-04
**Status:** ✅ Completed - Implementation Finished

## Overview

### Problem Statement

Build a frontend-only mockup/prototype for the Janction crypto wallet browser extension dashboard. The goal is to demonstrate the user experience and visual design for token balance display and token list management. This is a prototype to showcase the UI/UX before implementing full blockchain integration.

### Solution

Create a Next.js-based browser extension frontend that displays:
- Account header with wallet address
- Total balance display with change indicators
- Quick action buttons (Deposit, Send, Receive)
- Token list view with balance and price change information
- Bottom navigation bar (static, non-functional for MVP)

The extension will use React/Next.js with Tailwind CSS, mapped to the existing Kana Colors design system. All data will be mock/static for this prototype phase.

### Scope (In/Out)

**In Scope:**
- Dashboard view with token balance and list
- Static/mock data display
- Dark mode UI matching Kana Colors design system
- Responsive layout optimized for browser extension popup dimensions
- Visual polish matching provided design reference

**Out of Scope:**
- Real blockchain integration
- Actual wallet functionality (send/receive transactions)
- Collectibles tab content (placeholder only)
- Functional navigation to other pages (Swap, Settings, Search)
- Backend API integration
- Authentication/account management
- Multi-account switching

## Context for Development

### Codebase Patterns

**Tech Stack:**
- **Framework:** Next.js (with static export for extension compatibility)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Build:** Next.js static export (`output: 'export'`)
- **Extension:** Browser Extension Manifest V3

**Project Structure:**
```
janction-wallet/
├── public/
│   ├── manifest.json          # Extension manifest
│   └── popup.html            # Extension popup entry point
├── src/
│   ├── components/
│   │   ├── Header.tsx        # Account header component
│   │   ├── BalanceDisplay.tsx # Total balance section
│   │   ├── ActionButtons.tsx  # Deposit/Send/Receive buttons
│   │   ├── TokenList.tsx      # Token list component
│   │   ├── TokenRow.tsx       # Individual token row
│   │   └── BottomNav.tsx      # Bottom navigation bar
│   ├── styles/
│   │   └── globals.css        # Tailwind imports + custom CSS
│   └── pages/
│       └── index.tsx          # Dashboard page
├── tailwind.config.js         # Tailwind config with Kana Colors
├── next.config.js            # Next.js config (static export)
└── package.json
```

### Files to Reference

**Design System:**
- `.temp/Kana Colors.json` - Figma variable collection with Light/Dark mode colors
  - Primary: `rgb(0, 255, 240)` (Cyan/Turquoise)
  - Surface 0 (Dark Mode): `rgb(8, 10, 10)` (Deep dark background)
  - Surface 1 (Dark Mode): `rgb(18, 20, 20)` (Card background)
  - Text 1 (Dark Mode): `rgb(255, 255, 255)` (Primary text)
  - Success colors for positive changes
  - Error colors for negative changes

**Design Reference:**
- Dashboard screenshot showing:
  - Header: Account selector, wallet address, notification icon
  - Balance: Large total balance ($24,562.80), change indicator (+$1,240.50, +5.24%)
  - Actions: Three circular buttons (Deposit highlighted in cyan, Send/Receive in dark gray)
  - Tabs: "Tokens" (active, cyan pill) and "Collectibles" (inactive)
  - Token List: Bitcoin, Ethereum, Solana, Tether with icons, amounts, values, and change percentages
  - Bottom Nav: Portfolio (active), Swap, Settings, Search

### Technical Decisions

1. **Next.js Static Export:** Using `output: 'export'` to generate static HTML/CSS/JS files compatible with browser extensions (no Node.js runtime required)

2. **Tailwind CSS:** Mapping Kana Colors JSON variables to Tailwind config for consistent theming. Dark mode will be default.

3. **Component Architecture:** Atomic design approach - small, reusable components (TokenRow, ActionButton) composed into larger sections (TokenList, BalanceDisplay)

4. **Mock Data:** Hardcoded token data matching the design reference (Bitcoin, Ethereum, Solana, Tether) with realistic values

5. **Extension Manifest:** Manifest V3 format for Chrome/Firefox/Safari compatibility

6. **Routing:** Single-page application (SPA) - no routing needed for MVP, just the dashboard view

7. **Responsive Design:** Fixed width optimized for extension popup (~400px width typical)

## Implementation Plan

### Tasks

- [x] **Task 1: Project Setup**
  - Initialize Next.js project with TypeScript
  - Configure `next.config.js` for static export (`output: 'export'`)
  - Install Tailwind CSS and configure `tailwind.config.js`
  - Create basic project structure (components, pages, styles directories)
  - Set up `package.json` with required dependencies

- [x] **Task 2: Design System Integration**
  - Parse `.temp/Kana Colors.json` to extract color values
  - Map Figma variables to Tailwind config colors
  - Create Tailwind theme with Dark Mode colors:
    - Surface colors (Surface 0, 1, 2, 3)
    - Text colors (Text 1, 2, 3, Accent variants)
    - Primary color (Cyan/Turquoise)
    - Success, Error, Warning colors
    - Border colors
  - Test color application in a simple component

- [x] **Task 3: Extension Manifest Setup**
  - Create `public/manifest.json` with Manifest V3 structure
  - Configure extension metadata (name, version, description)
  - Set popup entry point (`popup.html`)
  - Define extension icons (placeholder for now)
  - Test extension loads in browser

- [x] **Task 4: Header Component**
  - Create `components/Header.tsx`
  - Display account name ("Account 1")
  - Show truncated wallet address ("0x71C...9A23") with copy icon
  - Add notification bell icon with indicator dot
  - Style with Kana Colors (Surface 1 background, Text 1 for text)

- [x] **Task 5: Balance Display Component**
  - Create `components/BalanceDisplay.tsx`
  - Display "Total Balance" label
  - Show large balance amount ($24,562.80)
  - Add eye icon for balance visibility toggle (non-functional for MVP)
  - Display change amount (+$1,240.50) and percentage (+5.24%)
  - Style change indicator with green pill background and arrow icon
  - Use appropriate typography hierarchy

- [x] **Task 6: Action Buttons Component**
  - Create `components/ActionButtons.tsx`
  - Create `components/ActionButton.tsx` (reusable button)
  - Implement three buttons: Deposit, Send, Receive
  - Deposit button: Cyan background (Primary color), white plus icon
  - Send/Receive buttons: Dark gray background (Surface 2), white icons
  - Add hover states (subtle scale/opacity change)
  - Display labels below each button

- [x] **Task 7: Token List Component**
  - Create `components/TokenList.tsx`
  - Create `components/TokenRow.tsx` for individual tokens
  - Implement token row layout:
    - Left: Token icon (circular, colored background)
    - Middle: Token name and amount (e.g., "Bitcoin", "0.423 BTC")
    - Right: USD value and change percentage
  - Add mock data for 4 tokens:
    - Bitcoin: 0.423 BTC, $16,240.50, +2.4%
    - Ethereum: 4.12 ETH, $7,892.12, -1.2%
    - Solana: 145.5 SOL, $430.18, +8.5%
    - Tether: 1,240 USDT, $1,240.00, 0.0%
  - Style positive changes in green, negative in red
  - Add hover states for rows

- [x] **Task 8: Tab Navigation**
  - Create tab component for "Tokens" and "Collectibles"
  - "Tokens" tab: Active state with cyan pill background
  - "Collectibles" tab: Inactive state with dark gray background
  - Place above token list

- [x] **Task 9: Bottom Navigation Bar**
  - Create `components/BottomNav.tsx`
  - Display four navigation items: Portfolio, Swap, Settings, Search
  - Portfolio: Active state (cyan icon and text)
  - Other items: Inactive state (white icon and text)
  - Fixed position at bottom
  - Non-functional links for MVP (just visual states)

- [x] **Task 10: Dashboard Page Assembly**
  - Create `src/pages/index.tsx`
  - Import and compose all components:
    - Header
    - BalanceDisplay
    - ActionButtons
    - TabNavigation
    - TokenList
    - BottomNav
  - Set page background to Surface 0 (dark mode)
  - Ensure proper spacing and layout
  - Test responsive behavior

- [x] **Task 11: Extension Popup HTML**
  - Create `public/popup.html`
  - Set up HTML structure with Next.js script references
  - Configure viewport for extension popup dimensions
  - Link to built Next.js assets

- [x] **Task 12: Build & Test**
  - Run `npm run build` to generate static export
  - Copy built files to extension-compatible structure
  - Load extension in Chrome/Firefox developer mode
  - Verify all components render correctly
  - Check color accuracy against design reference
  - Test extension popup dimensions and scrolling

### Acceptance Criteria

- [ ] **AC 1: Project Setup**
  - Given: Fresh project directory
  - When: Running `npm install` and `npm run dev`
  - Then: Next.js dev server starts without errors, Tailwind CSS is configured

- [ ] **AC 2: Design System**
  - Given: Kana Colors JSON file exists
  - When: Viewing any component with Tailwind classes
  - Then: Colors match Dark Mode values from Figma variables (Surface 0, Primary cyan, etc.)

- [ ] **AC 3: Extension Manifest**
  - Given: Built extension files
  - When: Loading extension in Chrome/Firefox
  - Then: Extension appears in browser, popup opens without errors

- [ ] **AC 4: Header Component**
  - Given: Dashboard page loaded
  - When: Viewing the header
  - Then: Shows "Account 1", truncated address "0x71C...9A23", notification bell with cyan dot

- [ ] **AC 5: Balance Display**
  - Given: Dashboard page loaded
  - When: Viewing balance section
  - Then: Shows "Total Balance", "$24,562.80", "+$1,240.50 (+5.24%)" in green pill, eye icon visible

- [ ] **AC 6: Action Buttons**
  - Given: Dashboard page loaded
  - When: Viewing action buttons
  - Then: Three buttons displayed (Deposit cyan, Send/Receive dark gray), labels below, hover effects work

- [ ] **AC 7: Token List**
  - Given: Dashboard page loaded
  - When: Viewing token list
  - Then: Shows 4 tokens (Bitcoin, Ethereum, Solana, Tether) with correct icons, amounts, values, and change percentages (green for positive, red for negative)

- [ ] **AC 8: Tab Navigation**
  - Given: Dashboard page loaded
  - When: Viewing tabs
  - Then: "Tokens" tab has cyan background (active), "Collectibles" tab is gray (inactive)

- [ ] **AC 9: Bottom Navigation**
  - Given: Dashboard page loaded
  - When: Viewing bottom nav
  - Then: Four items displayed, Portfolio is cyan (active), others are white (inactive), fixed at bottom

- [ ] **AC 10: Visual Match**
  - Given: Design reference screenshot
  - When: Comparing built extension to screenshot
  - Then: Layout, spacing, colors, typography match design reference within acceptable variance

- [ ] **AC 11: Extension Functionality**
  - Given: Built extension loaded in browser
  - When: Clicking extension icon
  - Then: Popup opens, dashboard displays correctly, no console errors

## Additional Context

### Dependencies

**Required Packages:**
- `next` (^14.0.0) - React framework
- `react` (^18.0.0) - UI library
- `react-dom` (^18.0.0) - DOM rendering
- `typescript` (^5.0.0) - Type safety
- `tailwindcss` (^3.4.0) - Styling
- `autoprefixer` (^10.4.0) - CSS vendor prefixes
- `postcss` (^8.4.0) - CSS processing

**Dev Dependencies:**
- `@types/react` - TypeScript types
- `@types/node` - Node.js types
- `eslint` - Code linting
- `eslint-config-next` - Next.js ESLint config

### Testing Strategy

**Manual Testing:**
- Visual comparison with design reference
- Extension popup rendering in Chrome/Firefox
- Component hover states and interactions
- Color accuracy verification
- Responsive behavior check

**No Automated Tests Required:**
- This is a frontend-only mockup/prototype
- No business logic to test
- Visual QA will be sufficient for MVP

### Notes

- **Color Conversion:** Figma RGB values (0-1 range) need conversion to CSS RGB (0-255) or hex format
- **Icon Assets:** Token icons (Bitcoin, Ethereum, Solana, Tether) will need to be sourced or created as SVG/PNG
- **Extension Dimensions:** Typical popup size is ~400px width, height varies based on content (estimate ~600px for this dashboard)
- **Future Considerations:** This prototype sets foundation for real wallet integration - component structure should be reusable
- **Browser Compatibility:** Manifest V3 works in Chrome, Firefox, Edge. Safari may need Manifest V2 fallback if required later

