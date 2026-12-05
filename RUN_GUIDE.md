# Run & Deployment Guide — Maharo Rajasthan Treasure Hunt

This guide explains how to run, test, deploy, and generate printable QR codes for the **Rajasthan Club • VIT Chennai** treasure hunt website.

---

## 1. Running the Website Locally

> Prerequisite: Make sure [Node.js](https://nodejs.org/) (v18 or newer) is installed.

1. **Install dependencies** (only needed once, or after cloning):
   ```powershell
   npm install
   ```

2. **Start the local development server**:
   ```powershell
   npm run dev
   ```
   You will see output like:
   ```text
   VITE v6.x.x  ready in ... ms
   ➜  Local:   http://localhost:5173/
   ```

3. **Open the clue pages in your browser**:
   There is **no homepage** by design—open any of the 10 clue URLs directly:
   - `http://localhost:5173/clue/1`
   - `http://localhost:5173/clue/2`
   - `http://localhost:5173/clue/3`
   - `http://localhost:5173/clue/4`
   - `http://localhost:5173/clue/5`
   - `http://localhost:5173/clue/6`
   - `http://localhost:5173/clue/7`
   - `http://localhost:5173/clue/8`
   - `http://localhost:5173/clue/9`
   - `http://localhost:5173/clue/10`

   *(Visiting `http://localhost:5173/` shows a "CLUE NOT FOUND" card with no links or navigation.)*

4. **Stop the development server**:
   Click inside the terminal window and press **`Ctrl + C`** (if prompted `Terminate batch job (Y/N)?`, press `Y` and `Enter`).

---

## 2. Editing the 10 Clues

All 10 clues live in a single file: `src/data/clues.js`.
Open `src/data/clues.js` and replace the placeholder strings (`"Clue 1 will be added here."`, etc.) with your actual clue texts, then save the file.

---

## 3. Generating QR Codes

The QR generator script (`scripts/generate-qr.mjs`) creates **10 separate high-resolution PNG files** (`clue-01.png` through `clue-10.png`) plus a `manifest.json` inside the `qr-codes/` folder.

- **Default command** (uses `BASE_URL` from `qr.config.js`):
  ```powershell
  npm run generate-qr
  ```
- **Override `BASE_URL` via command line** (recommended for quick tests or deployment):
  ```powershell
  node scripts/generate-qr.mjs --base-url=https://your-site.pages.dev
  ```
- **Or using a PowerShell environment variable**:
  ```powershell
  $env:BASE_URL="https://your-site.pages.dev"; npm run generate-qr
  ```

All generated images are saved in:
- `qr-codes/clue-01.png` → `<BASE_URL>/clue/1`
- `qr-codes/clue-02.png` → `<BASE_URL>/clue/2`
- ...
- `qr-codes/clue-10.png` → `<BASE_URL>/clue/10`

> **Important:** Do **not** print final event QR codes while `BASE_URL` is set to `http://localhost:5173`. Always regenerate them using your live public website URL after deployment.

---

## 4. Testing All 10 Clues (Desktop & Phone on Local Wi-Fi)

### Desktop Check
1. Start the server with `npm run dev`.
2. Visit `/clue/1` through `/clue/10` in your browser and confirm each page shows the matching `CLUE 01`–`CLUE 10` heading and clue text.
3. To test the **production build** locally before deploying:
   ```powershell
   npm run build
   npm run preview
   ```
   Then open `http://localhost:4173/clue/1` through `http://localhost:4173/clue/10`.

### Phone QR Scan Test (`localhost` vs. LAN URL)
- **`localhost` URL (`http://localhost:5173`)**: Only works on the computer running the server. If you scan a `localhost` QR code with your phone, the phone tries to connect to itself and fails.
- **LAN URL (`http://192.168.x.x:5173`)**: Uses your computer's local Wi-Fi IP address so any phone on the **same Wi-Fi network** can open the pages.

**Steps to test QR scanning on your phone:**
1. Find your PC's Wi-Fi IPv4 address:
   ```powershell
   ipconfig
   ```
   Look for **IPv4 Address** under your Wi-Fi adapter (for example, `192.168.1.42`).
2. Start the dev server exposed to your local network:
   ```powershell
   npm run dev -- --host
   ```
3. Generate temporary LAN QR codes (replace the IP with yours):
   ```powershell
   node scripts/generate-qr.mjs --base-url=http://192.168.1.42:5173
   ```
4. Open any image in `qr-codes/` on your screen and scan it with your phone's camera (connected to the same Wi-Fi).

---

## 5. Free Public Deployment

Direct URLs (`/clue/1` through `/clue/10`) are already configured to work after deployment in two ways:
1. `npm run build` automatically runs `scripts/prepare-static-routes.mjs`, generating physical `dist/clue/1/index.html` through `dist/clue/10/index.html` files.
2. `netlify.toml` and `public/_redirects` include `/clue/* /index.html 200` rewrite rules.

### Option A: Cloudflare Pages (Free)
1. Run `npm run build` locally to confirm there are no errors (this creates the `dist/` folder).
2. Push your project to a GitHub repository, **or** upload the `dist/` folder directly:
   - Log in to [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages**.
   - **If connecting Git**: Select your repository, set **Build command** to `npm run build`, and **Build output directory** to `dist`.
   - **If uploading directly**: Choose **Upload assets**, drag and drop the `dist` folder, and deploy.
3. Cloudflare will give you a live HTTPS URL (e.g., `https://maharo-rajasthan-hunt.pages.dev`).
4. Test `https://your-site.pages.dev/clue/1` and `https://your-site.pages.dev/clue/10` directly in your phone browser.

### Option B: Netlify (Free)
1. Run `npm run build` locally (this creates the `dist/` folder).
2. Log in to [Netlify](https://app.netlify.com/):
   - **Quickest (Drag & Drop)**: Go to **Sites** → drag and drop your `dist` folder onto the upload area.
   - **Via Git**: Click **Add new site** → **Import an existing project**. Netlify automatically reads `netlify.toml` (`command = "npm run build"`, `publish = "dist"`).
3. Netlify will give you a live HTTPS URL (e.g., `https://your-site.netlify.app`).
4. Test `https://your-site.netlify.app/clue/1` and `https://your-site.netlify.app/clue/10` directly in your phone browser.

---

## 6. Generating Final Printable QR Codes After Deployment

Once your site is live and you have verified `/clue/1`–`/clue/10` on the public URL:

1. Open `qr.config.js` and update `BASE_URL` to your final public URL (no trailing slash):
   ```js
   export const BASE_URL = 'https://your-live-site.pages.dev';
   ```
2. Regenerate the 10 QR codes:
   ```powershell
   npm run generate-qr
   ```
   *(Or pass it directly without editing: `node scripts/generate-qr.mjs --base-url=https://your-live-site.pages.dev`)*
3. Check `qr-codes/manifest.json` to confirm all 10 URLs point to your live HTTPS domain.
4. Scan `qr-codes/clue-01.png` through `qr-codes/clue-10.png` with your phone on mobile data/Wi-Fi before printing.
