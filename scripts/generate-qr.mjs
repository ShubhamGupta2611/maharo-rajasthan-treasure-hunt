import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';
import { BASE_URL as CONFIG_BASE_URL } from '../qr.config.js';
import { CLUE_TOKENS, TOTAL_CLUES } from '../src/data/clues.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

function resolveOutputDir() {
  const outArg = process.argv.find((arg) => arg.startsWith('--out-dir='));
  const dirName = outArg ? outArg.slice('--out-dir='.length).trim() : 'qr-codes';
  return path.join(projectRoot, dirName);
}

const outputDir = resolveOutputDir();

function resolveBaseUrl() {
  const cliArg = process.argv.find((arg) => arg.startsWith('--base-url='));
  const rawUrl = cliArg
    ? cliArg.slice('--base-url='.length)
    : process.env.BASE_URL || CONFIG_BASE_URL;

  const trimmed = rawUrl.trim().replace(/\/+$/, '');
  try {
    new URL(trimmed);
  } catch {
    throw new Error(
      `Invalid BASE_URL "${rawUrl}". Provide a full URL such as https://maharo-rajasthan-treasure-hunt.vercel.app`
    );
  }
  return trimmed;
}

async function generateAllQrCodes() {
  const baseUrl = resolveBaseUrl();
  await fs.mkdir(outputDir, { recursive: true });

  const manifest = [];

  for (let clueNumber = 1; clueNumber <= TOTAL_CLUES; clueNumber += 1) {
    const token = CLUE_TOKENS[clueNumber];
    if (!token) {
      throw new Error(`Missing token for clue ${clueNumber}`);
    }
    const padded = String(clueNumber).padStart(2, '0');
    const targetUrl = `${baseUrl}/clue/${token}`;
    const pngFilename = `clue-${padded}.png`;
    const pngPath = path.join(outputDir, pngFilename);

    await QRCode.toFile(pngPath, targetUrl, {
      type: 'png',
      width: 1024,
      margin: 3,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#4A0918',
        light: '#FFFDF8',
      },
    });

    manifest.push({
      clue: clueNumber,
      label: `CLUE ${padded}`,
      token,
      url: targetUrl,
      file: pngFilename,
    });
  }

  await fs.writeFile(
    path.join(outputDir, 'manifest.json'),
    JSON.stringify({ baseUrl, generatedAt: new Date().toISOString(), qrCodes: manifest }, null, 2),
    'utf8'
  );

  console.log(`Generated ${TOTAL_CLUES} QR codes in ${outputDir} using BASE_URL=${baseUrl}`);
}

generateAllQrCodes().catch((error) => {
  console.error('QR generation failed:', error.message);
  process.exitCode = 1;
});
