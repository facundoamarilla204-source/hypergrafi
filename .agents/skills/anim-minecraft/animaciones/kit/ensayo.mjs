// El ensayo sin pintar de las páginas ya preparadas (.work/<clip>/index.html). Lo lanza anim.py (probar y encuadre).
//   node ensayo.mjs probar|encuadre <config.json> [--n 8] [--motor node|navegador]
// config.json: [{dir, nombre, franja: [y0, y1] | null, empuje, zona: [x0, y0, x1, y1]}]
//
// Dos motores, elegidos solos:
//  - three.js: Node con un DOM y un WebGL de mentira (nada de navegador ni tarjeta gráfica). Recorre cada fotograma con el
//    evento hf-seek y busca errores de JavaScript, NaN en matrices, instancias y cámaras, uniforms sin valor y parches de
//    shader (onBeforeCompile) que no encuentran lo que reemplazan.
//  - HTML/SVG con GSAP: Playwright sin tarjeta gráfica (--disable-gpu, sin software) y sin capturas. Busca errores, una
//    línea de tiempo más larga que el clip, NaN y radios negativos en el SVG, y cajas de texto fuera de la zona segura,
//    dentro de la franja de los subtítulos o pisándose entre sí. Un texto que tiene que estar ahí (un fondo de letras) se
//    marca con data-ensayo="no".
// En los dos, si la plantilla expone window.__cajas(t) (una lista de {nombre, x0, y0, x1, y1} en píxeles de 1080x1920 de lo
// que importa), se mira dónde cae cada caja, con el empuje del plano en montaje.json. En HTML valen también los elementos con
// data-caja="nombre". «encuadre» enseña esas cajas en N instantes, con !Z (sale de la zona segura), !F (pisa la franja) y
// !X (se sale del cuadro).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const KIT = path.dirname(fileURLToPath(import.meta.url));
const THREE_FILE = path.join(KIT, 'node_modules', 'three', 'build', 'three.module.js');
const ADDONS = path.join(KIT, 'node_modules', 'three', 'examples', 'jsm');
const FPS = 30, W = 1080, H = 1920;

const [orden, confPath, ...resto] = process.argv.slice(2);
const opcion = (k, d) => { const i = resto.indexOf(k); return i >= 0 ? resto[i + 1] : d; };
if (!['probar', 'encuadre'].includes(orden) || !confPath) {
  console.log('uso: node ensayo.mjs probar|encuadre <config.json> [--n 8] [--motor node|navegador]');
  process.exit(2);
}
const N = Math.max(2, Number(opcion('--n', 8)));
const MOTOR = opcion('--motor', null);
const conf = JSON.parse(fs.readFileSync(confPath, 'utf8'));
const coma = (x, d = 2) => Number(x).toFixed(d).replace('.', ',');
let fallosTotales = 0;

// ------------------------------------------------------------------------------------------------ comunes

function duracionDe(html) {
  const m = html.match(/id=["']root["'][^>]*data-duration=["']([\d.]+)["']/) || html.match(/data-duration=["']([\d.]+)["']/);
  return m ? Number(m[1]) : null;
}

function escala(c, t, dur, empuje) {
  // corto.py acerca el plano escalándolo desde el centro: s = 1 + empuje·t/d
  if (!empuje) return c;
  const s = 1 + empuje * t / dur;
  const x = (v) => W / 2 + (v - W / 2) * s, y = (v) => H / 2 + (v - H / 2) * s;
  return { ...c, x0: x(c.x0), x1: x(c.x1), y0: y(c.y0), y1: y(c.y1) };
}

function marcas(c, zona, franja) {
  const m = [];
  if (c.x1 < 0 || c.x0 > W || c.y1 < 0 || c.y0 > H) m.push('!X');
  else if (c.x0 < zona[0] || c.x1 > zona[2] || c.y0 < zona[1] || c.y1 > zona[3]) m.push('!Z');
  if (franja && c.y1 > franja[0] && c.y0 < franja[1]) m.push('!F');
  return m;
}

function instantes(dur, n) {
  const fin = Math.max(0, dur - 1 / FPS);
  return Array.from({ length: n }, (_, i) => +(fin * i / (n - 1)).toFixed(3));
}

function informeCajas(c, lista, dur) {
  // lista: [{t, cajas: [...]}] ya escaladas; en «encuadre» se enseñan todas, en «probar» solo las que se salen
  const lineas = [];
  for (const { t, cajas } of lista) {
    for (const k of cajas) {
      const m = marcas(k, c.zona, c.franja);
      if (orden === 'encuadre' || m.length) {
        lineas.push(`   ${coma(t).padStart(6)} s  ${String(k.nombre || '?').slice(0, 22).padEnd(22)} x ${Math.round(k.x0)}-${Math.round(k.x1)}`
          + `  y ${Math.round(k.y0)}-${Math.round(k.y1)}  ${m.join(' ')}`);
      }
    }
  }
  return lineas;
}

// ------------------------------------------------------------------------------------------------ motor de Node (three.js)

const LIB = { MeshBasicMaterial: 'basic', MeshLambertMaterial: 'lambert', MeshPhongMaterial: 'phong', MeshStandardMaterial: 'standard',
  MeshPhysicalMaterial: 'physical', MeshMatcapMaterial: 'matcap', MeshToonMaterial: 'toon', MeshNormalMaterial: 'normal',
  MeshDepthMaterial: 'depth', MeshDistanceMaterial: 'distanceRGBA', PointsMaterial: 'points', LineBasicMaterial: 'basic',
  LineDashedMaterial: 'dashed', SpriteMaterial: 'sprite', ShadowMaterial: 'shadow' };

function ctx2d() {
  const t = { canvas: null, fillStyle: '#000', strokeStyle: '#000', font: '10px sans-serif', globalAlpha: 1, lineWidth: 1 };
  return new Proxy(t, {
    get(o, k) {
      if (k === 'getImageData' || k === 'createImageData') return (x, y, w, h) => ({ data: new Uint8ClampedArray(Math.max(1, (w || x) * (h || y) * 4)), width: w || x, height: h || y });
      if (k === 'createLinearGradient' || k === 'createRadialGradient' || k === 'createConicGradient' || k === 'createPattern') return () => ({ addColorStop() {} });
      if (k === 'measureText') return (s) => ({ width: String(s).length * 10, actualBoundingBoxAscent: 8, actualBoundingBoxDescent: 2 });
      if (k === 'getTransform') return () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 });
      if (k in o) return o[k];
      return () => {};
    },
    set(o, k, v) { o[k] = v; return true; },
  });
}

// a text element measures its letters (about 0.55 em each, 1.2 em a line); anything else, the whole frame, as before
function medidaTexto(e) {
  if (e.id === 'root' || /^(CANVAS|BODY|HTML|DOCUMENT)$/.test(e.tagName)) return null;
  const t = String(e.textContent || e.innerText || String(e._html || '').replace(/<[^>]*>/g, '')).trim();
  if (!t) return null;
  const px = parseFloat(e.style.fontSize) || 16;
  const lineas = t.split('\n');
  return [Math.round(Math.max(...lineas.map((l) => l.length)) * px * 0.55), Math.round(lineas.length * px * 1.2)];
}

function nodoFalso(tag = 'div', id = '') {
  const estilo = new Proxy({ setProperty() {}, getPropertyValue() { return ''; }, removeProperty() {} }, { get: (o, k) => (k in o ? o[k] : ''), set: (o, k, v) => { o[k] = v; return true; } });
  const e = {
    tagName: String(tag).toUpperCase(), id, nodeType: 1, style: estilo, dataset: {}, className: '', textContent: '', innerText: '',
    _html: '', children: [], childNodes: [], parentNode: null, parentElement: null, width: 300, height: 150,
    clientWidth: W, clientHeight: H, attributes: {},
    get offsetWidth() { const m = medidaTexto(this); return m ? m[0] : W; },
    get offsetHeight() { const m = medidaTexto(this); return m ? m[1] : H; },
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    get innerHTML() { return this._html; }, set innerHTML(v) { this._html = String(v); },
    get firstChild() { return this.children[0] || null; }, get lastChild() { return this.children[this.children.length - 1] || null; },
    appendChild(c) { this.children.push(c); if (c && typeof c === 'object') { c.parentNode = this; c.parentElement = this; } return c; },
    append(...cs) { cs.forEach((c) => this.appendChild(c)); }, prepend(...cs) { cs.forEach((c) => this.appendChild(c)); },
    insertBefore(c) { return this.appendChild(c); }, removeChild(c) { this.children = this.children.filter((x) => x !== c); return c; },
    replaceChildren(...cs) { this.children = []; cs.forEach((c) => this.appendChild(c)); },
    remove() {}, setAttribute(k, v) { this.attributes[k] = String(v); }, getAttribute(k) { return this.attributes[k] ?? null; },
    removeAttribute(k) { delete this.attributes[k]; }, hasAttribute(k) { return k in this.attributes; },
    addEventListener() {}, removeEventListener() {}, dispatchEvent() { return true; },
    getBoundingClientRect() { return { x: 0, y: 0, left: 0, top: 0, right: W, bottom: H, width: W, height: H }; },
    getContext(k) { return /2d/.test(k) ? (this._ctx ||= Object.assign(ctx2d(), {})) : null; },
    querySelector(s) { return (this._q ||= {})[s] ||= nodoFalso('div'); }, querySelectorAll() { return []; },
    getElementsByTagName() { return []; }, getElementsByClassName() { return []; },
    cloneNode() { return nodoFalso(tag); }, closest() { return null; }, contains() { return false; },
    toDataURL() { return 'data:,'; }, focus() {}, blur() {}, animate() { return { cancel() {}, finished: Promise.resolve() }; },
  };
  return e;
}

function preparaGlobales(dur, carpeta) {
  const porId = {};
  const oyentes = {};
  const doc = nodoFalso('document');
  Object.assign(doc, {
    nodeType: 9,
    getElementById(id) {
      if (!porId[id]) { porId[id] = nodoFalso(id === 'root' ? 'div' : 'canvas', id); if (id === 'root') porId[id].dataset.duration = String(dur); }
      return porId[id];
    },
    createElement: (t) => nodoFalso(t), createElementNS: (_, t) => nodoFalso(t), createTextNode: (s) => ({ nodeType: 3, textContent: s }),
    createRange: () => ({ selectNodeContents() {}, getBoundingClientRect: () => ({ left: 0, top: 0, right: 0, bottom: 0 }) }),
    fonts: { ready: Promise.resolve(), load: async () => [], check: () => true, add() {} },
    body: nodoFalso('body'), head: nodoFalso('head'), documentElement: nodoFalso('html'), readyState: 'complete',
  });
  doc.querySelector = (s) => { const m = /^#([\w-]+)$/.exec(s); return m ? doc.getElementById(m[1]) : nodoFalso('div'); };
  const g = globalThis;
  g.window = g;
  g.self = g;
  g.document = doc;
  g.addEventListener = (k, f) => { (oyentes[k] ||= []).push(f); };
  g.removeEventListener = (k, f) => { oyentes[k] = (oyentes[k] || []).filter((x) => x !== f); };
  g.dispatchEvent = () => true;
  g.devicePixelRatio = 1; g.innerWidth = W; g.innerHeight = H;
  g.requestAnimationFrame = () => 0; g.cancelAnimationFrame = () => {};
  g.getComputedStyle = () => new Proxy({}, { get: () => '' });
  g.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  g.Image = class { constructor() { this.width = 1; this.height = 1; } addEventListener() {} removeEventListener() {} set src(v) { this._src = v; } get src() { return this._src; } };
  g.HTMLCanvasElement = class {}; g.HTMLImageElement = g.Image; g.HTMLElement = class {};
  g.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
  g.location = { href: pathToFileURL(path.join(carpeta, 'index.html')).href, search: '', hash: '' };
  const fetchReal = g.__fetchReal ||= g.fetch;
  g.fetch = async (url, ...r) => {                         // los datos de la plantilla (datos/…) se leen del disco
    const u = String(url);
    if (/^(https?:|data:)/.test(u)) return fetchReal(url, ...r);
    const f = path.join(carpeta, decodeURIComponent(u.replace(/^\.\//, '').split(/[?#]/)[0]));
    const b = fs.readFileSync(f);
    return { ok: true, status: 200, json: async () => JSON.parse(b.toString('utf8')), text: async () => b.toString('utf8'), arrayBuffer: async () => b.buffer.slice(b.byteOffset, b.byteOffset + b.length) };
  };
  delete g.__cajas; delete g.__timelines; g.__hfThreeTime = 0;
  return oyentes;
}

function reescribeImports(codigo, carpeta) {
  let n = 0;
  const lado = (esp) => {
    if (esp === 'three' || /three(\.module)?(\.min)?\.js$/.test(esp)) return 'THREE';
    const m = esp.match(/(?:three\/addons\/|examples\/jsm\/|vendor\/three\/addons\/)(.+)$/);
    if (m) return pathToFileURL(path.join(ADDONS, m[1])).href;
    if (/^\.{1,2}\//.test(esp)) return pathToFileURL(path.resolve(carpeta, esp)).href;
    return esp;
  };
  codigo = codigo.replace(/import\s+\*\s+as\s+(\w+)\s+from\s+(['"])([^'"]+)\2\s*;?/g, (todo, nombre, _, esp) => {
    const d = lado(esp);
    return d === 'THREE' ? `const ${nombre} = globalThis.__ENSAYO_THREE;` : `import * as ${nombre} from ${JSON.stringify(d)};`;
  });
  codigo = codigo.replace(/import\s+\{([^}]*)\}\s+from\s+(['"])([^'"]+)\2\s*;?/g, (todo, lista, _, esp) => {
    const d = lado(esp);
    if (d !== 'THREE') return `import {${lista}} from ${JSON.stringify(d)};`;
    return `const {${lista.replace(/\s+as\s+/g, ': ')}} = globalThis.__ENSAYO_THREE;`;
  });
  codigo = codigo.replace(/import\s+(\w+)\s+from\s+(['"])([^'"]+)\2\s*;?/g, (todo, nombre, _, esp) => {
    const d = lado(esp);
    return d === 'THREE' ? `const ${nombre} = globalThis.__ENSAYO_THREE;` : `import ${nombre} from ${JSON.stringify(d)};`;
  });
  return codigo;
}

async function motorNode(c, html, dur) {
  const T0 = await import(pathToFileURL(THREE_FILE).href);
  const fallos = [], avisos = [];
  const modulos = [...html.matchAll(/<script\s+type=["']module["'][^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  if (!modulos.length) return { fallos: ['no hay <script type="module">: no es una plantilla three.js (el motor de Node solo'
    + ' vale para ellas; las de HTML y GSAP, con --motor navegador o sin --motor)'], avisos, cajas: [], hechos: 0 };
  const vistos = new WeakSet(), versiones = new WeakMap();
  const finito = (arr) => { for (const v of arr) if (!Number.isFinite(v)) return false; return true; };
  const replaceReal = String.prototype.replace, replaceAllReal = String.prototype.replaceAll;
  function revisaParche(m, quien) {
    const lib = LIB[m.type];
    if (!lib || !T0.ShaderLib[lib] || m.onBeforeCompile === T0.Material.prototype.onBeforeCompile) return;
    const sh = { vertexShader: T0.ShaderLib[lib].vertexShader, fragmentShader: T0.ShaderLib[lib].fragmentShader,
      uniforms: T0.UniformsUtils.clone(T0.ShaderLib[lib].uniforms), defines: {} };
    const sinSitio = [];
    const mira = (s, patron) => {
      if (s.length < 400) return;                            // solo los textos del tamaño de un shader
      const hay = typeof patron === 'string' ? s.includes(patron) : (patron.lastIndex = 0, patron.test(s));
      if (!hay) sinSitio.push(String(patron).slice(0, 60));
    };
    String.prototype.replace = function (p, r) { mira(String(this), p); return replaceReal.call(this, p, r); };
    String.prototype.replaceAll = function (p, r) { mira(String(this), p); return replaceAllReal.call(this, p, r); };
    try { m.onBeforeCompile(sh, renderer); }
    catch (e) { fallos.push(`el parche del material ${m.type} de ${quien} falla: ${e.message}`); }
    finally { String.prototype.replace = replaceReal; String.prototype.replaceAll = replaceAllReal; }
    for (const s of new Set(sinSitio)) fallos.push(`el parche del material ${m.type} de ${quien} no encuentra «${s}»`);
    for (const [k, u] of Object.entries(sh.uniforms)) if (!u || u.value === undefined) fallos.push(`el parche de ${quien} deja el uniform ${k} sin valor`);
  }
  class FakeRenderer {
    constructor() {
      this.domElement = nodoFalso('canvas'); this.shadowMap = { enabled: false, type: 0 }; this.xr = { enabled: false };
      this.info = { render: {}, memory: {}, reset() {} }; this.capabilities = { isWebGL2: true, maxTextures: 16, getMaxAnisotropy: () => 1 };
      this.toneMappingExposure = 1; this.autoClear = true;
      return new Proxy(this, { get: (o, k) => (k in o ? o[k] : (o[k] = function () {})) });
    }
    setSize() {} setPixelRatio() {} getPixelRatio() { return 1; } setClearColor() {} setRenderTarget() {} getRenderTarget() { return null; }
    getSize(v) { return v && v.set ? v.set(W, H) : { x: W, y: H }; } getContext() { return {}; } dispose() {} compile() {} clear() {}
    render(scene, cam) {
      if (!scene || !scene.traverse) return;
      scene.updateMatrixWorld(true);
      if (cam) cam.updateMatrixWorld?.(true);
      scene.traverse((o) => {
        const nombre = o.name || o.type;
        const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
        for (const m of ms) {
          if (vistos.has(m)) continue;
          vistos.add(m);
          if (m.uniforms) for (const [k, u] of Object.entries(m.uniforms)) if (!u || u.value === undefined) fallos.push(`uniform sin valor: ${k} (${m.type} de ${nombre})`);
          revisaParche(m, nombre);
        }
        if ((o.isMesh || o.isLine || o.isPoints || o.isSprite) && !finito(o.matrixWorld.elements)) throw new Error(`NaN en la matriz de ${nombre}`);
        if (o.isInstancedMesh && !finito(o.instanceMatrix.array.subarray(0, o.count * 16))) throw new Error(`NaN en las instancias de ${nombre}`);
        const pos = o.geometry && o.geometry.attributes && o.geometry.attributes.position;
        if (pos && versiones.get(pos) !== pos.version) { versiones.set(pos, pos.version); if (!finito(pos.array)) throw new Error(`NaN en los vértices de ${nombre}`); }
      });
      if (cam && (!finito(cam.matrixWorld.elements) || !finito(cam.projectionMatrix.elements))) throw new Error('NaN en la cámara');
    }
  }
  const renderer = new FakeRenderer();
  class PMREMFalso { constructor() {} fromScene() { return { texture: new T0.Texture() }; } fromEquirectangular() { return { texture: new T0.Texture() }; }
    fromCubemap() { return { texture: new T0.Texture() }; } compileEquirectangularShader() {} compileCubemapShader() {} dispose() {} }
  globalThis.__ENSAYO_THREE = { ...T0, WebGLRenderer: FakeRenderer, PMREMGenerator: PMREMFalso };
  const oyentes = preparaGlobales(dur, c.dir);
  const tmp = path.join(c.dir, `.ensayo-${process.pid}-${Date.now()}.mjs`);
  fs.writeFileSync(tmp, reescribeImports(modulos.join('\n;\n'), c.dir));
  const cajas = [];
  let hechos = 0;
  try {
    try { await import(pathToFileURL(tmp).href); await new Promise((r) => setTimeout(r, 0)); }
    catch (e) { fallos.push(`al montar la escena: ${(e && e.stack ? e.stack.split('\n').slice(0, 3).join(' | ') : e)}`); return { fallos, avisos, cajas, hechos }; }
    const seek = oyentes['hf-seek'] || [];
    const tl = globalThis.__timelines && (globalThis.__timelines.main || Object.values(globalThis.__timelines)[0]);
    if (!seek.length && !tl) avisos.push('la plantilla no escucha hf-seek ni tiene __timelines: no se puede mover el tiempo');
    const total = Math.round(dur * FPS);
    const marcasT = new Set(instantes(dur, N).map((t) => Math.round(t * FPS)));
    for (let f = 0; f <= total; f++) {
      const t = Math.min(f / FPS, dur);
      globalThis.__hfThreeTime = t;
      try {
        for (const h of seek) h({ detail: { time: t }, type: 'hf-seek' });
        if (tl) tl.seek(t, false);
      } catch (e) { fallos.push(`en t=${coma(t)} s: ${(e && e.stack ? e.stack.split('\n').slice(0, 3).join(' | ') : e)}`); break; }
      hechos++;
      if (marcasT.has(f) && typeof globalThis.__cajas === 'function') {
        try { cajas.push({ t, cajas: (globalThis.__cajas(t) || []).map((k) => escala(k, t, dur, c.empuje)) }); }
        catch (e) { fallos.push(`__cajas(${coma(t)}) falla: ${e.message}`); }
      }
    }
    if (tl && tl.duration() > dur + 0.02) fallos.push(`la línea de tiempo dura ${coma(tl.duration())} s y el clip ${coma(dur)} s`);
  } finally { fs.rmSync(tmp, { force: true }); }
  avisos.push('los textos HTML de encima no se miden con este motor: si los hay, dales data-caja o una caja en __cajas');
  return { fallos, avisos, cajas, hechos };
}

// ------------------------------------------------------------------------------------------------ motor del navegador (GSAP)

let navegador = null;
async function abreNavegador() {
  if (navegador) return navegador;
  const require = createRequire(path.join(KIT, 'package.json'));
  let chromium;
  try { ({ chromium } = require('playwright')); } catch { throw new Error('falta playwright en kit/node_modules: vuelve a pasar setup del kit'); }
  try { navegador = await chromium.launch({ headless: true, args: ['--disable-gpu', '--disable-software-rasterizer'] }); }
  catch (e) { throw new Error(`no se abre el navegador de Playwright (${e.message.split('\n')[0]}): npx playwright install chromium, desde kit/`); }
  return navegador;
}

async function motorNavegador(c, dur) {
  const b = await abreNavegador();
  const page = await b.newPage({ viewport: { width: W, height: H } });
  const errores = [];
  page.on('pageerror', (e) => errores.push(`error: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') errores.push(`consola: ${m.text()}`); });
  await page.goto(pathToFileURL(path.join(c.dir, 'index.html')).href);
  await page.evaluate(() => document.fonts && document.fonts.ready);
  const r = await page.evaluate(({ dur, n, zona, franja, empuje, FPS, encuadre }) => {
    const out = { fallos: [], avisos: [], cajas: [], hechos: 0, cajasTexto: [] };
    const tl = window.__timelines && (window.__timelines.main || Object.values(window.__timelines)[0]);
    if (!tl) out.avisos.push('sin window.__timelines.main: no se puede mover el tiempo');
    else if (tl.duration() > dur + 0.02) out.fallos.push(`la línea de tiempo dura ${tl.duration().toFixed(2)} s y el clip ${dur.toFixed(2)} s`);
    const visible = (e) => {
      let op = 1;
      for (let x = e; x && x.nodeType === 1; x = x.parentElement) {
        const cs = getComputedStyle(x);
        if (cs.display === 'none' || cs.visibility === 'hidden') return false;
        op *= +cs.opacity;
        if (x.getAttribute && x.getAttribute('fill-opacity') !== null) op *= +x.getAttribute('fill-opacity');
        if (x.getAttribute && x.getAttribute('opacity') !== null && x.namespaceURI === 'http://www.w3.org/2000/svg') op *= +x.getAttribute('opacity');
      }
      return op > 0.05;
    };
    const ATR = ['x', 'y', 'cx', 'cy', 'r', 'rx', 'ry', 'width', 'height', 'd', 'points', 'transform', 'x1', 'y1', 'x2', 'y2',
      'opacity', 'stroke-dashoffset', 'stroke-dasharray', 'viewBox', 'offset'];
    const s = (v, t) => (1 + empuje * t / dur);
    const esc = (k, t) => { const f = s(0, t); const X = (v) => 540 + (v - 540) * f, Y = (v) => 960 + (v - 960) * f; return { ...k, x0: X(k.x0), x1: X(k.x1), y0: Y(k.y0), y1: Y(k.y1) }; };
    const total = Math.round(dur * FPS);
    const fin = Math.max(0, dur - 1 / FPS);
    const marcas = new Set(Array.from({ length: n }, (_, i) => Math.round(fin * i / (n - 1) * FPS)));
    const yaNaN = new Set();
    for (let f = 0; f <= total; f++) {
      const t = Math.min(f / FPS, dur);
      try { if (tl) tl.seek(t, false); } catch (e) { out.fallos.push(`en t=${t.toFixed(2)} s: ${e.message}`); break; }
      out.hechos++;
      if (!marcas.has(f)) continue;
      for (const e of document.querySelectorAll('svg *')) {
        for (const a of ATR) {
          const v = e.getAttribute(a);
          if (v && /NaN|Infinity/.test(v) && !yaNaN.has(e)) { yaNaN.add(e); out.fallos.push(`NaN en ${e.tagName}${e.id ? '#' + e.id : ''} (${a}) en t=${t.toFixed(2)} s`); }
        }
        const r = e.getAttribute('r');
        if (r !== null && +r < 0 && !yaNaN.has(e)) { yaNaN.add(e); out.fallos.push(`radio negativo (${r}) en ${e.tagName}${e.id ? '#' + e.id : ''} en t=${t.toFixed(2)} s`); }
      }
      // las cajas de texto que se ven
      const cajas = [];
      const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let nodo = tw.nextNode(); nodo; nodo = tw.nextNode()) {
        const txt = nodo.textContent.trim();
        const el = nodo.parentElement;
        if (!txt || !el || el.closest('[data-ensayo="no"],script,style,title') || !visible(el)) continue;
        const rg = document.createRange(); rg.selectNodeContents(nodo);
        const b = rg.getBoundingClientRect();
        if (b.width < 1 || b.height < 1 || b.right < 0 || b.left > 1080 || b.bottom < 0 || b.top > 1920) continue;
        cajas.push({ nombre: `«${txt.slice(0, 24)}»`, x0: b.left, y0: b.top, x1: b.right, y1: b.bottom, el });
      }
      for (const k of cajas) out.cajasTexto.push({ t, ...esc(k, t), el: undefined });
      for (let i = 0; i < cajas.length; i++) for (let j = i + 1; j < cajas.length; j++) {
        const a = cajas[i], b = cajas[j];
        if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
        const w = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), h = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
        const menor = Math.min((a.x1 - a.x0) * (a.y1 - a.y0), (b.x1 - b.x0) * (b.y1 - b.y0));
        if (w > 0 && h > 0 && w * h > 0.2 * menor) out.avisos.push(`${t.toFixed(2)} s ${a.nombre} y ${b.nombre} se pisan`);
      }
      // las cajas que declara la plantilla
      let decl = [];
      try { if (typeof window.__cajas === 'function') decl = window.__cajas(t) || []; } catch (e) { out.fallos.push(`__cajas(${t.toFixed(2)}) falla: ${e.message}`); }
      for (const e of document.querySelectorAll('[data-caja]')) {
        if (!visible(e)) continue;
        const b = e.getBoundingClientRect();
        decl.push({ nombre: e.dataset.caja, x0: b.left, y0: b.top, x1: b.right, y1: b.bottom });
      }
      out.cajas.push({ t, cajas: decl.map((k) => esc(k, t)) });
    }
    return out;
  }, { dur, n: N, zona: c.zona, franja: c.franja, empuje: c.empuje || 0, FPS, encuadre: orden === 'encuadre' });
  await page.close();
  // las cajas de texto: fuera de la zona segura o en la franja (una vez cada texto)
  const vistos = new Set();
  for (const k of r.cajasTexto) {
    const m = marcas(k, c.zona, c.franja).filter((x) => x !== '!X');
    const clave = k.nombre + m.join('');
    if (!m.length || vistos.has(clave)) continue;
    vistos.add(clave);
    r.avisos.push(`${coma(k.t)} s ${k.nombre} ${m.includes('!F') ? 'pisa la franja' : ''}${m.length > 1 ? ' y ' : ''}${m.includes('!Z') ? 'sale de la zona segura' : ''}`
      + ` (x ${Math.round(k.x0)}-${Math.round(k.x1)}, y ${Math.round(k.y0)}-${Math.round(k.y1)})`);
  }
  r.fallos.unshift(...[...new Set(errores)]);
  return r;
}

// ------------------------------------------------------------------------------------------------ cada plano

for (const c of conf) {
  const html = fs.readFileSync(path.join(c.dir, 'index.html'), 'utf8');
  const dur = duracionDe(html) || 4;
  const esThree = /<script\s+type=["']module["']/.test(html) && /from\s+['"](three|[^'"]*three(\.module)?(\.min)?\.js)['"]/.test(html);
  const motor = MOTOR || (esThree ? 'node' : 'navegador');
  let r;
  try { r = motor === 'node' ? await motorNode(c, html, dur) : await motorNavegador(c, dur); }
  catch (e) { r = { fallos: [String(e && e.message || e)], avisos: [], cajas: [], hechos: 0 }; }
  const tipo = esThree ? 'three.js' : 'HTML';
  const linea = `${c.nombre} (${tipo}, ${coma(dur)} s${c.empuje ? `, empuje ${coma(c.empuje, 2)}` : ''})`;
  if (orden === 'probar') {
    console.log(`${r.fallos.length ? '✗' : '✓'} ${linea}: ${r.hechos} fotogramas recorridos${r.fallos.length ? '' : ' sin errores'}`);
    [...new Set(r.fallos)].slice(0, 12).forEach((x) => console.log('   ✗ ' + x));
    [...new Set(r.avisos)].slice(0, 12).forEach((x) => console.log('   · ' + x));
    informeCajas(c, r.cajas, dur).slice(0, 20).forEach((x) => console.log(x));
  } else {
    console.log(`${linea} · zona segura x ${c.zona[0]}-${c.zona[2]}, y ${c.zona[1]}-${c.zona[3]} · `
      + (c.franja ? `franja y ${c.franja[0]}-${c.franja[1]}` : 'sin franja'));
    const l = informeCajas(c, r.cajas, dur);
    if (!l.length) console.log('   (sin cajas: la plantilla no expone window.__cajas(t) ni elementos con data-caja)');
    l.forEach((x) => console.log(x));
    [...new Set(r.fallos)].slice(0, 6).forEach((x) => console.log('   ✗ ' + x));
  }
  fallosTotales += r.fallos.length;
}
if (navegador) await navegador.close();
process.exit(fallosTotales ? 1 : 0);
