#!/usr/bin/env node
/**
 * Playcomun Studio — Exportador de Carruseles Instagram (4:5, 1080 x 1350 px)
 *
 * Uso:
 *   node carruseles/shared/export.js <ruta-al-carrusel> [--scale=2] [--selector=.slide] [--no-montage]
 *
 * Genera:
 *   - 01.png, 02.png, ... en <ruta-al-carrusel>/export/ (viewport 1080x1350, retina 2x por defecto)
 *   - montage.png (grilla 4 columnas con todos los slides) en <ruta-al-carrusel>/export/
 */

const fs = require("fs");
const http = require("http");
const path = require("path");

const STUDIO_ROOT = path.resolve(__dirname, "..", "..");
const CARRUSELES_ROOT = path.resolve(__dirname, "..");

const SLIDE_WIDTH = 1080;
const SLIDE_HEIGHT = 1350;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
};

function parseArgs(argv) {
  const args = argv.slice(2);
  let target = null;
  let scale = 2;
  let selector = ".slide";
  let montage = true;

  for (const arg of args) {
    if (arg.startsWith("--scale=")) {
      const parsed = Number(arg.slice("--scale=".length));
      if (!Number.isFinite(parsed) || parsed <= 0) {
        throw new Error(`Valor inválido para --scale: ${arg}`);
      }
      scale = parsed;
    } else if (arg.startsWith("--selector=")) {
      selector = arg.slice("--selector=".length).trim() || ".slide";
    } else if (arg === "--no-montage") {
      montage = false;
    } else if (!arg.startsWith("--") && !target) {
      target = arg;
    }
  }

  return { target, scale, selector, montage };
}

function resolveCarouselDir(target) {
  if (!target) {
    throw new Error(
      "Debés indicar la carpeta del carrusel. Ej: node carruseles/shared/export.js carruseles/03-jerarquia-web"
    );
  }

  const candidates = [
    path.resolve(process.cwd(), target),
    path.resolve(STUDIO_ROOT, target),
    path.resolve(CARRUSELES_ROOT, target),
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isDirectory()) {
      return candidate;
    }
  }

  throw new Error(`No se encontró la carpeta del carrusel: ${target}`);
}

function startStaticServer(rootDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const reqPath = decodeURIComponent((req.url || "/").split("?")[0]);
      const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, "");
      let filePath = path.join(rootDir, safePath);

      if (!filePath.startsWith(rootDir)) {
        res.writeHead(403);
        res.end("Forbidden");
        return;
      }

      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, "index.html");
      }

      if (!fs.existsSync(filePath)) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, {
        "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      });
      fs.createReadStream(filePath).pipe(res);
    });

    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      resolve({
        server,
        baseUrl: `http://127.0.0.1:${address.port}`,
      });
    });
  });
}

function loadBrowserEngine() {
  try {
    return { kind: "playwright", lib: require("playwright") };
  } catch (_) {}

  try {
    return { kind: "puppeteer", lib: require("puppeteer") };
  } catch (_) {}

  throw new Error(
    [
      "No se encontró 'playwright' ni 'puppeteer' en Node.",
      "Instalá uno en playcomun-studio/ antes de exportar:",
      "  npm --prefix playcomun-studio install -D playwright && npx --prefix playcomun-studio playwright install chromium",
      "o bien:",
      "  npm --prefix playcomun-studio install -D puppeteer",
    ].join("\n")
  );
}

async function waitForAssets(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    const imgs = Array.from(document.images);
    await Promise.all(
      imgs.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((res) => {
              img.addEventListener("load", res, { once: true });
              img.addEventListener("error", res, { once: true });
            })
      )
    );
  });
}

function buildMontageHtml(slideBaseUrls, cols = 4) {
  const thumbW = 540;
  const thumbH = 675;
  const gap = 28;
  const pad = 36;
  const rows = Math.ceil(slideBaseUrls.length / cols);
  const totalW = pad * 2 + cols * thumbW + (cols - 1) * gap;
  const totalH = pad * 2 + rows * thumbH + (rows - 1) * gap;

  const imgs = slideBaseUrls
    .map(
      (src, idx) =>
        `<div class="cell"><img src="${src}" alt="Slide ${idx + 1}" /></div>`
    )
    .join("\n");

  return {
    width: totalW,
    height: totalH,
    html: `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: ${totalW}px;
    height: ${totalH}px;
    background: #EFEBF8;
    padding: ${pad}px;
    display: grid;
    grid-template-columns: repeat(${cols}, ${thumbW}px);
    grid-auto-rows: ${thumbH}px;
    gap: ${gap}px;
  }
  .cell {
    width: ${thumbW}px;
    height: ${thumbH}px;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 8px 24px rgba(17, 17, 17, 0.08);
    border: 1px solid #DDD6FE;
    background: #FFFFFF;
  }
  .cell img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
  }
</style>
</head>
<body>${imgs}</body>
</html>`,
  };
}

async function exportWithPlaywright(playwright, url, exportDir, baseUrl, scale, selector, montage) {
  const browser = await playwright.chromium.launch({ headless: true });
  try {
    const context = await browser.newContext({
      viewport: { width: SLIDE_WIDTH, height: SLIDE_HEIGHT },
      deviceScaleFactor: scale,
    });
    const page = await context.newPage();
    await page.goto(url, { waitUntil: "networkidle" });
    await waitForAssets(page);

    const slides = page.locator(selector);
    const count = await slides.count();
    if (count === 0) {
      throw new Error(`No se encontraron slides con el selector "${selector}".`);
    }

    const files = [];
    for (let i = 0; i < count; i++) {
      const slide = slides.nth(i);
      const fileName = `${String(i + 1).padStart(2, "0")}.png`;
      const outPath = path.join(exportDir, fileName);
      await slide.scrollIntoViewIfNeeded();
      await slide.screenshot({ path: outPath, type: "png" });
      files.push(outPath);
    }

    let montagePath = null;
    if (montage) {
      const slideUrls = files.map((f) => {
        const rel = path.relative(STUDIO_ROOT, f).split(path.sep).join("/");
        return `${baseUrl}/${rel}`;
      });
      const m = buildMontageHtml(slideUrls, Math.min(4, files.length));
      const mContext = await browser.newContext({
        viewport: { width: m.width, height: m.height },
        deviceScaleFactor: 1,
      });
      const mPage = await mContext.newPage();
      await mPage.setContent(m.html, { waitUntil: "networkidle" });
      await waitForAssets(mPage);
      montagePath = path.join(exportDir, "montage.png");
      await mPage.screenshot({ path: montagePath, type: "png", fullPage: true });
      await mContext.close();
    }

    return { files, montagePath };
  } finally {
    await browser.close();
  }
}

async function exportWithPuppeteer(puppeteer, url, exportDir, baseUrl, scale, selector, montage) {
  const browser = await puppeteer.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.setViewport({
      width: SLIDE_WIDTH,
      height: SLIDE_HEIGHT,
      deviceScaleFactor: scale,
    });
    await page.goto(url, { waitUntil: "networkidle0" });
    await waitForAssets(page);

    const slides = await page.$$(selector);
    if (slides.length === 0) {
      throw new Error(`No se encontraron slides con el selector "${selector}".`);
    }

    const files = [];
    for (let i = 0; i < slides.length; i++) {
      const slide = slides[i];
      const fileName = `${String(i + 1).padStart(2, "0")}.png`;
      const outPath = path.join(exportDir, fileName);
      await slide.evaluate((el) => el.scrollIntoView({ block: "start" }));
      await slide.screenshot({ path: outPath, type: "png" });
      files.push(outPath);
    }

    let montagePath = null;
    if (montage) {
      const slideUrls = files.map((f) => {
        const rel = path.relative(STUDIO_ROOT, f).split(path.sep).join("/");
        return `${baseUrl}/${rel}`;
      });
      const m = buildMontageHtml(slideUrls, Math.min(4, files.length));
      const mPage = await browser.newPage();
      await mPage.setViewport({ width: m.width, height: m.height, deviceScaleFactor: 1 });
      await mPage.setContent(m.html, { waitUntil: "networkidle0" });
      await waitForAssets(mPage);
      montagePath = path.join(exportDir, "montage.png");
      await mPage.screenshot({ path: montagePath, type: "png", fullPage: true });
      await mPage.close();
    }

    return { files, montagePath };
  } finally {
    await browser.close();
  }
}

async function main() {
  const { target, scale, selector, montage } = parseArgs(process.argv);
  const carouselDir = resolveCarouselDir(target);
  const indexPath = path.join(carouselDir, "index.html");

  if (!fs.existsSync(indexPath)) {
    throw new Error(`No se encontró index.html en ${carouselDir}`);
  }

  const engine = loadBrowserEngine();
  const exportDir = path.join(carouselDir, "export");
  fs.mkdirSync(exportDir, { recursive: true });

  const relativeIndex = path.relative(STUDIO_ROOT, indexPath).split(path.sep).join("/");
  const { server, baseUrl } = await startStaticServer(STUDIO_ROOT);
  const targetUrl = `${baseUrl}/${relativeIndex}`;

  try {
    console.log(`Renderizando (${engine.kind}, escala ${scale}x): ${targetUrl}`);
    const { files, montagePath } =
      engine.kind === "playwright"
        ? await exportWithPlaywright(engine.lib, targetUrl, exportDir, baseUrl, scale, selector, montage)
        : await exportWithPuppeteer(engine.lib, targetUrl, exportDir, baseUrl, scale, selector, montage);

    console.log(`Exportados ${files.length} slides en ${exportDir}:`);
    for (const file of files) {
      console.log(`  - ${path.basename(file)} (${SLIDE_WIDTH * scale}x${SLIDE_HEIGHT * scale} px)`);
    }
    if (montagePath) {
      console.log(`  - ${path.basename(montagePath)} (grilla completa)`);
    }
  } finally {
    server.close();
  }
}

main().catch((err) => {
  console.error(`[export.js] Error:\n${err.message}`);
  process.exit(1);
});
