import { criarZip } from './zip.js';

const REPO = 'https://github.com/lucianomaynard/logos-brasil';
const RAIZ = new URL('../', import.meta.url);
const CDN = 'https://cdn.jsdelivr.net/gh/lucianomaynard/logos-brasil@main/'; // para usar em outros sites
const LOTE = 96; // cards por vez, para a página abrir rápido
const GRUPOS = [
  ['Bancos e crédito', ['bancos', 'instituicoes-de-pagamento', 'credito-direto', 'financeiras', 'cooperativas', 'microcredito-oscip', 'microcredito', 'emprestimo-entre-pessoas', 'oscip']],
  ['Cartões e pagamentos', ['bandeiras', 'vouchers', 'adquirentes', 'subadquirentes', 'carteiras-digitais', 'meios-de-pagamento', 'cripto']],
  ['Telefonia e recargas', ['operadoras', 'recargas']],
];
// Formas comuns de escrever que não aparecem no nome da logo.
const APELIDOS = { bb: 'banco do brasil', cef: 'caixa', amex: 'american express', mp: 'mercado pago', gpay: 'google pay', btc: 'bitcoin', 'itau unibanco': 'itau' };
// Palavras que aparecem em quase toda razão social e não ajudam a achar uma instituição.
const COMUNS = new Set('de do da dos das e em a o s sa ltda me banco sociedade credito direto financeira financiamento investimento instituicao pagamento pagamentos cooperativa economia mutuo livre admissao'.split(' '));

const $ = (id) => document.getElementById(id);
const limpa = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const arquivo = (caminho) => new URL(caminho, RAIZ).href;
const el = (tag, props = {}, ...filhos) => { const n = Object.assign(document.createElement(tag), props); n.append(...filhos); return n; };
const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch { /* navegação privada */ } };
const guardado = (k) => { try { return localStorage.getItem(k); } catch { return null; } };

let logos = [], porChave = new Map(), titulos = {}, instituicoes = null;
let lista = [], mostradas = 0, aberta = null;
const selecao = new Set();
const estado = { q: '', cat: '', svg: false };

/* Recado curto no rodapé da tela */
let relogio;
function recado(texto) {
  ($('ficha').open ? $('ficha') : document.body).append($('recado')); // com a ficha aberta, só o que está nela aparece
  $('recado').textContent = texto;
  $('recado').classList.add('visivel');
  clearTimeout(relogio);
  relogio = setTimeout(() => $('recado').classList.remove('visivel'), 2600);
}

/* Busca */
function preparar(e) {
  const nome = limpa(e.nome), id = limpa(e.id);
  return { ...e, chave: `${e.categorias[0]}/${e.id}`, _nome: nome, _junto: nome.replace(/ /g, ''), _id: id.replace(/ /g, ''), _palavras: [...new Set(`${nome} ${id}`.split(' '))] };
}
function pontos(e, q, junto, palavras, digitos) {
  if (digitos.length >= 8 && e.ispb?.includes(digitos.slice(0, 8))) return 100;
  if (digitos && digitos.length <= 3 && e.compe?.includes(digitos.padStart(3, '0'))) return 100;
  if (digitos.length > 3 && digitos.length < 8 && e.ispb?.some((i) => i.startsWith(digitos))) return 70;
  if (digitos.length >= 8 || !junto) return 0;
  if (e._nome === q || e._junto === junto || e._id === junto) return 95;
  if (e._nome.startsWith(q) || e._junto.startsWith(junto)) return 80;
  if (palavras.every((p) => e._palavras.some((w) => w.startsWith(p)))) return 60;
  if (e._junto.includes(junto) || e._id.includes(junto)) return 40;
  return 0;
}
// Procura pela razão social e pelo CNPJ nas listas do Banco Central.
function porInstituicao(palavras, junto, digitos) {
  const achadas = new Map(), porNome = !digitos && junto.length > 2 && palavras.some((p) => !COMUNS.has(p));
  if (!instituicoes || (!porNome && digitos.length < 8)) return achadas;
  for (const i of instituicoes) {
    const bate = porNome ? i._junto.startsWith(junto) || palavras.every((p) => i._palavras.some((w) => (p.length > 4 ? w.startsWith(p) : w === p))) : i.cnpj === digitos.slice(0, 8);
    if (bate) achadas.set(i.arquivo, achadas.has(i.arquivo) ? { ...achadas.get(i.arquivo), mais: achadas.get(i.arquivo).mais + 1 } : { nome: i.nome, mais: 0 });
  }
  return achadas;
}
function buscar(cat = estado.cat) {
  const base = logos.filter((e) => (!cat || e.categorias.includes(cat)) && (!estado.svg || e.svg));
  const bruto = limpa(estado.q), q = APELIDOS[bruto] ?? bruto;
  if (!q) return base;
  const numero = estado.q.replace(/[\s./-]/g, ''), digitos = /^\d+$/.test(numero) ? numero : '';
  const palavras = q.split(' '), junto = q.replace(/ /g, ''), inst = porInstituicao(palavras, junto, digitos);
  return base.map((e) => {
    const p = pontos(e, q, junto, palavras, digitos), i = inst.get(e.svg ?? e.png);
    return { e, p: p || (i ? 15 : 0), i: digitos.length >= 8 || !p ? i : null };
  }).filter((r) => r.p).sort((a, b) => b.p - a.p || !!a.e.substituida_por - !!b.e.substituida_por || a.e.nome.localeCompare(b.e.nome, 'pt-BR'))
    .map((r) => (r.i ? { ...r.e, usada: r.i } : r.e));
}
function distancia(a, b) {
  let ant = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const l = [i];
    for (let j = 1; j <= b.length; j++) l[j] = Math.min(ant[j] + 1, l[j - 1] + 1, ant[j - 1] + (a[i - 1] !== b[j - 1]));
    ant = l;
  }
  return ant[b.length];
}
function parecidas() {
  const q = limpa(estado.q).replace(/ /g, '');
  if (q.length < 3 || /^\d+$/.test(q)) return [];
  const teto = q.length < 6 ? 1 : 2;
  return logos.map((e) => [distancia(q, e._junto), e]).filter(([d]) => d <= teto).sort((a, b) => a[0] - b[0]).slice(0, 3).map(([, e]) => e);
}

/* Galeria */
function linhaDetalhe(e) {
  if (e.usada) return `Usada por ${e.usada.nome}${e.usada.mais ? ` e mais ${e.usada.mais}` : ''}`;
  if (e.substituida_por) return 'Marca anterior';
  if (e.compe) return `Código ${e.compe.join(', ')}`;
  return estado.cat ? '' : titulos[e.categorias[0]];
}
function botaoBaixar(e, formato) {
  const caminho = e[formato];
  const a = el('a', { href: arquivo(caminho), download: `${e.id}.${formato}` }, $('t-seta').content.cloneNode(true), formato.toUpperCase());
  a.setAttribute('aria-label', `Baixar ${e.nome} em ${formato.toUpperCase()}`);
  return a;
}
function card(e) {
  const li = $('t-card').content.firstElementChild.cloneNode(true), q = (s) => li.querySelector(s);
  li.dataset.chave = e.chave;
  li.classList.toggle('escura', !!e.fundo_escuro);
  q('img').src = arquivo(e.svg ?? e.png);
  q('.abrir').setAttribute('aria-label', `Ver ${e.nome}`);
  q('.escolher').setAttribute('aria-label', `Selecionar ${e.nome}`);
  q('.escolher').checked = selecao.has(e.chave);
  q('.nome').textContent = q('.nome').title = e.nome;
  q('.detalhe').textContent = q('.detalhe').title = linhaDetalhe(e);
  q('.baixar').append(...['svg', 'png'].filter((f) => e[f]).map((f) => botaoBaixar(e, f)));
  return li;
}
function maisCards() {
  if (mostradas >= lista.length) return;
  $('grade').append(...lista.slice(mostradas, mostradas + LOTE).map(card));
  mostradas = Math.min(mostradas + LOTE, lista.length);
}
const conta = (n) => `${n.toLocaleString('pt-BR')} ${n === 1 ? 'logo' : 'logos'}`;
function avisoVazio() {
  const a = $('aviso'), fora = estado.cat ? buscar('').length : 0, perto = parecidas();
  a.hidden = lista.length > 0;
  if (lista.length) return;
  const trocar = (texto, novo) => { const b = el('button', { type: 'button', className: 'texto', textContent: texto }); b.onclick = () => mudar(novo); return b; };
  a.replaceChildren(el('p', { className: 'aviso-titulo', textContent: estado.q ? `Nenhuma logo para “${estado.q.trim()}”${estado.cat ? ` em ${titulos[estado.cat]}` : ''}` : 'Nenhuma logo com esse filtro' }));
  if (fora) a.append(trocar(`Ver ${conta(fora)} em outras categorias`, { cat: '' }));
  else if (perto.length) a.append(el('p', { textContent: 'Você quis dizer:' }), ...perto.map((e) => trocar(e.nome, { q: e.nome, cat: '' })));
  if (estado.svg) a.append(trocar('Incluir as que só têm PNG', { svg: false }));
  if (estado.q && !fora) a.append(el('a', { href: `${REPO}/issues/new?title=${encodeURIComponent(`Incluir logo: ${estado.q.trim()}`)}`, textContent: 'Pedir a inclusão no GitHub' }));
}
function desenhar() {
  lista = buscar();
  mostradas = 0;
  $('grade').replaceChildren();
  maisCards();
  $('titulo').textContent = estado.cat ? titulos[estado.cat] : estado.q ? 'Resultado da busca' : 'Logos do Brasil para baixar';
  $('resumo').hidden = !!(estado.cat || estado.q);
  $('contagem').textContent = conta(lista.length);
  $('so-svg').checked = estado.svg;
  for (const b of $('categorias').querySelectorAll('button')) {
    const atual = b.dataset.cat === estado.cat;
    b.setAttribute('aria-current', String(atual));
    if (atual) $('categorias').scrollLeft = b.offsetLeft - ($('categorias').clientWidth - b.offsetWidth) / 2; // no celular, a lista corre de lado
  }
  avisoVazio();
  atualizarSelecao();
}
function enderecar(modo = 'replaceState') {
  const p = new URLSearchParams();
  if (estado.q.trim()) p.set('q', estado.q.trim());
  if (estado.cat) p.set('cat', estado.cat);
  if (estado.svg) p.set('svg', '1');
  const s = p.toString();
  history[modo](null, '', `${location.pathname}${s ? `?${s}` : ''}${aberta ? `#${aberta}` : ''}`);
}
function lerEndereco() {
  const p = new URLSearchParams(location.search);
  Object.assign(estado, { q: p.get('q') ?? '', cat: titulos[p.get('cat')] ? p.get('cat') : '', svg: p.get('svg') === '1' });
  $('busca').value = estado.q;
}
function mudar(novo, { rolar = true } = {}) {
  const trocouCategoria = 'cat' in novo && novo.cat !== estado.cat;
  Object.assign(estado, novo);
  if ('q' in novo && $('busca').value !== novo.q) $('busca').value = novo.q;
  enderecar(trocouCategoria ? 'pushState' : 'replaceState');
  desenhar();
  if (rolar) scrollTo({ top: 0 });
}

/* Categorias */
function montarCategorias(categorias) {
  const conhecidas = GRUPOS.flatMap(([, c]) => c), resto = categorias.map((c) => c.id).filter((c) => !conhecidas.includes(c));
  const botao = (cat, texto, n) => {
    const b = el('button', { type: 'button' }, el('span', { textContent: texto }), el('small', { textContent: n }));
    b.dataset.cat = cat;
    b.onclick = () => mudar({ cat });
    return b;
  };
  const total = (c) => logos.filter((e) => e.categorias.includes(c)).length;
  $('categorias').append(botao('', 'Todas', logos.length));
  for (const [grupo, itens] of resto.length ? [...GRUPOS, ['Outras', resto]] : GRUPOS) {
    const ids = itens.filter((c) => titulos[c]);
    if (ids.length) $('categorias').append(el('h2', { textContent: grupo }), ...ids.map((c) => botao(c, titulos[c], total(c))));
  }
}

/* Baixar e copiar */
function salvar(blob, nome) {
  const a = el('a', { href: URL.createObjectURL(blob), download: nome });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
async function pegar(caminho) {
  const r = await fetch(arquivo(caminho));
  if (!r.ok) throw new Error(`${r.status} em ${caminho}`);
  return r;
}
// PNG maior que 256: desenha o SVG no tamanho pedido, no próprio navegador.
async function pngDe(e, lado) {
  if (!e.svg || lado === 256) return (await pegar(e.png)).blob();
  const texto = (await (await pegar(e.svg)).text()).replace(/<svg\b[^>]*>/, (t) => t.replace(/\s(width|height)="[^"]*"/g, '').replace('<svg', `<svg width="${lado}" height="${lado}"`));
  const url = URL.createObjectURL(new Blob([texto], { type: 'image/svg+xml' }));
  try {
    const img = new Image(lado, lado);
    img.src = url;
    await img.decode();
    const c = el('canvas', { width: lado, height: lado });
    c.getContext('2d').drawImage(img, 0, 0, lado, lado);
    return await new Promise((ok, erro) => c.toBlob((b) => (b ? ok(b) : erro(new Error('imagem vazia'))), 'image/png'));
  } finally { URL.revokeObjectURL(url); }
}
const html = (e) => `<img src="${CDN}${e.svg ?? e.png}" alt="${e.nome.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}" width="64" height="64">`;
const COPIAR = {
  imagem: async (e) => { await navigator.clipboard.write([new ClipboardItem({ 'image/png': pngDe(e, e.svg ? 1024 : 256) })]); return 'Imagem copiada'; },
  svg: async (e) => { await navigator.clipboard.writeText(await (await pegar(e.svg)).text()); return 'Código SVG copiado'; },
  link: async (e) => { await navigator.clipboard.writeText(CDN + (e.svg ?? e.png)); return 'Link copiado'; },
  html: async (e) => { await navigator.clipboard.writeText(html(e)); return 'HTML copiado'; },
};

/* Seleção e ZIP */
function atualizarSelecao() {
  const n = selecao.size, faltam = lista.some((e) => !selecao.has(e.chave));
  document.body.classList.toggle('escolhendo', n > 0);
  $('selecao').hidden = !n;
  $('sel-texto').textContent = `${conta(n)} ${n === 1 ? 'selecionada' : 'selecionadas'}`;
  $('todas').hidden = !lista.length;
  $('todas').textContent = faltam ? (lista.length === 1 ? 'Selecionar' : `Selecionar as ${lista.length.toLocaleString('pt-BR')}`) : 'Desmarcar estas';
  for (const c of $('grade').children) c.querySelector('.escolher').checked = selecao.has(c.dataset.chave);
}
let montando = false;
async function baixarSelecao() {
  if (montando) return;
  montando = true;
  const formato = $('sel-formato').value, rotulo = $('sel-baixar').querySelector('span'), itens = [...selecao].map((k) => porChave.get(k)), usados = new Set();
  const tarefas = itens.flatMap((e) => (formato === 'ambos' ? ['svg', 'png'] : [formato === 'svg' && !e.svg ? 'png' : formato]).filter((f) => e[f]).map((f) => {
    let nome = `${e.id}.${f}`;
    if (usados.has(nome)) nome = `${e.id}-${e.categorias[0]}.${f}`;
    usados.add(nome);
    return { nome, caminho: e[f] };
  }));
  const prontos = new Array(tarefas.length);
  let proxima = 0, feitas = 0;
  $('sel-baixar').disabled = true;
  try {
    await Promise.all(Array.from({ length: 8 }, async () => {
      while (proxima < tarefas.length) {
        const i = proxima++;
        prontos[i] = { nome: tarefas[i].nome, dados: new Uint8Array(await (await pegar(tarefas[i].caminho)).arrayBuffer()) };
        rotulo.textContent = `Preparando ${++feitas} de ${tarefas.length}`;
      }
    }));
    prontos.push({ nome: 'LEIA-ME.txt', dados: new TextEncoder().encode(`Logos do Brasil\n${REPO}\n\nCada marca pertence à sua empresa, e o uso segue as regras de cada dona.\nA fonte de cada logo está em dados/logos.json, no endereço acima.\n`) });
    const cats = new Set(itens.map((e) => e.categorias[0]));
    salvar(criarZip(prontos), `logos-brasil-${cats.size === 1 ? [...cats][0] : itens.length}.zip`);
    recado(`ZIP pronto com ${tarefas.length} ${tarefas.length === 1 ? 'arquivo' : 'arquivos'}`);
  } catch (erro) {
    console.error(erro);
    recado('Não consegui baixar todas. Confira a internet e tente de novo.');
  } finally {
    montando = false;
    $('sel-baixar').disabled = false;
    rotulo.textContent = 'Baixar ZIP';
  }
}

/* Ficha da logo */
function linhasCodigos(e) {
  const l = [];
  if (e.compe) l.push(['Código do banco', e.compe.join(', ')]);
  if (e.ispb) l.push(['ISPB', e.ispb.length > 4 ? `${e.ispb.slice(0, 3).join(', ')} e mais ${e.ispb.length - 3}` : e.ispb.join(', ')]);
  l.push(['Nome do arquivo', e.id]);
  return l.flatMap(([t, d]) => [el('dt', { textContent: t }), el('dd', { textContent: d })]);
}
function notas(e) {
  const troca = e.substituida_por && logos.find((l) => l.id === e.substituida_por);
  return [
    troca && `Esta é a marca anterior. A atual é ${troca.nome}.`,
    e.fundo_escuro && 'As letras são claras: use sobre fundo escuro.',
    e.baixa_resolucao && 'Só foi encontrada em imagem pequena.',
    e.vetorizado && 'O SVG foi traçado a partir de uma imagem.',
    !e.svg && 'Só existe em PNG, com 256 px.',
  ].filter(Boolean).join(' ');
}
function preencherFicha(e) {
  aberta = e.chave;
  $('f-img').src = arquivo(e.svg ?? e.png);
  $('f-img').alt = `Logo ${e.nome}`;
  fundo(e.fundo_escuro ? 'escuro' : 'claro');
  $('f-nome').textContent = e.nome;
  $('f-cats').replaceChildren(...e.categorias.map((c) => { const b = el('button', { type: 'button', textContent: titulos[c] }); b.onclick = () => { fechar(); mudar({ cat: c, q: '' }); }; return b; }));
  $('f-nota').textContent = notas(e);
  $('f-nota').hidden = !$('f-nota').textContent;
  $('f-svg').hidden = !e.svg;
  if (e.svg) Object.assign($('f-svg'), { href: arquivo(e.svg), download: `${e.id}.svg` });
  for (const o of $('f-tam').options) o.hidden = o.disabled = !e.svg && o.value !== '256';
  if (!e.svg) $('f-tam').value = '256';
  document.querySelector('[data-copiar=svg]').hidden = !e.svg;
  $('f-codigos').replaceChildren(...linhasCodigos(e));
  $('f-fonte').hidden = !e.fonte;
  if (e.fonte) $('f-fonte').href = e.fonte;
  $('f-erro').href = `${REPO}/issues/new?title=${encodeURIComponent(`Erro na logo: ${e.nome}`)}&body=${encodeURIComponent(`Logo: ${e.chave}\n\nO que está errado:\n`)}`;
  const i = lista.findIndex((l) => l.chave === e.chave);
  $('f-antes').disabled = i <= 0;
  $('f-depois').disabled = i < 0 || i >= lista.length - 1;
}
function fundo(nome) {
  $('f-palco').dataset.fundo = nome;
  for (const b of document.querySelectorAll('.f-fundos button')) b.setAttribute('aria-pressed', String(b.dataset.fundo === nome));
}
function abrir(chave, modo = 'pushState') {
  const e = porChave.get(chave);
  if (!e) return;
  preencherFicha(e);
  if (modo) enderecar(modo);
  if (!$('ficha').open) $('ficha').showModal();
}
function fechar() { if ($('ficha').open) $('ficha').close(); }
function vizinha(passo) {
  const e = lista[lista.findIndex((l) => l.chave === aberta) + passo];
  if (e) abrir(e.chave, 'replaceState');
}

/* Tema */
function tema() {
  const escuro = document.documentElement.dataset.tema ? document.documentElement.dataset.tema === 'escuro' : matchMedia('(prefers-color-scheme: dark)').matches;
  $('tema').setAttribute('aria-label', escuro ? 'Usar tema claro' : 'Usar tema escuro');
  $('tema').querySelector('use').setAttribute('href', escuro ? '#i-sol' : '#i-lua');
  return escuro;
}

function ligar() {
  let espera;
  $('busca').oninput = (ev) => { clearTimeout(espera); espera = setTimeout(() => mudar({ q: ev.target.value }), 90); };
  $('busca').form.onsubmit = (ev) => { ev.preventDefault(); clearTimeout(espera); mudar({ q: $('busca').value }); $('busca').blur(); };
  $('so-svg').onchange = (ev) => mudar({ svg: ev.target.checked }, { rolar: false });
  $('grade').addEventListener('click', (ev) => { const b = ev.target.closest('.abrir'); if (b) abrir(b.closest('.card').dataset.chave); });
  $('grade').addEventListener('change', (ev) => {
    if (!ev.target.matches('.escolher')) return;
    selecao[ev.target.checked ? 'add' : 'delete'](ev.target.closest('.card').dataset.chave);
    atualizarSelecao();
  });
  $('todas').onclick = () => {
    const faltam = lista.some((e) => !selecao.has(e.chave));
    for (const e of lista) selecao[faltam ? 'add' : 'delete'](e.chave);
    atualizarSelecao();
  };
  $('sel-limpar').onclick = () => { selecao.clear(); atualizarSelecao(); };
  $('sel-baixar').onclick = baixarSelecao;
  $('sel-formato').value = guardado('formato') ?? 'svg';
  if (!$('sel-formato').value) $('sel-formato').value = 'svg';
  $('sel-formato').onchange = (ev) => guardar('formato', ev.target.value);

  $('f-fechar').onclick = fechar;
  $('f-antes').onclick = () => vizinha(-1);
  $('f-depois').onclick = () => vizinha(1);
  $('ficha').onclick = (ev) => { if (ev.target === $('ficha')) fechar(); };
  $('ficha').onclose = () => { aberta = null; enderecar(); };
  $('ficha').onkeydown = (ev) => { if (ev.target.matches('select')) return; if (ev.key === 'ArrowLeft') vizinha(-1); if (ev.key === 'ArrowRight') vizinha(1); };
  document.querySelector('.f-fundos').onclick = (ev) => { if (ev.target.dataset.fundo) fundo(ev.target.dataset.fundo); };
  $('f-png').onclick = async () => {
    const e = porChave.get(aberta), lado = +$('f-tam').value;
    try { salvar(await pngDe(e, lado), lado === 256 ? `${e.id}.png` : `${e.id}-${lado}.png`); } catch (erro) { console.error(erro); recado('Não consegui gerar o PNG neste tamanho.'); }
  };
  document.querySelector('.f-copiar').onclick = async (ev) => {
    const tipo = ev.target.dataset.copiar;
    if (!tipo) return;
    try { recado(await COPIAR[tipo](porChave.get(aberta))); } catch (erro) { console.error(erro); recado('O navegador não deixou copiar. Use o botão de baixar.'); }
  };

  $('tema').onclick = () => { const t = tema() ? 'claro' : 'escuro'; document.documentElement.dataset.tema = t; guardar('tema', t); tema(); };
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', tema);
  document.addEventListener('keydown', (ev) => {
    if (ev.key === '/' && !ev.ctrlKey && !ev.metaKey && !$('ficha').open && !ev.target.matches('input:not([type=checkbox]), select')) { ev.preventDefault(); $('busca').focus(); $('busca').select(); }
    if (ev.key === 'Escape' && document.activeElement === $('busca') && $('busca').value) { ev.preventDefault(); mudar({ q: '' }); }
  });
  addEventListener('popstate', () => {
    lerEndereco();
    const chave = decodeURIComponent(location.hash.slice(1));
    desenhar();
    if (porChave.has(chave)) abrir(chave, null); else if ($('ficha').open) { aberta = null; $('ficha').close(); }
  });
  new IntersectionObserver((v) => { if (v[0].isIntersecting) maisCards(); }, { rootMargin: '900px' }).observe($('fim'));
}

// A lista de instituições é grande e só serve para a busca: entra depois das logos.
async function carregarInstituicoes() {
  try {
    const l = await (await pegar('dados/instituicoes.json')).json();
    instituicoes = l.filter((i) => i.logo).map((i) => { const n = limpa(i.nome); return { ...i, _palavras: n.split(' '), _junto: n.replace(/ /g, '') }; });
    if (estado.q) desenhar();
  } catch (erro) { console.error(erro); }
}

try {
  const [dados, categorias] = await Promise.all(['dados/logos.json', 'dados/categorias.json'].map((c) => pegar(c).then((r) => r.json())));
  logos = dados.map(preparar).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  porChave = new Map(logos.map((e) => [e.chave, e]));
  titulos = Object.fromEntries(categorias.map((c) => [c.id, c.titulo]));
  montarCategorias(categorias);
  tema();
  lerEndereco();
  ligar();
  desenhar();
  abrir(decodeURIComponent(location.hash.slice(1)), null);
  carregarInstituicoes();
} catch (erro) {
  console.error(erro);
  $('aviso').hidden = false;
  $('aviso').replaceChildren(el('p', { className: 'aviso-titulo', textContent: 'As logos não carregaram' }), el('p', { textContent: 'Confira a internet e abra a página de novo.' }));
}
