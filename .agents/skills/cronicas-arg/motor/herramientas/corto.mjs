#!/usr/bin/env node
// Herramienta del motor: copia el motor dentro de un proyecto de HyperFrames y lanza las órdenes con la versión fijada.
//
//   node herramientas/corto.mjs nuevo <carpeta>            crea un proyecto nuevo (index.html, historia.js, palabras.json)
//   node herramientas/corto.mjs sincronizar <carpeta>      copia src/ kit/ vendor/ fuentes/ a <carpeta>/motor/
//   node herramientas/corto.mjs foto <carpeta> [opciones]  sincroniza y hace `hyperframes snapshot` (p. ej. --at 1,4.5 --no-end)
//                                                          --franja: pinta encima la zona segura (rojo) y la franja (amarillo)
//   node herramientas/corto.mjs check <carpeta> [opciones] sincroniza y hace `hyperframes check`
//   node herramientas/corto.mjs lint <carpeta>
//   node herramientas/corto.mjs render <carpeta> [opciones] sincroniza y hace `hyperframes render`
//   node herramientas/corto.mjs marcas <carpeta> [texto]   las palabras de palabras.json con su índice y su segundo ('p12')
//   node herramientas/corto.mjs marcas <carpeta> --plato platos/x.js   las marcas del plató y dónde van sus piezas con id
//
// Por qué se copia: el servidor de HyperFrames solo sirve la carpeta del proyecto (un `../src/x.js` da 404), así que
// cada proyecto lleva su copia del motor en `<proyecto>/motor/`. La copia NO se edita: se regenera con `sincronizar`.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, renameSync, rmSync, statSync, writeFileSync, readFileSync } from 'node:fs';
import { basename, dirname, extname, join, resolve, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const HYPERFRAMES = '0.8.61'; // versión fijada (ver VERSIONES.md)
const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PARTES = ['src', 'kit', 'vendor', 'fuentes'];

function sincronizar(dir) {
  const destino = join(dir, 'motor');
  if (resolve(destino) === RAIZ) throw new Error('el proyecto no puede ser la propia carpeta del motor');
  mkdirSync(destino, { recursive: true });
  for (const p of PARTES) {
    const d = join(destino, p);
    rmSync(d, { recursive: true, force: true });
    cpSync(join(RAIZ, p), d, { recursive: true });
  }
  writeFileSync(join(destino, 'LEEME.txt'),
    'COPIA del motor de la fábrica de shorts. No se edita aquí: se regenera con\n' +
    '  node <motor>/herramientas/corto.mjs sincronizar <este proyecto>\n');
}

// Las guías de las fotos (src/guias.js, apagadas en el motor). Solo `foto --franja` las enciende en la copia del
// proyecto, y se apagan al acabar: un render nunca las lleva (y cada orden vuelve a copiar src/).
function guias(dir, franja) {
  const ruta = join(dir, 'motor', 'src', 'guias.js');
  writeFileSync(ruta, readFileSync(join(RAIZ, 'src', 'guias.js'), 'utf8').replace(/franja: (true|false)/, `franja: ${franja}`));
}

const llano = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// Las palabras de la voz con su índice y su segundo, para atar la historia a ellas ('p12', 'p12f', 'p12+0.2'). Con texto,
// solo las que lo contienen (sin mirar tildes ni mayúsculas). Con --plato, las marcas del plató y sus piezas con id.
async function marcas(dir, resto) {
  const k = resto.indexOf('--plato');
  if (k >= 0) return marcasPlato(dir, resto[k + 1]);
  const ruta = join(dir, 'palabras.json');
  if (!existsSync(ruta)) throw new Error(`no está ${ruta}: las palabras salen de la voz con subtitulos.py (paso 4)`);
  const lista = JSON.parse(readFileSync(ruta, 'utf8')).map((p, i) => ({
    i: p.i ?? i, texto: String(p.texto ?? p.palabra ?? p.word ?? p.text ?? ''), ini: +(p.ini ?? p.inicio ?? p.start ?? 0), fin: +(p.fin ?? p.end ?? 0),
  }));
  const busca = resto.filter((a) => !a.startsWith('--')).map(llano).filter(Boolean);
  const linea = (w) => `${('p' + w.i).padEnd(6)} ${w.ini.toFixed(2).padStart(6)} – ${w.fin.toFixed(2).padStart(6)}   ${w.texto}`;
  for (const w of lista) {
    if (busca.length) { if (busca.some((b) => llano(w.texto).includes(b))) console.log(linea(w)); continue; }
    console.log(linea(w));
    if (/[.?!…]["»”)]?$/.test(w.texto)) console.log('');   // una línea en blanco al acabar cada frase
  }
  console.log(`\n${lista.length} palabras. En la historia: de: 'p12' (inicio), t: 'p12f' (su final), 'p12+0.2' (con desfase).`);
}

async function marcasPlato(dir, ruta) {
  if (!ruta) throw new Error('falta el plató: marcas <carpeta> --plato platos/<nombre>.js');
  let def;
  try { def = (await import(pathToFileURL(resolve(dir, ruta)).href)).default; }
  catch (e) { throw new Error(`no puedo leer ${ruta} fuera del navegador (${e.message}): mira sus marcas en el fichero o con el banco`); }
  const v = (p) => `[${p.map((x) => +(+x).toFixed(2)).join(', ')}]`;
  console.log(`Marcas de ${ruta} (metros; x a la derecha, y arriba, z hacia la cámara):`);
  for (const [n, p] of Object.entries(def.marcas || {})) console.log(`  ${n.padEnd(16)} ${v(p)}`);
  const conId = (def.piezas || []).filter((p) => Array.isArray(p) && p[1] && p[1].id);
  if (conId.length) {
    console.log('Piezas con id (su `en`; las perchas y las partes se calculan al montar: se ven con el banco):');
    for (const [nombre, o] of conId) console.log(`  ${String(o.id).padEnd(16)} ${String(nombre).padEnd(14)} ${Array.isArray(o.en) ? v(o.en) : o.en ?? '[0, 0, 0]'}`);
  }
}

// El guardián de renders del kit (animaciones/kit/seguro.py): un render cada vez en todo el ordenador, prioridad baja,
// trabajadores y tarjeta gráfica según el modo (prudente, seguro tras un cuelgue, rápido), límite de tiempo y ninguna
// foto mandada a una IA. Sin el Python del kit se lanza directo, avisando.
const KIT = resolve(RAIZ, '..', '..', 'animaciones', 'kit');
const PY = [join(KIT, '.venv', 'Scripts', 'python.exe'), join(KIT, '.venv', 'bin', 'python')].find(p => existsSync(p));

// La salida de un render va primero a <nombre>.parcial.mp4 y se renombra al acabar: un cuelgue nunca deja un mp4 a
// medias con el nombre bueno.
function salidaParcial(resto) {
  const i = resto.findIndex(a => a === '-o' || a === '--output');
  const j = resto.findIndex(a => a.startsWith('--output='));
  const final = i >= 0 ? resto[i + 1] : j >= 0 ? resto[j].slice(9) : null;
  if (!final) return { resto, final: null, parcial: null };
  const parcial = join(dirname(final), basename(final, extname(final)) + '.parcial' + extname(final));
  const nuevo = [...resto];
  if (i >= 0) nuevo[i + 1] = parcial; else nuevo[j] = `--output=${parcial}`;
  return { resto: nuevo, final, parcial };
}

function hf(orden, dir, resto) {
  const pesada = ['render', 'snapshot'].includes(orden);
  const { resto: args0, final, parcial } = orden === 'render' ? salidaParcial(resto) : { resto };
  const args = [`hyperframes@${HYPERFRAMES}`, orden, ...args0];
  // las pesadas, sin entrada: lanzadas desde un bucle que lee una lista, su ffmpeg se comería la línea siguiente
  const stdio = pesada ? ['ignore', 'inherit', 'inherit'] : 'inherit';
  let r;
  if (pesada && PY && existsSync(join(KIT, 'seguro.py'))) {
    const limite = orden === 'render' ? '14400' : '900';
    r = spawnSync(PY, [join(KIT, 'seguro.py'), 'correr', '--hf', '--nombre', `cartoon ${orden} ${basename(dir)}`,
      '--limite', limite, '--', 'npx', '--yes', ...args], { cwd: dir, stdio });
  } else {
    if (pesada) console.log('[corto] no encuentro el kit de Python (setup): lanzo sin el guardián de renders');
    r = spawnSync('npx', ['--yes', ...args], { cwd: dir, stdio, shell: true });
  }
  process.exitCode = r.status ?? 1;
  if (parcial) {
    const p = resolve(dir, parcial), f = resolve(dir, final);
    if (r.status === 0 && existsSync(p)) renameSync(p, f);
    else if (existsSync(p)) rmSync(p, { force: true });
  }
}

function nuevo(dir) {
  if (existsSync(dir) && readdirSync(dir).length) throw new Error(`${dir} ya existe y no está vacía`);
  mkdirSync(dir, { recursive: true });
  const plantilla = join(RAIZ, 'plantilla');
  for (const f of readdirSync(plantilla)) cpSync(join(plantilla, f), join(dir, f), { recursive: true });
  sincronizar(dir);
  console.log(`Proyecto creado en ${dir}. Edita historia.js y palabras.json; luego:\n  node ${relative(process.cwd(), join(RAIZ, 'herramientas', 'corto.mjs'))} foto ${dir} --at 1,5 --no-end`);
}

const [orden, carpeta, ...resto] = process.argv.slice(2);
if (!orden || !carpeta) {
  console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 15).join('\n'));
  process.exit(1);
}
const dir = resolve(carpeta);
if (orden === 'nuevo') nuevo(dir);
else if (orden === 'marcas') await marcas(dir, resto);
else {
  if (!existsSync(dir) || !statSync(dir).isDirectory()) throw new Error(`no existe la carpeta ${dir}`);
  sincronizar(dir);
  if (orden === 'sincronizar') console.log(`motor copiado en ${join(dir, 'motor')}`);
  else if (orden === 'foto' && resto.includes('--franja')) {
    guias(dir, true);
    try { hf('snapshot', dir, resto.filter((a) => a !== '--franja')); } finally { guias(dir, false); }
  } else if (orden === 'foto') hf('snapshot', dir, resto);
  else if (['check', 'lint', 'render', 'preview'].includes(orden)) hf(orden, dir, resto);
  else throw new Error(`orden desconocida: ${orden}`);
}
