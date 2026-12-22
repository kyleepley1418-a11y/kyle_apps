# Google Sheet Sync Setup (`apps-script/Code.gs`)

Keep Kyle's and Shelbye's phones in sync for free using your own private Google Sheet.

> **Important:** Please **test on a blank test Google Sheet first** before connecting your main household pantry sheet.

## Setup Steps (Takes ~3 minutes)

1. Go to [sheets.google.com](https://sheets.google.com) and create a new **test Google Sheet** (for example: `Mrs. Shelbye Pantry Sync TEST`).
2. In the menu bar, click **Extensions → Apps Script**.
3. Replace the starter code in `Code.gs` with the full contents of [`Code.gs`](./Code.gs).
4. *(Optional)* Set a shared `HOUSEHOLD_PASSCODE` near the top of `Code.gs` (for example `'kitchen2026'`). Leave it as `''` if you don't want a passcode.
5. Click **Save** (floppy disk icon).
6. Click **Deploy → New deployment**.
7. Click the gear icon next to *Select type* and choose **Web app**.
   - **Description:** `Mrs. Shelbye Pantry Sync`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone` *(required so the phone PWA can call it directly; use `HOUSEHOLD_PASSCODE` to protect it)*
8. Click **Deploy** and approve the Google permissions prompt for your own account.
9. Copy the **Web app URL** (it ends in `/exec`).
10. Open **Mrs. Shelbye's Pantry → Settings → Google Sheet Sync**:
    - Paste the Web App URL.
    - Enter the same Household Passcode (if you set one).
    - Tap **Save Sync Settings**, then **Test Connection**, then **Sync Now**.

## Tabs Managed Automatically

- **`Inventory`** — all pantry items, permanent IDs (`MSP-XXXX`), quantities, min thresholds, and timestamps.
- **`QR_Labels`** — saved permanent item & meal card metadata (photos stay local on your phone so the Sheet stays fast and tiny).
- **`Log`** — append-only history of stock-in, stock-out, edits, and deletions.
