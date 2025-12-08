# Validation Checklist: Dashboard Frontend

**Tech Spec:** `tech-spec-janction-wallet-dashboard.md`  
**Created:** 2025-12-04  
**Status:** 🔄 In Progress

## Instructions

This checklist validates all Acceptance Criteria (ACs) from the tech spec. For each AC:
1. ✅ Mark as complete when verified
2. ❌ Mark as failed if issue found (add notes)
3. 📝 Add notes for any deviations or observations

---

## AC 1: Project Setup

**Given:** Fresh project directory  
**When:** Running `npm install` and `npm run dev`  
**Then:** Next.js dev server starts without errors, Tailwind CSS is configured

### Validation Steps:
- [✅] Run `npm install` - verify no errors
- [✅] Run `npm run dev` - verify dev server starts
- [ ] Check browser console for errors
- [✅] Verify Tailwind CSS is working (check for styled components)
- [✅] Verify TypeScript compilation succeeds

**Status:** ⬜ Not Started | ✅ Pass | ❌ Fail  
**Notes:** _Add any observations here_

---

## AC 2: Design System

**Given:** Kana Colors JSON file exists  
**When:** Viewing any component with Tailwind classes  
**Then:** Colors match Dark Mode values from Figma variables (Surface 0, Primary cyan, etc.)

### Validation Steps:
- [✅] Verify `.temp/Kana Colors.json` exists
- [✅] Check `tailwind.config.js` has Kana Colors mapped
- [✅] Inspect components in browser DevTools
- [✅] Verify Surface 0 background color matches (`rgb(8, 10, 10)`)
- [✅] Verify Surface 1 card color matches (`rgb(18, 20, 20)`)
- [✅] Verify Primary cyan color matches (`rgb(0, 255, 240)`)
- [✅] Verify Text 1 color is white (`rgb(255, 255, 255)`)
- [✅] Verify Success green for positive changes
- [✅] Verify Error red for negative changes

**Status:** ⬜ Not Started | ✅ Pass | ❌ Fail  
**Notes:** _Add any observations here_

---

## AC 3: Extension Manifest

**Given:** Built extension files  
**When:** Loading extension in Chrome/Firefox  
**Then:** Extension appears in browser, popup opens without errors

### Validation Steps:
- [✅] Run `npm run build` - verify build succeeds
- [✅] Check `out/manifest.json` exists and is valid
- [✅] Load extension in Chrome (chrome://extensions/)
- [✅] Load extension in Firefox (about:debugging)
- [✅] Verify extension icon appears in browser toolbar
- [✅] Click extension icon - verify popup opens
- [✅] Check browser console for errors when popup opens
- [✅] Verify no CORS or CSP errors

**Status:** ⬜ Not Started | ✅ Pass | ❌ Fail  
**Notes:** _Add any observations here_

---

## AC 4: Header Component

**Given:** Dashboard page loaded  
**When:** Viewing the header  
**Then:** Shows "Account 1", truncated address "0x71C...9A23", notification bell with cyan dot

### Validation Steps:
- [✅] Verify "Account 1" text is visible
- [✅] Verify wallet address shows truncated format "0x71C...9A23"
- [✅] Verify notification bell icon is present
- [✅] Verify notification bell has cyan indicator dot
- [✅] Check header background color (Surface 1)
- [✅] Verify header text color (Text 1 - white)
- [⬜] Test copy address functionality (if implemented)

**Status:** ⬜ Not Started | ✅ Pass | ❌ Fail  
**Notes:** _Add any observations here_

---

## AC 5: Balance Display

**Given:** Dashboard page loaded  
**When:** Viewing balance section  
**Then:** Shows "Total Balance", "$24,562.80", "+$1,240.50 (+5.24%)" in green pill, eye icon visible

### Validation Steps:
- [✅] Verify "Total Balance" label is visible
- [✅] Verify balance amount shows "$24,562.80"
- [✅] Verify change amount shows "+$1,240.50"
- [✅] Verify change percentage shows "+5.24%"
- [✅] Verify change indicator has green pill background
- [✅] Verify eye icon is visible (balance visibility toggle)
- [✅] Check typography hierarchy (balance should be large)
- [❌] Verify spacing and alignment

**Status:** ⬜ Not Started | ✅ Pass | ❌ Fail  
**Notes:** bottom navigation sticking too tight, it would be better if the total width of the extension pop up is slightly wider

---

## AC 6: Action Buttons

**Given:** Dashboard page loaded  
**When:** Viewing action buttons  
**Then:** Three buttons displayed (Deposit cyan, Send/Receive dark gray), labels below, hover effects work

### Validation Steps:
- [✅] Verify three buttons are displayed: Deposit, Send, Receive
- [✅] Verify Deposit button has cyan background (Primary color)
- [✅] Verify Send button has dark gray background (Surface 2)
- [✅] Verify Receive button has dark gray background (Surface 2)
- [✅] Verify button labels appear below each button
- [✅] Test hover state on Deposit button (visual feedback)
- [✅] Test hover state on Send button (visual feedback)
- [✅] Test hover state on Receive button (visual feedback)
- [✅] Verify button icons are visible and properly sized
- [✅] Check button spacing and alignment

**Status:** ⬜ Not Started | ✅ Pass | ❌ Fail  
**Notes:** contrast issues for white text in cyan background, make the text black on cyan bg

---

## AC 7: Token List

**Given:** Dashboard page loaded  
**When:** Viewing token list  
**Then:** Shows 4 tokens (Bitcoin, Ethereum, Solana, Tether) with correct icons, amounts, values, and change percentages (green for positive, red for negative)

### Validation Steps:
- [✅] Verify 4 tokens are displayed: Bitcoin, Ethereum, Solana, Tether
- [✅] Verify Bitcoin shows: 0.423 BTC, $16,240.50, +2.4% (green)
- [✅] Verify Ethereum shows: 4.12 ETH, $7,892.12, -1.2% (red)
- [✅] Verify Solana shows: 145.5 SOL, $430.18, +8.5% (green)
- [✅] Verify Tether shows: 1,240 USDT, $1,240.00, 0.0%
- [✅] Verify token icons are visible (circular backgrounds)
- [✅] Verify positive changes are displayed in green
- [✅] Verify negative changes are displayed in red
- [✅] Test hover state on token rows (visual feedback)
- [✅] Check token list spacing and alignment
- [✅] Verify token amounts are formatted correctly

**Status:** ⬜ Not Started | ✅ Pass | ❌ Fail  
**Notes:** Actual logo of Bitcoin, Ethereum, Solana, Tether or any other token should be displayed

---

## AC 8: Tab Navigation

**Given:** Dashboard page loaded  
**When:** Viewing tabs  
**Then:** "Tokens" tab has cyan background (active), "Collectibles" tab is gray (inactive)

### Validation Steps:
- [✅] Verify two tabs are displayed: "Tokens" and "Collectibles"
- [✅] Verify "Tokens" tab has cyan pill background (active state)
- [✅] Verify "Collectibles" tab has dark gray background (inactive state)
- [❌] Verify "Tokens" tab text is visible and readable
- [✅] Verify "Collectibles" tab text is visible and readable
- [✅] Check tab spacing and alignment
- [✅] Verify tabs are positioned above token list

**Status:** ⬜ Not Started | ✅ Pass | ❌ Fail  
**Notes:** contrast issues for white text in cyan background, make the text black on cyan bg

---

## AC 9: Bottom Navigation

**Given:** Dashboard page loaded  
**When:** Viewing bottom nav  
**Then:** Four items displayed, Portfolio is cyan (active), others are white (inactive), fixed at bottom

### Validation Steps:
- [✅] Verify four navigation items: Portfolio, Swap, Settings, Search
- [✅] Verify Portfolio item has cyan icon and text (active state)
- [✅] Verify Swap item has white icon and text (inactive state)
- [✅] Verify Settings item has white icon and text (inactive state)
- [✅] Verify Search item has white icon and text (inactive state)
- [✅] Verify bottom nav is fixed at bottom of viewport
- [❌] Verify icons are visible for all nav items
- [❌] Check nav item spacing and alignment
- [✅] Verify bottom nav doesn't overlap content when scrolling

**Status:** ⬜ Not Started | ✅ Pass | ❌ Fail  
**Notes:** _Add any observations here_

---

## AC 10: Visual Match

**Given:** Design reference screenshot  
**When:** Comparing built extension to screenshot  
**Then:** Layout, spacing, colors, typography match design reference within acceptable variance

### Validation Steps:
- [❌] Compare overall layout structure
- [✅] Verify component positioning matches design
- [✅] Check spacing between components (margins/padding)
- [✅] Verify color accuracy (compare to design reference)
- [✅] Check typography (font sizes, weights, line heights)
- [✅] Verify icon sizes and positioning
- [✅] Check button sizes and shapes
- [✅] Verify token row heights and spacing
- [✅] Compare overall visual hierarchy
- [✅] Note any deviations (acceptable variance)

**Status:** ⬜ Not Started | ✅ Pass | ❌ Fail  
**Notes:** _Add any observations here_

---

## AC 11: Extension Functionality

**Given:** Built extension loaded in browser  
**When:** Clicking extension icon  
**Then:** Popup opens, dashboard displays correctly, no console errors

### Validation Steps:
- [✅] Build extension: `npm run build`
- [✅] Load extension in browser
- [✅] Click extension icon in toolbar
- [✅] Verify popup opens smoothly
- [✅] Verify dashboard displays immediately
- [❌] Check browser console (F12) - verify no errors
- [✅] Check Network tab - verify all assets load
- [❌] Verify popup dimensions are correct (~400px width)
- [✅] Test scrolling if content exceeds viewport
- [✅] Verify extension works after browser restart

**Status:** ⬜ Not Started | ✅ Pass | ❌ Fail  
**Notes:** _Add any observations here_

---

## Overall Validation Summary

**Total ACs:** 11  
**Passed:** ___ / 11  
**Failed:** ___ / 11  
**Not Started:** ___ / 11

### Critical Issues Found:
_List any critical issues that block release_

### Minor Issues Found:
_List any minor issues that should be addressed_

### Recommendations:
_Add any recommendations for improvements_

---

## Sign-off

**Validated by:** _________________  
**Date:** _________________  
**Final Status:** ⬜ Ready for Release | ⬜ Needs Rework | ⬜ Blocked
