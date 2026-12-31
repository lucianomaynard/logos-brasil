// Gera logos/ a partir de fontes/, no padrão 256 x 256 com área útil de 220 x 220.
//   npm run padronizar            todas as logos
//   npm run padronizar -- visa    só as informadas
// Os arquivos de fontes/ nunca são alterados.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { AMPLIACAO_MAXIMA, AREA, LADO, RAIZ, abrirSvg, abs, areaVisivel, catalogo, copias, desenhar, lerJson, montarSvg, paraSharp, pixels } from './comum.mjs';

const RESOLUCAO = 1200;
const pedidos = process.argv.slice(2).filter((a) => !a.startsWith('-'));
const opcoes = lerJson('fontes/opcoes.json', {});
const r2 = (n) => String(Math.round(n * 1e5) / 1e5);

/**
 * Retira o fundo branco de um SVG: a primeira forma cuja remoção só apaga pixels brancos.
 * Se o fundo estiver em uma imagem embutida, trata a imagem.
 */
async function semFundoSvg(texto, op) {
  const antes = await desenhar(texto, 200);
  const formas = [...texto.matchAll(/<(rect|path|polygon|circle)\b[^>]*?(\/>|>\s*<\/\1>)/g)].slice(0, 8);
  for (const f of formas) {
    const novo = texto.slice(0, f.index) + texto.slice(f.index + f[0].length);
    const p = await desenhar(novo, 200);
    let sumiram = 0, brancos = 0;
    for (let i = 0; i < antes.data.length; i += 4) {
      if (antes.data[i + 3] - p.data[i + 3] < 60) continue;
      sumiram++;
      if (Math.min(antes.data[i], antes.data[i + 1], antes.data[i + 2]) > 235) brancos++;
    }
    if (sumiram > (antes.w * antes.h) / 10 && brancos / sumiram > 0.95) return novo;
  }
  const img = texto.match(/data:image\/(?:png|jpe?g);base64,([A-Za-z0-9+/=\s]+)/);
  if (!img) throw new Error('fundo branco não encontrado no SVG');
  const limpa = await paraSharp(semFundoPng(await pixels(Buffer.from(img[1], 'base64')), op)).png().toBuffer();
  return texto.replace(img[0], `data:image/png;base64,${limpa.toString('base64')}`);
}

/**
 * Torna transparente o branco ligado à borda de uma imagem, preservando o branco interno.
 * Com `branco_interno: true`, o miolo das letras também fica transparente.
 * `limiar` diz a partir de que valor (0 a 255) um pixel conta como branco. Baixar ajuda em JPG com ruído.
 */
function semFundoPng(p, op = {}) {
  const { data: d, w, h } = p;
  const raio = op.raio ?? 3; // largura do contorno suavizado, em pixels
  const limiar = op.limiar ?? 232;
  const claro = (i) => d[i * 4 + 3] < 13 || Math.min(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]) > limiar;
  const fora = new Uint8Array(w * h);
  if (op.branco_interno) for (let i = 0; i < w * h; i++) fora[i] = claro(i) ? 1 : 0;
  const fila = [];
  const ver = (x, y) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const i = y * w + x;
    if (!fora[i] && claro(i)) { fora[i] = 1; fila.push(i); }
  };
  for (let x = 0; x < w; x++) { ver(x, 0); ver(x, h - 1); }
  for (let y = 0; y < h; y++) { ver(0, y); ver(w - 1, y); }
  while (fila.length) { const i = fila.pop(), x = i % w, y = (i - x) / w; ver(x + 1, y); ver(x - 1, y); ver(x, y + 1); ver(x, y - 1); }
  const vizinho = (x, y, r, f) => {
    for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) {
      const X = x + a, Y = y + b;
      if (X >= 0 && Y >= 0 && X < w && Y < h && f(Y * w + X)) return true;
    }
    return false;
  };
  const s = Buffer.from(d);
  for (let i = 0; i < w * h; i++) {
    const x = i % w, y = (i - x) / w;
    if (fora[i]) { s[i * 4 + 3] = 0; continue; }
    // Contorno suavizado: separa a cor da logo do branco que foi misturado a ela.
    if (!vizinho(x, y, raio - 1, (j) => fora[j])) continue;
    let ref = i, menor = 766; // cor cheia mais próxima
    vizinho(x, y, raio, (j) => {
      const soma = d[j * 4] + d[j * 4 + 1] + d[j * 4 + 2];
      if (d[j * 4 + 3] > 200 && soma < menor) { menor = soma; ref = j; }
      return false;
    });
    let k = 0;
    for (let c = 1; c < 3; c++) if (d[ref * 4 + c] < d[ref * 4 + k]) k = c;
    const base = d[ref * 4 + k];
    if (base > 225) continue;
    const alfa = Math.min(1, (255 - d[i * 4 + k]) / (255 - base));
    if (alfa > 0.97) continue;
    for (let c = 0; c < 3; c++) s[i * 4 + c] = d[ref * 4 + c];
    s[i * 4 + 3] = Math.round((alfa * d[i * 4 + 3]));
  }
  return { data: s, w, h };
}

async function padronizarSvg(texto) {
  const s = abrirSvg(texto);
  const [vx, vy, vw, vh] = s.caixa;
  const p = await desenhar(texto, RESOLUCAO);
  const a = areaVisivel(p);
  const b = { x: vx + a.x * (vw / p.w), y: vy + a.y * (vh / p.h), w: a.w * (vw / p.w), h: a.h * (vh / p.h) };
  const k = AREA / Math.max(b.w, b.h);
  const tx = LADO / 2 - (b.x + b.w / 2) * k, ty = LADO / 2 - (b.y + b.h / 2) * k;

  const raiz = { xmlns: 'http://www.w3.org/2000/svg' };
  const grupo = {};
  for (const [n, v] of Object.entries(s.attrs)) {
    if (n.startsWith('xmlns:')) { if (s.conteudo.includes(`${n.slice(6)}:`)) raiz[n] = v; }
    else if (['fill', 'stroke', 'color', 'opacity', 'transform', 'class', 'clip-path', 'mask'].includes(n) || /^(fill|stroke|font|text|shape|image|color)-/.test(n)) grupo[n] = v;
    else if (n === 'style') { const st = v.replace(/(^|;)\s*(enable-background|width|height|display|position|max-width|max-height|margin[\w-]*|overflow)\s*:[^;]*/gi, '').replace(/^;|;$/g, '').trim(); if (st) grupo.style = st; }
  }
  raiz.viewBox = `0 0 ${LADO} ${LADO}`; raiz.width = raiz.height = String(LADO);
  const g = Object.entries(grupo).map(([n, v]) => ` ${n}="${v.replace(/"/g, '&quot;')}"`).join('');
  const miolo = g ? `<g${g}>${s.conteudo}</g>` : s.conteudo;
  let saida = montarSvg(raiz, `<g transform="translate(${r2(tx)} ${r2(ty)}) scale(${r2(k)})">${miolo}</g>`);

  // Alguns arquivos guardam desenhos fora da área visível. Nesse caso o recorte original é mantido.
  const c = areaVisivel(await desenhar(saida, 1024));
  if (Math.max(c.w, c.h) > (AREA / LADO) * 1024 + 6) {
    const interno = { x: r2(tx + vx * k), y: r2(ty + vy * k), width: r2(vw * k), height: r2(vh * k), viewBox: s.caixa.join(' ') };
    saida = montarSvg(raiz, montarSvg(interno, miolo));
  }
  return { svg: saida + '\n' };
}

async function gravarPng(p, destino, ampliar = Infinity) {
  const a = areaVisivel(p);
  const k = Math.min(AREA / Math.max(a.w, a.h), ampliar);
  const w = Math.max(1, Math.round(a.w * k)), h = Math.max(1, Math.round(a.h * k));
  const logo = await paraSharp(p).extract({ left: a.x, top: a.y, width: a.w, height: a.h }).resize(w, h, { fit: 'fill', kernel: 'lanczos3' }).png().toBuffer();
  await sharp({ create: { width: LADO, height: LADO, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: logo, left: Math.floor((LADO - w) / 2), top: Math.floor((LADO - h) / 2) }])
    .png({ compressionLevel: 9 }).toFile(destino);
  return { w, h, original: Math.max(a.w, a.h) };
}

const relatorio = [];
const falhas = [];
async function processar(e) {
  const dir = `fontes/${e.categorias[0]}`, op = opcoes[e.id] ?? {};
  const fSvg = abs(`${dir}/${e.id}.svg`), fPng = abs(`${dir}/${e.id}.png`);
  const linha = { logo: `${e.categorias[0]}/${e.id}` };
  let svg;
  if (e.svg) {
    let t = fs.readFileSync(fSvg, 'utf8');
    if (op.remover_fundo_branco === true) t = await semFundoSvg(t, op);
    ({ svg } = await padronizarSvg(t));
    fs.mkdirSync(path.dirname(abs(e.svg)), { recursive: true });
    fs.writeFileSync(abs(e.svg), svg);
    linha.svg = 'vetor preservado';
  }
  let imagem = fs.existsSync(fPng) ? await pixels(fs.readFileSync(fPng)) : null;
  if (imagem && op.remover_fundo_branco) imagem = semFundoPng(imagem, op);
  if (imagem && svg) { const a = areaVisivel(imagem); if (Math.max(a.w, a.h) < AREA) imagem = null; }
  fs.mkdirSync(path.dirname(abs(e.png)), { recursive: true });
  const m = imagem ? await gravarPng(imagem, abs(e.png), AMPLIACAO_MAXIMA) : await gravarPng(await desenhar(svg, 1024), abs(e.png));
  linha.png = imagem ? 'imagem de origem' : 'gerado do SVG';
  linha.tamanho = `${m.w}x${m.h}`;
  if (Math.max(m.w, m.h) < AREA - 1) linha.aviso = `origem com só ${m.original} px`;
  relatorio.push(linha);
}

const lista = catalogo().filter((e) => !pedidos.length || pedidos.includes(e.id));
if (pedidos.length && !lista.length) { console.error('Nenhuma logo com esse id em dados/logos.json.'); process.exit(1); }
const fila = [...lista];
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let e; (e = fila.shift()); ) await processar(e).catch((x) => falhas.push(`${e.categorias[0]}/${e.id}: ${x.message}`));
}));
for (const [copia, origem] of Object.entries(copias())) if (fs.existsSync(abs(origem))) {
  fs.mkdirSync(path.dirname(abs(copia)), { recursive: true });
  fs.copyFileSync(abs(origem), abs(copia));
}

relatorio.sort((a, b) => a.logo.localeCompare(b.logo));
if (!pedidos.length) fs.writeFileSync(path.join(RAIZ, 'dados/padronizacao.json'), '[\n' + relatorio.map((l) => '  ' + JSON.stringify(l)).join(',\n') + '\n]\n');
const pequenas = relatorio.filter((l) => l.aviso);
console.log(`${relatorio.length} logos padronizadas em ${LADO} x ${LADO}.`);
if (pequenas.length) console.log(`${pequenas.length} ficaram menores que o padrão, por falta de resolução: ${pequenas.map((l) => l.logo).join(', ')}`);
if (falhas.length) { console.error(`${falhas.length} falharam:\n  ${falhas.join('\n  ')}`); process.exit(1); }
