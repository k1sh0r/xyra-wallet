# Janction Wallet Extension

Frontend-only mockup/prototype for the Janction crypto wallet browser extension dashboard.

## Tech Stack

- **Next.js 14** (Static Export)
- **React 18**
- **TypeScript**
- **Tailwind CSS** (with Kana Colors design system)

## Setup

1. Install dependencies:
```bash
npm install
```

2. Build the extension:
```bash
npm run build
```
This automatically renames `_next` to `next` (required for browser extensions - filenames starting with "_" are reserved).

3. Load extension in browser:
   - **Chrome/Edge**: Go to `chrome://extensions/`, enable "Developer mode", click "Load unpacked", select the `out` directory
   - **Firefox**: Go to `about:debugging`, click "This Firefox", click "Load Temporary Add-on", select `out/manifest.json`

## Project Structure

```
janction-wallet/
├── src/
│   ├── components/     # React components
│   ├── pages/         # Next.js pages
│   └── styles/        # Global CSS
├── public/            # Static assets & manifest
├── out/               # Build output (extension files)
└── package.json
```

## Features

- ✅ Dashboard with token balance display
- ✅ Token list (Bitcoin, Ethereum, Solana, Tether)
- ✅ Action buttons (Deposit, Send, Receive)
- ✅ Dark mode UI matching Kana Colors design system
- ✅ Responsive layout optimized for extension popup

## Development

```bash
npm run dev    # Start dev server
npm run build  # Build for production
npm run lint   # Run ESLint
```

## Notes

- This is a **frontend-only mockup** - no blockchain integration
- All data is static/mock
- Extension popup dimensions: ~400px width
- Colors mapped from `.temp/Kana Colors.json` Figma variables
- Icons are placeholder PNGs - replace with proper design assets for production

## Troubleshooting

**Issue: `_next` directory error**
- Solution: Run `npm run build` - it automatically renames `_next` to `next`

**Issue: Missing icons error**
- Solution: Icons are auto-generated during build. Check `out/icons/` directory exists

