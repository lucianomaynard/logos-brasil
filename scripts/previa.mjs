// Gera previa/index.html: todas as logos em cards iguais, com fundo claro e escuro.
import fs from 'node:fs';
import { AREA, LADO, abs, catalogo } from './comum.mjs';

const NOMES = { bancos: 'Bancos e instituições', bandeiras: 'Bandeiras de cartão', vouchers: 'Vouchers e benefícios', adquirentes: 'Adquirentes', 'meios-de-pagamento': 'Meios de pagamento', operadoras: 'Operadoras' };
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const cat = catalogo();
const card = (e) => {
  const selos = [e.svg ? 'SVG' : 'só PNG', e.vetorizado && 'vetorizada', e.baixa_resolucao && 'baixa resolução', e.fundo_escuro && 'fundo escuro', e.substituida_por && 'marca anterior'].filter(Boolean);
  return `<li class="card" data-busca="${esc(`${e.nome} ${e.id}`.toLowerCase())}" data-svg="${e.svg ? `../${e.svg}` : ''}" data-png="../${e.png}"><div class="logo"><img src="../${e.svg ?? e.png}" alt="${esc(e.nome)}" width="128" height="128" loading="lazy"></div><b>${esc(e.nome)}</b><code>${e.id}</code><small>${selos.join(' · ')}</small></li>`;
};
const secoes = Object.keys(NOMES).map((c) => {
  const l = cat.filter((e) => e.categorias[0] === c);
  return `<section id="${c}"><h2>${NOMES[c]} <span>${l.length}</span></h2><ul>${l.map(card).join('')}</ul></section>`;
}).join('\n');

const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Prévia das logos</title>
<style>
:root{--fundo:#f3f5f8;--card:#fff;--texto:#1b2430;--fraco:#5c6877;--borda:#d9dfe7;color-scheme:light}
[data-fundo=escuro]{--fundo:#0e131a;--card:#1a212c;--texto:#eef2f7;--fraco:#9ba8b8;--borda:#2d3745;color-scheme:dark}
*{box-sizing:border-box}body{margin:0;background:var(--fundo);color:var(--texto);font:15px/1.4 system-ui,sans-serif}
header{position:sticky;top:0;z-index:1;background:var(--fundo);border-bottom:1px solid var(--borda);padding:14px 24px;display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center}
h1{font-size:20px;margin:0 auto 0 0}h2{font-size:18px;margin:28px 0 12px}h2 span{color:var(--fraco);font-weight:400}
input[type=search],select{font:inherit;padding:7px 10px;border:1px solid var(--borda);border-radius:8px;background:var(--card);color:var(--texto)}
label{display:flex;gap:6px;align-items:center}main{padding:0 24px 48px}
ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:12px}
.card{background:var(--card);border:1px solid var(--borda);border-radius:12px;padding:14px 10px 12px;text-align:center;display:flex;flex-direction:column;align-items:center}
.logo{width:128px;height:128px;margin-bottom:10px}.logo img{display:block;width:128px;height:128px}
b{font-weight:600}code{font-size:12px;color:var(--fraco);overflow-wrap:anywhere}small{font-size:11px;color:var(--fraco);margin-top:4px}
.guia .logo{outline:1px dashed #e0457b;background:linear-gradient(#e0457b33,#e0457b33) center/${(AREA / LADO) * 100}% ${(AREA / LADO) * 100}% no-repeat}
.xadrez .logo{background:repeating-conic-gradient(#8884 0 25%,#0000 0 50%) 0/16px 16px}
[hidden]{display:none!important}
</style>
</head>
<body data-fundo="claro">
<header>
<h1>${cat.length} logos</h1>
<input type="search" id="busca" placeholder="Buscar marca" aria-label="Buscar marca">
<label>Fundo <select id="fundo"><option value="claro">claro</option><option value="escuro">escuro</option></select></label>
<label>Formato <select id="formato"><option value="svg">SVG</option><option value="png">PNG</option></select></label>
<label><input type="checkbox" id="guia"> área útil</label>
<label><input type="checkbox" id="xadrez"> transparência</label>
</header>
<main>
${secoes}
</main>
<script>
const $ = (i) => document.getElementById(i), cards = [...document.querySelectorAll('.card')];
$('fundo').onchange = (e) => (document.body.dataset.fundo = e.target.value);
for (const i of ['guia', 'xadrez']) $(i).onchange = (e) => document.body.classList.toggle(i, e.target.checked);
$('formato').onchange = (e) => cards.forEach((c) => (c.querySelector('img').src = (e.target.value === 'svg' && c.dataset.svg) || c.dataset.png));
$('busca').oninput = (e) => {
  const t = e.target.value.trim().toLowerCase();
  cards.forEach((c) => (c.hidden = !c.dataset.busca.includes(t)));
  document.querySelectorAll('section').forEach((s) => (s.hidden = !s.querySelector('.card:not([hidden])')));
};
if (new URLSearchParams(location.search).get('fundo') === 'escuro') { $('fundo').value = 'escuro'; document.body.dataset.fundo = 'escuro'; }
</script>
</body>
</html>
`;
fs.writeFileSync(abs('previa/index.html'), html);
console.log(`previa/index.html criada com ${cat.length} logos.`);
