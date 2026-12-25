# STATUS

Newest entries first. Agents: add an entry after every build (see AGENTS.md).

## 2026-12-24 — bot-office-v2 (xAI Grok API + Per-Bot Grok Links)
- **What changed:** Added `GrokAdapter` (`src/adapters/GrokAdapter.ts`) supporting direct browser-to-xAI Grok API calls (`grok-3-mini` / `grok-3` / `grok-2-latest`) using a device-only `localStorage` API key in Settings, plus per-bot **Grok Bot / Project URL** deep-links (`Open in Grok ↗`) and custom per-bot system prompt overrides inside `BotChatDrawer`. Service worker cache bumped to `bot-office-v2-v8`.
- **Live link:** https://kyleepley1418-a11y.github.io/kyle_apps/bot-office-v2/

## 2026-12-24 — bot-office-v2 (56×40m Real Office, Live Bot Screens, Grok-Style Bots & Voice Chat)
- **What changed:** Expanded the campus to a spacious `56m × 40m` real-office layout (`4m` main corridor, conference table, full kitchenette, `9m` warehouse ceiling + HVAC); gave every one of the 30 bots a full `2.2m` desk + ergonomic chair + live `256×128` monitor displaying their current task; redesigned all bots with a friendlier Grok-style rounded physique and glowing eyes; and added walk-up proximity **Chat** & **Voice Chat** (`BotChatDrawer` with Web Speech API mic + speech synthesis). Service worker cache bumped to `bot-office-v2-v7`.
- **Live link:** https://kyleepley1418-a11y.github.io/kyle_apps/bot-office-v2/

## 2026-12-24 — bot-office-v2 (30-Bot Roster & Live Connector)
- **What changed:** Integrated the full 30-bot roster (`Big Chief` + all 9 department teams with `reportsTo` chain of command) across the 3D office and 2nd-Floor Mezzanine, upgraded the Command Center Monitor Wall to a `3 × 10` grid showing all 30 bots with zero cutoff + Department Chiefs rollup, added Search & Department Filter pills in the Live Operations Roster, and added an optional device-only Status JSON / Action Webhook connector in Settings. Service worker cache bumped to `bot-office-v2-v6`.
- **Live link:** https://kyleepley1418-a11y.github.io/kyle_apps/bot-office-v2/

## 2026-12-24 — bot-office-v2 (Phase 4)
- **What changed:** Completed Phase 4 of Bot Office v2: interactive **Break Room Espresso Bar** (brew drinks to boost bot morale & log to Ops Feed), playable **Coffee Rush (15s)** mini-game with local high score, and **3 discoverable 3D HQ Easter Eggs** (Antique Brass Globe, Golden Espresso Mug, Secret Factory Blueprint) with a live **Secrets Found (0/3)** tracker in Settings. Service worker cache bumped to `bot-office-v2-v5`.
- **Live link:** https://kyleepley1418-a11y.github.io/kyle_apps/bot-office-v2/

## 2026-12-24 — bot-office-v2 (Phase 3)
- **What changed:** Shipped Phase 3 of Bot Office v2: live **Owner's Executive Office Customizer** (desk finish, area rug, chair accent persisted locally), **Dad Bot & Family Bot Avatars** customizer (toggle, rename, recolor, and place family companions in any room), and a **walkable 2nd-Floor Steel Mezzanine & Staircase Overlook** (`4.2m` elevation above the East Warehouse bay). Service worker cache bumped to `bot-office-v2-v4`.
- **Live link:** https://kyleepley1418-a11y.github.io/kyle_apps/bot-office-v2/

## 2026-12-24 — bot-office-v2 (Phase 2 Architectural & Monitor Upgrade)
- **What changed:** Replaced all interior glass partitions with solid painted drywall + baseboards; scaled Command Center Monitor Wall to `11.2m × 3.2m` (`1024×512` zero-cutoff fleet & ops feed); raised outer building to an `8.5m`-tall warehouse shell with steel trusses and an East Warehouse / Future Factory expansion bay; added comfy modern wall decor (walnut slat walls, framed art, floating shelves, throw pillows, rugs, floor lamp, whiteboard, indoor plants). Service worker cache bumped to `bot-office-v2-v3`.
- **Live link:** https://kyleepley1418-a11y.github.io/kyle_apps/bot-office-v2/

## 2026-12-24 — bot-office-v2 (Phase 2)
- **What changed:** Shipped Phase 2 of Bot Office v2: live 3D Command Center Monitor Wall (`LIVE FLEET STATUS` & `COMMAND OPS FEED` CanvasTextures), dynamic 3D bot status visors (`active` / `idle` / `paused` / `offline`), **Assign Task** + **Ping** + **Pause/Resume** controls in the Bot Inspector, **Live Operations Roster** drawer in the HUD, and **double-tap-to-hold directional look around** (`Look-Around Active` indicator). Service worker cache bumped to `bot-office-v2-v2`.
- **Live link:** https://kyleepley1418-a11y.github.io/kyle_apps/bot-office-v2/

## 2026-12-24 — bot-office-v2
- **What changed:** Published Phase 1 of Bot Office v2 (realistic PBR 3D virtual headquarters with Front Lobby, Command Center, Owner's Executive Office, Department Wings, and Break Room & Lounge; time-of-day & automatic seasonal theme engine; 1st-person / 3rd-person "Dad Bot" / Command Overview camera modes; WASD + mouse look on desktop and dual analog thumbsticks on mobile; Lite Mode toggle; white-label JSON config schemas and local mock adapters). Service worker cache is `bot-office-v2-v1`.
- **Live link:** https://kyleepley1418-a11y.github.io/kyle_apps/bot-office-v2/

## 2026-12-23 — iep-meeting-prep
- **What changed:** Refreshed IEP Meeting Prep with a warm, calm, reassuring palette (soft alabaster `#F7F5F0`, warm white cards `#FFFEFC`, calming eucalyptus teal `#2A6B67`, supportive honey-amber `#B07D3A`, gentle terracotta `#B85143`), added iPhone notch `safe-area-inset-top` padding on `.top-bar`, replaced placeholder Google Form links with a functional in-app **Quick Beta Feedback** modal (mood chip + note, Share / Copy / Save Note — zero student data, zero dead links), updated manifest theme colors, and bumped service worker cache to `iep-meeting-prep-v8`.
- **Live link:** https://kyleepley1418-a11y.github.io/kyle_apps/iep-meeting-prep/

## 2026-12-23 — iep-meeting-prep (beta prep)
- **What changed:** Prepared IEP Meeting Prep for free public beta: migrated storage from IndexedDB to 100% `localStorage`-only, auto-loaded fictional `"S.T."` demo data on first visit with a one-click **Clear Demo / Start Fresh** banner + Settings control, clarified Trigger/Context & Outcome/Notes fields, added crisp `@media print` one-page summary printing (`Print Summary` buttons), added `og:image`/`twitter:image` & `og:site_name` meta tags, ensured 16px mobile inputs, added **Give Beta Feedback** link placeholders (footer & Settings), and bumped service worker cache to `iep-meeting-prep-v7`.
- **Live link:** https://kyleepley1418-a11y.github.io/kyle_apps/iep-meeting-prep/

## 2026-12-21 — mrs-shelbyes-pantry
- **What changed:** Added the Mrs. Shelbye's Pantry PWA (rustic farmhouse pantry inventory, Gemini Vision multi-item photo scanner, permanent offline QR label & meal card maker with printable canvas PNG export, 2-phone Google Sheet Apps Script sync backend + README, and mobile/iOS Safari ergonomics with safe-area insets, 16px inputs, 44px+ touch targets, and Android/iOS install guidance). Service worker cache is `mrs-shelbyes-pantry-v2`.
- **Live link:** https://kyleepley1418-a11y.github.io/kyle_apps/mrs-shelbyes-pantry/

## 2026-12-20 — pic2lot
- **What changed:** Renamed Antique Lister to Pic2Lot. Moved the PWA to `/pic2lot/`, updated branding, manifest, service worker cache (`pic2lot-v1`), and export filenames. Left a redirect at `/antique-lister/` so previously shared links land on Pic2Lot.
- **Live link:** https://kyleepley1418-a11y.github.io/kyle_apps/pic2lot/

## 2026-12-19 — antique-lister
- **What changed:** Added the Antique Lister PWA (snap antique photos, draft Whatnot listings with Gemini Vision, export Whatnot CSV, photo ZIP, and two-phone JSON batches). Applied iPhone/iOS Safari PWA fixes: camera + Photo Library file picker, iOS status-bar meta, 180×180 apple-touch-icon, notch safe-area header padding, 16px form fields, Web Share export fallback, and empty-MIME/HEIC photo handling. Service worker cache is `antique-lister-v2`.
- **Live link:** https://kyleepley1418-a11y.github.io/kyle_apps/antique-lister/

## 2026-12-19 — iep-meeting-prep
- **What changed:** Added the offline-first IEP Meeting Prep PWA (IndexedDB on the device, local jsPDF, one-page PDF export). First visit starts blank; fictional S.T. sample data loads only from Settings. Added Open Graph/Twitter preview tags, a privacy footer, a maskable icon, and service-worker cache cleanup that only drops this app's old caches.
- **Live link:** https://kyleepley1418-a11y.github.io/kyle_apps/iep-meeting-prep/

## 2026-12-17 — parent-behavior-log
- **What changed:** Added the offline-first Parent Behavior Log PWA (IndexedDB on the device, local Chart.js and jsPDF, trends, medication log, pediatrician PDF export, and 30-day demo data). Removed unused Cordova stubs. Service worker cache cleanup only drops this app's old caches.
- **Live link:** https://kyleepley1418-a11y.github.io/kyle_apps/parent-behavior-log/

## 2026-12-18 — hello-world
- **What changed:** Added crisp PNG icons (192, 512, and a 512 maskable) and pointed the manifest, page icons, and service worker cache at them so Android Chrome can install the app from Add to Home Screen.
- **Live link:** https://kyleepley1418-a11y.github.io/kyle_apps/hello-world/

## 2026-12-16 — hello-world
- **What changed:** Created the starter PWA (offline service worker, manifest, icons, tap counter saved in localStorage) to prove the GitHub Pages pipeline.
- **Live link:** https://kyleepley1418-a11y.github.io/kyle_apps/hello-world/
