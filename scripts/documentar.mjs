// Atualiza LOGO_UPDATE_REPORT.md, as tabelas do README.md e dados/categorias.json a partir da pasta dados/.
import fs from 'node:fs';
import { ALIASES, TITULOS, abs, catalogo, lerJson, daCategoria, naPasta } from './comum.mjs';

const SITUACOES = {
  ATUALIZADA: 'A arte foi trocada pela atual, ou a logo é nova no pacote. Veio de um canal da própria marca, menos a Face Card, explicada na linha dela.',
  'JÁ ESTAVA ATUALIZADA': 'A arte confere com um canal da própria marca. Só mudou o enquadramento.',
  PADRONIZADA: 'Só mudou o enquadramento. É uma versão anterior mantida por compatibilidade, uma variação ou um símbolo sem dono.',
  'PENDENTE DE VERIFICAÇÃO': 'Não foi possível confirmar, ou a marca mudou e falta um arquivo adequado. A arte foi mantida. Nas logos novas, a coluna de pendência diz o que falta confirmar.',
  'NÃO ENCONTRADA': 'O site da marca não respondeu. A arte foi mantida.',
};
const cat = catalogo();
const ver = lerJson('dados/verificacao.json');
const proc = Object.fromEntries(lerJson('dados/padronizacao.json').map((l) => [l.logo, l]));
const opcoes = lerJson('fontes/opcoes.json', {});
const antigos = new Set(fs.readFileSync(abs('dados/caminhos-publicos.txt'), 'utf8').split('\n').filter(Boolean));
// Endereço público que a logo já tinha: o atual ou, se ela mudou de pasta, o anterior.
const enderecoAntigo = (a) => (antigos.has(a) ? a : Object.keys(ALIASES).find((k) => ALIASES[k] === a && antigos.has(k)));
const chave = (e) => `${e.categorias[0]}/${e.id}`;
const cel = (t) => t.replace(/\|/g, '\\|');
const data = (d) => d.split('-').reverse().join('/');
const link = (p) => `[${p.split('.').pop()}](./${p})`;

const linhas = Object.entries(TITULOS).map(([c, titulo]) => {
  const l = cat.filter((e) => e.categorias[0] === c).map((e) => {
    const v = ver[chave(e)], p = proc[chave(e)], arqs = [e.svg, e.png].filter(Boolean);
    const antes = arqs.map(enderecoAntigo).filter(Boolean);
    const mud = [v.alteracao, 'Padronizada em 256×256.', opcoes[e.id]?.remover_fundo_branco && 'Fundo branco retirado.'].filter(Boolean).join(' ');
    const pen = [v.pendencia, p.aviso && `Ficou menor que o padrão: ${p.aviso}.`].filter(Boolean).join(' ');
    return `| ${cel(e.nome)} | ${antes.length ? antes.map((a) => `\`${a.split('/').slice(1).join('/')}\``).join(' ') : 'não existia'} | ${arqs.map(link).join(' · ')} | ${v.fonte_oficial} | ${data(v.verificado_em)} | ${v.status} | ${cel(mud)} | ${cel(pen) || '—'} |`;
  });
  return `## ${titulo}\n\n| Empresa | Arquivo original | Arquivo atualizado | Fonte oficial consultada | Data da verificação | Status | Alterações | Pendências |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n${l.join('\n')}`;
});
const conta = (s) => cat.filter((e) => ver[chave(e)].status === s).length;
const novas = cat.filter((e) => !enderecoAntigo(e.png));
const intro = `# Relatório de atualização das logos

| Status | Logos | Significado |
| --- | --- | --- |
${Object.entries(SITUACOES).map(([s, d]) => `| ${s} | ${conta(s)} | ${d} |`).join('\n')}
| **Total** | **${cat.length}** | |

Todas as ${cat.length} logos foram padronizadas em 256×256, qualquer que seja o status. Antes eram ${cat.length - novas.length}; entraram ${novas.length} e nenhuma foi removida. As novas são: ${novas.map((e) => `\`${e.id}\``).join(', ')}.

A coluna "Fonte oficial consultada" mostra o endereço visitado. Nas logos pendentes ou não encontradas, ele não confirma a arte. Sites que recusam acesso automático não foram contornados.

Este arquivo é gerado por \`npm run documentar\`. Para corrigir uma linha, edite \`dados/verificacao.json\`.`;
fs.writeFileSync(abs('LOGO_UPDATE_REPORT.md'), `${intro}\n\n${linhas.join('\n\n')}\n`);

let md = fs.readFileSync(abs('README.md'), 'utf8');
for (const [c, titulo] of Object.entries(TITULOS)) {
  const l = daCategoria(cat, c);
  const codigo = c === 'bancos' || c === 'adquirentes';
  const tab = l.map((e) => {
    const obs = [e.baixa_resolucao && 'baixa resolução', e.fundo_escuro && 'para fundo escuro', e.substituida_por && `marca anterior, veja \`${e.substituida_por}\``].filter(Boolean).join('; ');
    return `| ${cel(e.nome)} | \`${e.id}\` | ${codigo ? `${e.compe?.join(', ') || '—'} | ` : ''}${[e.svg, e.png].filter(Boolean).map((p) => link(naPasta(p, c))).join(' · ')}${obs ? ` (${obs})` : ''} |`;
  });
  const i = md.indexOf(`\n## ${titulo}\n`), t = md.indexOf('\n| ---', i), a = md.indexOf('\n', t + 1) + 1;
  let b = a;
  while (md[b] === '|') b = md.indexOf('\n', b) + 1;
  if (i < 0 || t < 0) throw new Error(`Tabela de ${titulo} não encontrada no README.`);
  md = md.slice(0, a) + tab.join('\n') + '\n' + md.slice(b);
  // Marcas que também são desta categoria, mas têm a logo em outra seção.
  const outras = cat.filter((e) => e.categorias.indexOf(c) > 0).map((e) => e.nome).sort((x, y) => x.localeCompare(y, 'pt-BR'));
  md = md.replace(new RegExp(`(<!-- outras:${c} -->)(\\n[^\\n]+)?`), (_, m) => `${m}${outras.length ? `\nTambém fazem parte, com a logo em outra seção: ${outras.join(', ')}.` : ''}`);
  md = md.replace(new RegExp(`(\\| \\[${titulo}\\]\\([^)]*\\) \\| )\\d+`), `$1${l.length}`);
}
fs.writeFileSync(abs('README.md'), md);
// Nomes das categorias, para o site e para quem usa os dados.
fs.writeFileSync(abs('dados/categorias.json'), `[\n${Object.entries(TITULOS).map(([id, titulo]) => `  ${JSON.stringify({ id, titulo })}`).join(',\n')}\n]\n`);
console.log(`Relatório e README atualizados: ${cat.length} logos.`);
