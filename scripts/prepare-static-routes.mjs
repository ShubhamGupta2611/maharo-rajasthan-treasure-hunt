import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TOTAL_CLUES } from '../src/data/clues.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');

async function prepareStaticRoutes() {
  const indexHtmlPath = path.join(distDir, 'index.html');
  const indexHtml = await fs.readFile(indexHtmlPath, 'utf8');

  // Create physical /clue/1/index.html ... /clue/10/index.html files so every
  // static host (Cloudflare Pages, Netlify, Vite preview, etc.) serves HTTP 200
  // on direct URL access without relying solely on rewrite rules.
  for (let clueNumber = 1; clueNumber <= TOTAL_CLUES; clueNumber += 1) {
    const padded = String(clueNumber).padStart(2, '0');
    const routeDir = path.join(distDir, 'clue', String(clueNumber));
    await fs.mkdir(routeDir, { recursive: true });

    const localizedHtml = indexHtml.replace(
      /<title>.*?<\/title>/,
      `<title>Clue ${padded} — Maharo Rajasthan | VIT Chennai</title>`
    );

    await fs.writeFile(path.join(routeDir, 'index.html'), localizedHtml, 'utf8');
  }

  console.log(`Prepared static route files for /clue/1 through /clue/${TOTAL_CLUES}.`);
}

prepareStaticRoutes().catch((error) => {
  console.error('Failed to prepare static routes:', error);
  process.exitCode = 1;
});
