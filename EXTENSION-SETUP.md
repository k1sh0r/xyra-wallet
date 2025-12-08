# Browser Extension Setup Guide

## Quick Start

1. **Build the extension:**
   ```bash
   npm install
   npm run build
   ```

2. **Load in Chrome/Edge:**
   - Open `chrome://extensions/` (or `edge://extensions/`)
   - Enable "Developer mode" (toggle in top-right corner)
   - Click "Load unpacked"
   - Select the `out` folder from this project
   - The Janction Wallet icon should appear in your extensions

3. **Load in Firefox:**
   - Open `about:debugging#/runtime/this-firefox`
   - Click "Load Temporary Add-on..."
   - Navigate to the `out` folder
   - Select `manifest.json`
   - The extension loads (temporary until browser restart)

## Build Process

The `npm run build` command automatically:
1. ✅ Builds Next.js static export
2. ✅ Renames `_next` → `next` (browser extensions don't allow `_` prefixes)
3. ✅ Updates all HTML references to the renamed directory
4. ✅ Copies icon assets to output directory
5. ✅ Generates extension-ready files in `out/`

## Folder Structure After Build

```
out/
├── icons/
│   ├── icon-16.png
│   ├── icon-48.png
│   └── icon-128.png
├── next/                  # Renamed from _next
│   └── static/
│       ├── chunks/
│       └── css/
├── index.html            # Main dashboard
├── popup.html            # Extension popup entry
├── manifest.json         # Extension manifest
└── 404.html
```

## Common Issues

### ❌ Error: "Filenames starting with '_' are reserved"
**Cause:** Next.js generates `_next` directory by default  
**Fix:** Run `npm run build` - the build script automatically renames it to `next`

### ❌ Error: "Could not load icon 'icon-16.png'"
**Cause:** Icon files missing or wrong path in manifest  
**Fix:** Build creates placeholder icons automatically. Check `out/icons/` exists

### ❌ Extension popup is blank
**Cause:** HTML references broken after build  
**Fix:** Rebuild with `npm run build` - ensures all paths are updated correctly

## Development Workflow

1. Make changes to components in `src/`
2. Run `npm run build`
3. Reload extension in browser:
   - Chrome: Click reload icon on extension card in `chrome://extensions/`
   - Firefox: Click "Reload" in `about:debugging`

## Production Checklist

Before publishing:
- [ ] Replace placeholder icons with proper brand icons
- [ ] Test in all target browsers (Chrome, Firefox, Edge, Safari)
- [ ] Update manifest description and version
- [ ] Add required permissions (if blockchain integration added)
- [ ] Test popup dimensions (currently 400px width × auto height)
- [ ] Verify all colors match design system
- [ ] Add proper error boundaries and loading states
- [ ] Add real token data integration (currently mock data)

## Technical Details

**Manifest Version:** 3 (latest standard)  
**Popup Entry:** `index.html` (generated from Next.js)  
**Permissions:** None (frontend-only mockup)  
**Supported Browsers:** Chrome, Edge, Firefox (Manifest V3)

**Next.js Config:**
- `output: 'export'` - Static HTML export
- `images.unoptimized: true` - No image optimization (extension compatible)

**Build Scripts:**
- `build-extension.js` - Post-build processing
- `create-placeholder-icons.js` - Icon generation

## Need Help?

Check the main [README.md](./README.md) for project details and development commands.




