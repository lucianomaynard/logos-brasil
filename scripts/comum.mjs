// Funções compartilhadas pelos scripts do repositório.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const LADO = 256; // canvas
export const AREA = 220; // área útil máxima
export const MARGEM = (LADO - AREA) / 2; // 18 px
export const AMPLIACAO_MAXIMA = 1.5; // acima disso, um PNG pequeno fica borrado
const LIMIAR = 12; // transparência mínima (0 a 255) para um pixel contar como logo

export const abs = (p) => path.join(RAIZ, p);
export const lerJson = (p, padrao) => (fs.existsSync(abs(p)) ? JSON.parse(fs.readFileSync(abs(p), 'utf8')) : padrao);
export const catalogo = () => lerJson('dados/logos.json');

/** Categorias, na ordem em que aparecem. A chave é o nome da pasta. */
export const TITULOS = {
  bancos: 'Bancos e instituições',
  'instituicoes-de-pagamento': 'Instituições de pagamento',
  'credito-direto': 'Sociedades de crédito direto',
  financeiras: 'Financeiras',
  cooperativas: 'Cooperativas de crédito',
  'microcredito-oscip': 'Microcrédito / OSCIP',
  microcredito: 'Microcrédito / Outras',
  'emprestimo-entre-pessoas': 'Empréstimo entre pessoas',
  oscip: 'OSCIP',
  bandeiras: 'Bandeiras de cartão',
  vouchers: 'Vouchers e benefícios',
  adquirentes: 'Adquirentes',
  subadquirentes: 'Subadquirentes',
  'carteiras-digitais': 'Carteiras digitais',
  'meios-de-pagamento': 'Meios de pagamento',
  cripto: 'Criptomoedas',
  recargas: 'Recargas e serviços digitais',
  operadoras: 'Operadoras',
};

// O arquivo mora na pasta da primeira categoria. Nestas categorias, a logo que mora em outra pasta
// também ganha uma cópia, para a pasta ficar completa. Ex.: logos/carteiras-digitais/picpay.svg.
export const COM_COPIA = ['adquirentes', 'subadquirentes', 'carteiras-digitais', 'recargas', 'oscip'];
export function daCategoria(cat, c) {
  if (!COM_COPIA.includes(c)) return cat.filter((e) => e.categorias[0] === c);
  return cat.filter((e) => e.categorias.includes(c)).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
}
export const naPasta = (p, c) => `logos/${c}/${path.posix.basename(p)}`;

// Endereços que mudaram de lugar, mantidos como cópias para não quebrar quem já usa.
export const ALIASES = {
  'logos/algar.svg': 'logos/operadoras/algar.svg',
  'logos/claro.svg': 'logos/operadoras/claro.svg',
  'logos/claro_tv.svg': 'logos/operadoras/claro-tv.svg',
  'logos/correios.svg': 'logos/operadoras/correios.svg',
  'logos/sercomtel.svg': 'logos/operadoras/sercomtel.svg',
  'logos/tim.svg': 'logos/operadoras/tim.svg',
  'logos/vivo.svg': 'logos/operadoras/vivo.svg',
  'logos/adquirentes/serveloja.svg': 'logos/subadquirentes/serveloja.svg',
  'logos/adquirentes/serveloja.png': 'logos/subadquirentes/serveloja.png',
  'logos/adquirentes/serveloja-simbolo.svg': 'logos/subadquirentes/serveloja-simbolo.svg',
  'logos/adquirentes/serveloja-simbolo.png': 'logos/subadquirentes/serveloja-simbolo.png',
  'logos/bancos/pinfinance.svg': 'logos/adquirentes/pinfinance.svg',
  'logos/bancos/pinfinance.png': 'logos/adquirentes/pinfinance.png',
  'logos/subadquirentes/pinbank.png': 'logos/bancos/pinbank.png',
  'logos/subadquirentes/rendimento-pay.png': 'logos/adquirentes/rendimento-pay.png',
  'logos/subadquirentes/listo.svg': 'logos/bancos/listo.svg',
  'logos/subadquirentes/listo.png': 'logos/bancos/listo.png',
};

/** Todas as cópias geradas: { cópia: arquivo de origem }. */
export function copias(cat = catalogo()) {
  const r = { ...ALIASES };
  for (const c of COM_COPIA) for (const e of cat) {
    if (e.categorias[0] !== c && e.categorias.includes(c)) for (const p of [e.svg, e.png].filter(Boolean)) r[naPasta(p, c)] = p;
  }
  return r;
}

/** Separa a tag <svg> do conteúdo, sem mexer nos vetores, e descarta metadados. */
export function abrirSvg(texto) {
  const t = texto
    .replace(/^\uFEFF/, '')
    .replace(/<\?xml[\s\S]*?\?>/g, '')
    .replace(/<!DOCTYPE[^>[]*(\[[\s\S]*?\])?[^>]*>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<metadata\b[\s\S]*?<\/metadata>/gi, '')
    .replace(/<sodipodi:namedview\b[\s\S]*?(\/>|<\/sodipodi:namedview>)/gi, '')
    .trim();
  const m = t.match(/<svg\b((?:"[^"]*"|'[^']*'|[^>"'])*)>([\s\S]*)<\/svg>\s*$/i);
  if (!m) throw new Error('não é um SVG válido');
  const attrs = {};
  for (const a of m[1].matchAll(/([\w:.-]+)\s*=\s*("([^"]*)"|'([^']*)')/g)) attrs[a[1]] = a[3] ?? a[4];
  const n = (v) => (v && !/%/.test(v) ? parseFloat(v) : NaN);
  let caixa = attrs.viewBox?.trim().split(/[\s,]+/).map(Number);
  if (!caixa || caixa.length !== 4 || caixa.some(Number.isNaN)) {
    const [w, h] = [n(attrs.width), n(attrs.height)];
    if (!(w > 0 && h > 0)) throw new Error('SVG sem viewBox e sem dimensões');
    caixa = [0, 0, w, h];
  }
  return { attrs, conteudo: m[2].trim(), caixa };
}

export function montarSvg(attrs, conteudo) {
  const a = Object.entries(attrs).map(([k, v]) => ` ${k}="${v.replace(/"/g, '&quot;')}"`).join('');
  return `<svg${a}>${conteudo}</svg>`;
}

/** Desenha um SVG com o maior lado igual a `px`. Aceita uma caixa de visão diferente. */
export async function desenhar(texto, px, caixa) {
  const s = abrirSvg(texto);
  const c = caixa ?? s.caixa;
  const k = px / Math.max(c[2], c[3]);
  const attrs = { xmlns: 'http://www.w3.org/2000/svg', ...s.attrs, viewBox: c.join(' '), width: String(Math.max(1, Math.round(c[2] * k))), height: String(Math.max(1, Math.round(c[3] * k))) };
  delete attrs.x; delete attrs.y; delete attrs.preserveAspectRatio;
  return pixels(Buffer.from(montarSvg(attrs, s.conteudo)));
}

export async function pixels(entrada) {
  const { data, info } = await sharp(entrada, { unlimited: true }).toColourspace('srgb').ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, w: info.width, h: info.height };
}

/** Área visual efetiva: o menor retângulo com pixels visíveis, em pixels. */
export function areaVisivel({ data, w, h }, limiar = LIMIAR) {
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (data[(y * w + x) * 4 + 3] > limiar) {
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }
  if (x1 < 0) throw new Error('imagem vazia');
  return { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}

export const paraSharp = (p) => sharp(p.data, { raw: { width: p.w, height: p.h, channels: 4 } });
