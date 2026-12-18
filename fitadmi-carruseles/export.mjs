import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const CAROUSELS_DIR = path.join(ROOT_DIR, 'carruseles');

const args = process.argv.slice(2);
const scaleArg = args.find((arg) => arg.startsWith('--scale='));
const scale = scaleArg ? Number(scaleArg.split('=')[1]) : 2;
const exportAllFlag = args.includes('--all');
const targetArg = args.find((arg) => !arg.startsWith('--'));

async function getCarouselTargets() {
  const entries = await fs.readdir(CAROUSELS_DIR, { withFileTypes: true });
  const available = entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b));

  if (targetArg && !exportAllFlag) {
    if (!available.includes(targetArg)) {
      throw new Error(
        `No existe el carrusel "${targetArg}". Disponibles: ${available.join(', ') || 'ninguno'}`
      );
    }
    return [targetArg];
  }

  return available;
}

async function exportCarousel(page, name) {
  const carouselDir = path.join(CAROUSELS_DIR, name);
  const slidesDir = path.join(carouselDir, 'slides');
  const exportDir = path.join(carouselDir, 'export');

  await fs.mkdir(exportDir, { recursive: true });

  const entries = await fs.readdir(slidesDir);
  const htmlFiles = entries
    .filter((file) => file.endsWith('.html'))
    .sort((a, b) => a.localeCompare(b));

  if (htmlFiles.length === 0) {
    console.log(`⚠ ${name}: sin archivos .html en slides/`);
    return;
  }

  console.log(`\n📁 ${name} (${htmlFiles.length} placas, 1080x1350 @ ${scale}x)`);

  for (const file of htmlFiles) {
    const filePath = path.join(slidesDir, file);
    const outputName = file.replace(/\.html$/i, '.png');
    const outputPath = path.join(exportDir, outputName);

    await page.goto(pathToFileURL(filePath).href, { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    await page.waitForTimeout(150);

    await page.screenshot({
      path: outputPath,
      type: 'png',
      fullPage: false,
    });

    console.log(`  ✓ ${outputName}`);
  }

  console.log(`  → Guardado en: ${exportDir}`);
}

async function main() {
  const targets = await getCarouselTargets();
  if (targets.length === 0) {
    throw new Error(`No se encontraron carruseles en ${CAROUSELS_DIR}`);
  }

  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext({
      viewport: { width: 1080, height: 1350 },
      deviceScaleFactor: scale,
    });
    const page = await context.newPage();

    for (const name of targets) {
      await exportCarousel(page, name);
    }
  } finally {
    await browser.close();
  }

  console.log('\nExportación completa.');
}

main().catch((err) => {
  console.error('Error exportando carruseles:', err.message || err);
  process.exit(1);
});
