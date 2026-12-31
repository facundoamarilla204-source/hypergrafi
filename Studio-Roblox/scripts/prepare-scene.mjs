#!/usr/bin/env node
/**
 * Compila una escena de la skill /roblox (template.html + spec.json)
 * a public/scenes/<slug>/index.html lista para previsualizar en Remotion Studio.
 *
 * Uso:
 *   node scripts/prepare-scene.mjs --slug demo01-el-piso-es-lava --spec scenes/demo01-el-piso-es-lava/spec.json
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, "..");
const DEFAULT_TEMPLATE = path.resolve(
  PROJECT_ROOT,
  "..",
  ".agents",
  "skills",
  "roblox",
  "template.html"
);

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith("--")) {
      args[argv[i].slice(2)] = argv[i + 1];
      i++;
    }
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
if (!args.slug || !args.spec) {
  console.error("Uso: node scripts/prepare-scene.mjs --slug <slug> --spec <ruta/spec.json>");
  process.exit(1);
}

const specPath = path.resolve(PROJECT_ROOT, args.spec);
const spec = JSON.parse(fs.readFileSync(specPath, "utf8"));
const mergedSpec = {
  lines: ["el piso", "es", "LAVA!"],
  oof: "oof",
  board: ["NO", "CORRER!"],
  hoodie: "#2f6bff",
  beanie: "#ffc928",
  ...spec,
};

const templatePath = mergedSpec.template
  ? path.resolve(path.dirname(specPath), mergedSpec.template)
  : DEFAULT_TEMPLATE;

let html = fs.readFileSync(templatePath, "utf8");
const duration = Number(mergedSpec.duracion ?? (4.4 + Number(mergedSpec.hold ?? 0)));

html = html
  .replace(/__SPEC__/g, JSON.stringify(mergedSpec))
  .replace(/__DURATION__/g, String(duration))
  .replace(/\.\/vendor\//g, "../../vendor/")
  .replace(/url\(fonts\//g, "url(../../fonts/");

const outDir = path.join(PROJECT_ROOT, "public", "scenes", args.slug);
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, "index.html");
fs.writeFileSync(outFile, html, "utf8");

console.log(`Escena lista para Remotion Studio: ${path.relative(PROJECT_ROOT, outFile)} (${duration}s)`);
