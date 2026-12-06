import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CLUE_TOKENS, TOTAL_CLUES } from '../src/data/clues.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');

async function prepareStaticRoutes() {
  const indexHtmlPath = path.join(distDir, 'index.html');
  const indexHtml = await fs.readFile(indexHtmlPath, 'utf8');

  // Remove any stale /clue directory from previous builds so old numeric routes cannot exist
  await fs.rm(path.join(distDir, 'clue'), { recursive: true, force: true });

  // Create physical /clue/<TOKEN>/index.html files for the 10 mapped tokens
  for (let clueNumber = 1; clueNumber <= TOTAL_CLUES; clueNumber += 1) {
    const token = CLUE_TOKENS[clueNumber];
    if (!token) {
      throw new Error(`Missing token for clue ${clueNumber}`);
    }
    const padded = String(clueNumber).padStart(2, '0');
    const routeDir = path.join(distDir, 'clue', token);
    await fs.mkdir(routeDir, { recursive: true });

    const localizedHtml = indexHtml.replace(
      /<title>.*?<\/title>/,
      `<title>Clue ${padded} — Maharo Rajasthan | VIT Chennai</title>`
    );

    await fs.writeFile(path.join(routeDir, 'index.html'), localizedHtml, 'utf8');
  }

  // Create 404.html so unknown tokens and old numeric routes return HTTP 404 on static hosts
  const notFoundHtml = indexHtml.replace(
    /<title>.*?<\/title>/,
    '<title>404 — Clue Not Found | Rajasthan Club • VIT Chennai</title>'
  );
  await fs.writeFile(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

  console.log(`Prepared static route files for all ${TOTAL_CLUES} token clue URLs and 404.html.`);
}

prepareStaticRoutes().catch((error) => {
  console.error('Failed to prepare static routes:', error);
  process.exitCode = 1;
});
