#!/usr/bin/env node
/**
 * Prepara una escena 3D creada con el motor de /anim-cartoon (scenes/<slug>/)
 * dentro de public/scenes/<slug>/ lista para previsualizar en Remotion Studio
 * mediante <Scene3DFrame slug="<slug>" />.
 *
 * - Copia historia.js, platos/, piezas/ y cualquier recurso de scenes/<slug>/
 * - Reescribe imports de "./motor/" hacia "../../motor/" (motor compartido en public/motor/)
 * - Genera index.html si no existe (con data-duration, data-width, data-height, data-fps)
 *
 * Uso:
 *   node scripts/prepare-scene.mjs --slug mi-escena --duration 20
 *   node scripts/prepare-scene.mjs --slug mi-escena --duration 20 --width 1920 --height 1080 --fps 30
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, "..");

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith("--")) {
      const key = argv[i].slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) {
        args[key] = true;
      } else {
        args[key] = next;
        i++;
      }
    }
  }
  return args;
}

function rewriteMotorImports(code, depthFromSceneRoot) {
  const prefix = "../".repeat(depthFromSceneRoot + 2) + "motor/";
  return code
    .replace(/(from\s+["'])(?:\.\/|\.\.\/)*motor\//g, `$1${prefix}`)
    .replace(/(import\s+["'])(?:\.\/|\.\.\/)*motor\//g, `$1${prefix}`);
}

function copySceneTree(srcDir, dstDir, depth = 0) {
  fs.mkdirSync(dstDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (entry.name === "motor" || entry.name === "node_modules") continue;
    const srcPath = path.join(srcDir, entry.name);
    const dstPath = path.join(dstDir, entry.name);
    if (entry.isDirectory()) {
      copySceneTree(srcPath, dstPath, depth + 1);
    } else if (entry.name.endsWith(".js") || entry.name.endsWith(".mjs")) {
      const raw = fs.readFileSync(srcPath, "utf8");
      fs.writeFileSync(dstPath, rewriteMotorImports(raw, depth), "utf8");
    } else if (entry.name === "index.html") {
      let html = fs.readFileSync(srcPath, "utf8");
      html = html.replace(/\.\/motor\//g, "../../motor/");
      fs.writeFileSync(dstPath, html, "utf8");
    } else {
      fs.copyFileSync(srcPath, dstPath);
    }
  }
}

const args = parseArgs(process.argv.slice(2));
if (!args.slug) {
  console.error(
    "Uso: node scripts/prepare-scene.mjs --slug <slug> [--duration <seg>] [--width 1080] [--height 1920] [--fps 30]"
  );
  process.exit(1);
}

const slug = String(args.slug);
const width = Number(args.width ?? 1080);
const height = Number(args.height ?? 1920);
const fps = Number(args.fps ?? 30);
const duration = Number(args.duration ?? 10);

const srcDir = path.join(PROJECT_ROOT, "scenes", slug);
if (!fs.existsSync(srcDir)) {
  console.error(`No existe la carpeta de escena: ${srcDir}`);
  process.exit(1);
}

const outDir = path.join(PROJECT_ROOT, "public", "scenes", slug);
fs.rmSync(outDir, { recursive: true, force: true });
copySceneTree(srcDir, outDir, 0);

const indexPath = path.join(outDir, "index.html");
if (!fs.existsSync(indexPath)) {
  const html = `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=${width}, height=${height}" />
    <title>${slug}</title>
    <link rel="stylesheet" href="../../motor/fuentes/fuentes.css" />
    <style>
      html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: #000; }
      #root { position: relative; width: 100%; height: 100%; overflow: hidden; background: #000; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-width="${width}" data-height="${height}" data-duration="${duration}" data-fps="${fps}" data-no-timeline></div>
    <script type="module" src="./historia.js"></script>
  </body>
</html>
`;
  fs.writeFileSync(indexPath, html, "utf8");
}

console.log(
  `Escena 3D lista para Remotion Studio: public/scenes/${slug}/index.html (${width}x${height} @ ${fps}fps, ${duration}s)`
);
