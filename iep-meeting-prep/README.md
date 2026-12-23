# IEP Meeting Prep

Offline-first personal observation logger and one-page meeting summary builder for parents and school staff. Stores all data locally in the browser via `localStorage` with zero accounts, zero logins, zero cloud sync, and zero outside network calls. Pre-loads realistic fictional `"S.T."` demo data on first visit with a one-click **Clear Demo / Start Fresh** button.

> **Disclaimer:** These are personal observation notes to support discussion. They are not an official evaluation or part of the IEP record. All decisions belong to the full IEP team.

## Run Locally
```powershell
python iep-meeting-prep/serve.py 8124
```
Then open **`http://127.0.0.1:8124/`** in Chrome or Edge.

## Open & Install on a Phone (PWA)
Phones require **HTTPS** to install a PWA and activate offline Service Worker caching:
1. Upload the `iep-meeting-prep/` folder to any static HTTPS host (such as GitHub Pages, Cloudflare Pages, or Netlify Drop).
2. **Android (Chrome)**: Open the HTTPS URL → tap **`⋮` → Install app / Add to home screen**.
3. **iPhone (Safari)**: Open the HTTPS URL in Safari → tap **Share (`□↑`) → Add to Home Screen**.
4. Once installed, it works 100% offline with all notes staying strictly on that device.
