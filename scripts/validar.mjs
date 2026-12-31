// Confere todo o pacote e termina com erro se algo estiver fora do padrão.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { AREA, LADO, RAIZ, TITULOS, abrirSvg, abs, areaVisivel, catalogo, copias, desenhar, lerJson, pixels } from './comum.mjs';

const erros = [];
const feitos = {};
const ok = (teste, cond, msg) => { (feitos[teste] ??= [0, 0])[cond ? 0 : 1]++; if (!cond) erros.push(`${teste}: ${msg}`); return cond; };
const cat = catalogo();
const ver = lerJson('dados/verificacao.json', {});
const opcoes = lerJson('fontes/opcoes.json', {});
const proc = Object.fromEntries(lerJson('dados/padronizacao.json', []).map((l) => [l.logo, l]));
const CATEGORIAS = Object.keys(TITULOS);
const COPIAS = copias(cat);
const STATUS = ['ATUALIZADA', 'JÁ ESTAVA ATUALIZADA', 'PADRONIZADA', 'PENDENTE DE VERIFICAÇÃO', 'NÃO ENCONTRADA'];
const existe = (p) => fs.existsSync(abs(p));

/** Área útil, margem mínima e centralização, em pixels do canvas de 256. */
function enquadramento(nome, p, cheia) {
  const e = LADO / p.w, a = areaVisivel(p);
  const maior = Math.max(a.w, a.h) * e;
  const m = [a.x, a.y, p.w - a.x - a.w, p.h - a.y - a.h].map((v) => v * e);
  ok('área útil de até 220', maior <= AREA + 1.5, `${nome} ocupa ${maior.toFixed(1)}`);
  if (cheia) ok('logo ocupa a área útil', maior >= AREA - 3, `${nome} ocupa só ${maior.toFixed(1)}`);
  ok('centralizada', Math.abs(m[0] - m[2]) <= 2.5 && Math.abs(m[1] - m[3]) <= 2.5, `${nome}, margens ${m.map((v) => v.toFixed(1))}`);
  const canto = [[0, 0], [p.w - 1, 0], [0, p.h - 1], [p.w - 1, p.h - 1]].every(([x, y]) => p.data[(y * p.w + x) * 4 + 3] === 0);
  ok('fundo transparente', canto, nome);
  return a;
}
const razao = (a) => a.w / a.h;
const parecidas = (a, b) => Math.abs(razao(a) / razao(b) - 1) < 0.02 + 1.6 / Math.min(a.w, a.h, b.w, b.h);

async function conferir(e) {
  const k = `${e.categorias[0]}/${e.id}`, base = `fontes/${k}`;
  ok('nome de arquivo', /^[a-z0-9]+(-[a-z0-9]+)*$/.test(e.id), e.id);
  ok('categoria', e.categorias.every((c) => CATEGORIAS.includes(c)), k);
  ok('caminho segue o id', e.png === `logos/${k}.png` && (!e.svg || e.svg === `logos/${k}.svg`), k);
  ok('verificação registrada', STATUS.includes(ver[k]?.status) && !!ver[k]?.fonte_oficial && !!ver[k]?.verificado_em, k);
  ok('original guardado', existe(`${base}.svg`) || existe(`${base}.png`), k);
  if (e.substituida_por) ok('marca atual existe', cat.some((o) => o.id === e.substituida_por), k);
  let aSvg;
  if (e.svg && ok('arquivo existe', existe(e.svg), e.svg)) {
    const t = fs.readFileSync(abs(e.svg), 'utf8');
    const s = abrirSvg(t);
    ok('SVG com canvas 256', s.attrs.viewBox === `0 0 ${LADO} ${LADO}` && s.attrs.width === '256' && s.attrs.height === '256', e.svg);
    ok('SVG sem script nem link externo', !/<script|<foreignObject|\son\w+=|javascript:|(?:href|src)="(?!#|data:image\/)|url\((?!["']?#)/i.test(t), e.svg);
    ok('SVG com escala uniforme', /^<g transform="translate\([^)]*\) scale\([\d.]+\)">/.test(s.conteudo) || /^<svg [^>]*viewBox=/.test(s.conteudo), e.svg);
    // Alguns originais já vêm do Illustrator com referências sobrando: só acusa as que surgirem depois.
    const faltam = (x) => {
      const ids = new Set([...x.matchAll(/\sid=["']([^"']+)["']/g)].map((m) => m[1]));
      return new Set([...x.matchAll(/url\(["']?#([^"')]+)["']?\)|href="#([^"]+)"/g)].map((m) => m[1] ?? m[2]).filter((i) => !ids.has(i)));
    };
    const antes = faltam(fs.readFileSync(abs(`${base}.svg`), 'utf8'));
    const novas = [...faltam(t)].filter((i) => !antes.has(i));
    ok('SVG com referências internas', !novas.length, `${e.svg}: ${novas}`);
    const p = await desenhar(t, 1024);
    aSvg = enquadramento(e.svg, p, true);
    const op = opcoes[e.id];
    if (op?.remover_fundo_branco !== true) ok('proporção igual à do original', parecidas(areaVisivel(await desenhar(fs.readFileSync(abs(`${base}.svg`), 'utf8'), 1024)), aSvg), e.svg);
  }
  if (ok('arquivo existe', existe(e.png), e.png)) {
    const b = fs.readFileSync(abs(e.png)), m = await sharp(b).metadata();
    ok('PNG de 256 com transparência', m.format === 'png' && m.width === LADO && m.height === LADO && m.hasAlpha, e.png);
    const a = enquadramento(e.png, await pixels(b), !proc[k]?.aviso);
    if (proc[k]?.png === 'gerado do SVG') ok('PNG com a proporção do SVG', parecidas(a, aSvg), e.png);
    else if (!opcoes[e.id]) ok('proporção igual à do original', parecidas(areaVisivel(await pixels(fs.readFileSync(abs(`${base}.png`)))), a), e.png);
  }
}
const fila = [...cat];
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let e; (e = fila.shift()); ) await conferir(e).catch((x) => ok('arquivo íntegro', false, `${e.id}: ${x.message}`));
}));

const chaves = cat.map((e) => `${e.categorias[0]}/${e.id}`);
ok('sem logos repetidas no catálogo', new Set(chaves).size === chaves.length, 'há entradas repetidas');
const esperados = new Set([...cat.flatMap((e) => [e.svg, e.png]), ...Object.keys(COPIAS)].filter(Boolean));
for (const f of fs.readdirSync(abs('logos'), { recursive: true })) {
  const p = path.posix.join('logos', String(f).split(path.sep).join('/'));
  if (fs.statSync(abs(p)).isFile() && !p.endsWith('.DS_Store')) ok('arquivo está no catálogo', esperados.has(p), p);
}
for (const [copia, origem] of Object.entries(COPIAS)) ok('cópias iguais ao original', existe(copia) && fs.readFileSync(abs(copia)).equals(fs.readFileSync(abs(origem))), copia);
const porId = new Set(cat.flatMap((e) => [e.svg, e.png].filter(Boolean).map((p) => `${e.id} ${p}`)));
for (const i of lerJson('dados/instituicoes.json', [])) {
  ok('instituições do Banco Central', CATEGORIAS.includes(i.categoria) && (i.logo ? porId.has(`${i.logo} ${i.arquivo}`) : !!i.pendencia), i.nome);
}
const publicos = fs.readFileSync(abs('dados/caminhos-publicos.txt'), 'utf8').split('\n').filter(Boolean);
for (const p of publicos) ok('nenhum endereço público removido', existe(p), p);
for (const doc of ['README.md', 'LICENSE.md', 'LOGO_UPDATE_REPORT.md', 'previa/index.html']) {
  if (!ok('documento existe', existe(doc), doc)) continue;
  for (const m of fs.readFileSync(abs(doc), 'utf8').matchAll(/\]\((\.[^)#\s]+)|(?:src|href|data-svg|data-png)="(\.[^"#]+)"/g)) {
    ok('links internos', fs.existsSync(path.resolve(path.dirname(path.join(RAIZ, doc)), m[1] ?? m[2])), `${doc} aponta para ${m[1] ?? m[2]}`);
  }
}

// O site (index.html e site/) lê os dados direto da pasta dados/.
ok('categorias do site em dia', JSON.stringify(lerJson('dados/categorias.json', [])) === JSON.stringify(Object.entries(TITULOS).map(([id, titulo]) => ({ id, titulo }))), 'rode npm run documentar');
for (const m of fs.readFileSync(abs('index.html'), 'utf8').matchAll(/(?:src|href)="((?:site|dados|previa)\/[^"#]+)"/g)) ok('arquivos do site', existe(m[1]), m[1]);

for (const [t, [bons, ruins]] of Object.entries(feitos)) console.log(`${ruins ? 'FALHOU' : 'ok    '} ${t} (${bons}${ruins ? `, ${ruins} com erro` : ''})`);
const antes = publicos.filter((p) => p.split('/').length === 3 && p.endsWith('.png')).length;
console.log(`\nLogos: ${antes} antes, ${cat.length} agora (${cat.length - antes >= 0 ? '+' : ''}${cat.length - antes}). SVG: ${cat.filter((e) => e.svg).length}. PNG: ${cat.length}.`);
if (erros.length) { console.error(`\n${erros.length} problemas:\n  ${erros.slice(0, 60).join('\n  ')}`); process.exit(1); }
console.log('Tudo certo.');
