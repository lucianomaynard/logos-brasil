<h1 align="center">Logos de Bancos, Fintechs, Cooperativas, Bandeiras, Vouchers, Adquirentes, Subadquirentes, Carteiras Digitais, Cripto, Recargas e Operadoras do Brasil</h1>

<p align="center">
  905 logos organizadas por categoria, todas em 256×256, com fundo transparente e nomes fáceis de achar.
</p>

<p align="center">
  <img src="./previa/capa.png" alt="Logos de bancos, fintechs, cooperativas, bandeiras, vouchers, adquirentes, subadquirentes, carteiras digitais, meios de pagamento, criptomoedas, recargas e operadoras do Brasil" width="900">
</p>

<p align="center">
  <a href="https://lucianomaynard.github.io/logos-brasil/"><strong>Buscar e baixar no site</strong></a> · <a href="https://github.com/lucianomaynard/logos-brasil/archive/refs/heads/main.zip"><strong>Baixar tudo em ZIP</strong></a>
</p>

Checkout, maquininha, tela de recarga, lista de bancos para Pix, comparador de taxas, extrato: quase todo sistema brasileiro precisa dessas logos em algum momento. Aqui elas estão reunidas em um só lugar.

| Categoria | Logos | Pasta |
| --- | --- | --- |
| [Bancos e instituições](#bancos-e-instituições) | 142 | [`logos/bancos`](./logos/bancos) |
| [Instituições de pagamento](#instituições-de-pagamento) | 102 | [`logos/instituicoes-de-pagamento`](./logos/instituicoes-de-pagamento) |
| [Sociedades de crédito direto](#sociedades-de-crédito-direto) | 89 | [`logos/credito-direto`](./logos/credito-direto) |
| [Financeiras](#financeiras) | 44 | [`logos/financeiras`](./logos/financeiras) |
| [Cooperativas de crédito](#cooperativas-de-crédito) | 175 | [`logos/cooperativas`](./logos/cooperativas) |
| [Microcrédito / OSCIP](#microcrédito--oscip) | 5 | [`logos/microcredito-oscip`](./logos/microcredito-oscip) |
| [Microcrédito / Outras](#microcrédito--outras) | 9 | [`logos/microcredito`](./logos/microcredito) |
| [Empréstimo entre pessoas](#empréstimo-entre-pessoas) | 8 | [`logos/emprestimo-entre-pessoas`](./logos/emprestimo-entre-pessoas) |
| [OSCIP](#oscip) | 7 | [`logos/oscip`](./logos/oscip) |
| [Bandeiras de cartão](#bandeiras-de-cartão) | 28 | [`logos/bandeiras`](./logos/bandeiras) |
| [Vouchers e benefícios](#vouchers-e-benefícios) | 91 | [`logos/vouchers`](./logos/vouchers) |
| [Adquirentes](#adquirentes) | 38 | [`logos/adquirentes`](./logos/adquirentes) |
| [Subadquirentes](#subadquirentes) | 156 | [`logos/subadquirentes`](./logos/subadquirentes) |
| [Carteiras digitais](#carteiras-digitais) | 22 | [`logos/carteiras-digitais`](./logos/carteiras-digitais) |
| [Meios de pagamento](#meios-de-pagamento) | 7 | [`logos/meios-de-pagamento`](./logos/meios-de-pagamento) |
| [Criptomoedas](#criptomoedas) | 5 | [`logos/cripto`](./logos/cripto) |
| [Recargas e serviços digitais](#recargas-e-serviços-digitais) | 15 | [`logos/recargas`](./logos/recargas) |
| [Operadoras](#operadoras) | 8 | [`logos/operadoras`](./logos/operadoras) |

Algumas marcas aparecem em mais de uma categoria, como PicPay e Mercado Pago. No total elas contam uma vez só.

Todas têm **PNG**, e 456 delas também têm **SVG**, que fica nítido em qualquer tamanho. Dessas, 65 foram vetorizadas a partir de uma imagem: são traçados fiéis, não os arquivos originais das marcas, e estão marcadas com `"vetorizado": true` em [`dados/logos.json`](./dados/logos.json).

Outras 41 só foram encontradas em imagens pequenas e aparecem nas tabelas como "baixa resolução". Se você tiver o arquivo original de alguma, [envie para cá](#como-contribuir).

O [relatório de atualização](./LOGO_UPDATE_REPORT.md) mostra, marca por marca, a fonte consultada, a data e o que ainda falta confirmar.

## Como usar

### Pelo site

Em [lucianomaynard.github.io/logos-brasil](https://lucianomaynard.github.io/logos-brasil/) você busca por nome, código do banco, CNPJ ou razão social e baixa na hora, em SVG ou PNG de até 2048 px. Também dá para marcar várias logos e baixar um ZIP só com elas, copiar a imagem ou o código e ver como fica em fundo claro ou escuro.

O endereço guarda a busca, então dá para mandar o link pronto: [`?cat=bandeiras`](https://lucianomaynard.github.io/logos-brasil/?cat=bandeiras), [`?q=341`](https://lucianomaynard.github.io/logos-brasil/?q=341).

### Direto da internet, sem baixar nada

```html
<img src="https://cdn.jsdelivr.net/gh/lucianomaynard/logos-brasil@main/logos/bandeiras/visa.svg" alt="Visa" width="64" height="64">
<img src="https://cdn.jsdelivr.net/gh/lucianomaynard/logos-brasil@main/logos/bancos/nubank.svg" alt="Nubank" width="64" height="64">
```

O endereço é sempre `logos/<categoria>/<id>.<svg ou png>`. O `id` está nas tabelas abaixo.

### Pelo ISPB ou código do banco

O arquivo [`dados/logos.json`](./dados/logos.json) liga cada logo aos códigos das instituições: são 1.205 ISPBs, incluindo as cooperativas que usam a logo do próprio sistema, como Sicoob e Sicredi.

```js
const BASE = 'https://cdn.jsdelivr.net/gh/lucianomaynard/logos-brasil@main';
const logos = await fetch(`${BASE}/dados/logos.json`).then((r) => r.json());

function logoDoBanco(codigo) {
  const item = logos.find((l) => l.ispb?.includes(codigo) || l.compe?.includes(codigo));
  return item ? `${BASE}/${item.svg ?? item.png}` : null;
}

logoDoBanco('260');      // Nubank, pelo COMPE
logoDoBanco('00000000'); // Banco do Brasil, pelo ISPB
```

### Pelo CNPJ, para as instituições do Banco Central

O arquivo [`dados/instituicoes.json`](./dados/instituicoes.json) traz as 1.199 instituições das listas do Banco Central de dezembro de 2026, por segmento, com CNPJ, cidade e a logo que cada uma usa. Os CNPJs têm só os 8 primeiros dígitos.

```js
const lista = await fetch(`${BASE}/dados/instituicoes.json`).then((r) => r.json());

const item = lista.find((i) => i.cnpj === '18236120'); // Nu Pagamentos
item.logo;    // "nubank"
item.arquivo; // "logos/bancos/nubank.svg"
```

São 1.095 com logo. As outras 104 têm `"logo": null` e o motivo no campo `pendencia`.

### Tamanhos

Todas as logos seguem o mesmo padrão, em SVG e PNG:

| Item | Medida |
| --- | --- |
| Canvas | 256×256 |
| Área útil máxima | 220×220 |
| Margem mínima | 18 px de cada lado |
| Fundo | transparente |
| Posição | centralizada, sem esticar nem cortar |

**Use sempre largura e altura iguais**, como 48×48 ou 96×96. Assim qualquer logo cabe no mesmo espaço da tela. As horizontais, como Visa e Elo, ocupam a largura toda e sobra espaço acima e abaixo.

Poucas logos em baixa resolução ficam menores que 220 px, para não borrar.

### Se você já usava este pacote

Os endereços continuam os mesmos, mas bandeiras, vouchers, meios de pagamento e operadoras eram 3:1 (720×240) e agora são quadradas. Troque medidas como `120×40` por medidas iguais, como `96×96`. Com largura e altura diferentes, o PNG fica esticado.

Para continuar com as imagens antigas, troque `@main` por `@0396839` no endereço:

```html
<img src="https://cdn.jsdelivr.net/gh/lucianomaynard/logos-brasil@0396839/logos/bandeiras/visa.svg" alt="Visa" width="120" height="40">
```

### Ver todas de uma vez

Baixe o pacote e abra `previa/index.html` no navegador. A página mostra todas as logos em fundo claro ou escuro, em SVG ou PNG, com busca.

## Bancos e instituições

<img src="./previa/bancos.png" alt="Logos de bancos e instituições financeiras" width="900">

Stone, PagBank, Mercado Pago e outras que também têm código de banco estão em [Adquirentes](#adquirentes).

<details>
<summary><strong>Ver a lista completa com os arquivos</strong></summary>

| Instituição | `id` | COMPE | Arquivos |
| --- | --- | --- | --- |
| 99Pay | `99pay` | 769, 810 | [svg](./logos/bancos/99pay.svg) · [png](./logos/bancos/99pay.png) |
| ABC Brasil | `abc-brasil` | 246 | [svg](./logos/bancos/abc-brasil.svg) · [png](./logos/bancos/abc-brasil.png) |
| Accredito | `accredito` | 406 | [svg](./logos/bancos/accredito.svg) · [png](./logos/bancos/accredito.png) |
| Agibank | `agibank` | 121 | [svg](./logos/bancos/agibank.svg) · [png](./logos/bancos/agibank.png) |
| Ágora | `agora` | 565 | [png](./logos/bancos/agora.png) |
| Ailos | `ailos` | 085 | [svg](./logos/bancos/ailos.svg) · [png](./logos/bancos/ailos.png) |
| Arbi | `arbi` | 213 | [svg](./logos/bancos/arbi.svg) · [png](./logos/bancos/arbi.png) |
| ASA | `asa` | 594 | [svg](./logos/bancos/asa.svg) · [png](./logos/bancos/asa.png) |
| Asaas | `asaas` | 461, 796 | [svg](./logos/bancos/asaas.svg) · [png](./logos/bancos/asaas.png) |
| Atacadão (Banco Carrefour) | `atacadao` | 368 | [svg](./logos/bancos/atacadao.svg) · [png](./logos/bancos/atacadao.png) |
| Avancard | `avancard` | 588 | [svg](./logos/bancos/avancard.svg) · [png](./logos/bancos/avancard.png) |
| Banco Alfa | `banco-alfa` | 025 | [svg](./logos/bancos/banco-alfa.svg) · [png](./logos/bancos/banco-alfa.png) |
| Banco Bari | `banco-bari` | 268, 330 | [png](./logos/bancos/banco-bari.png) |
| Banco Cargill | `banco-cargill` | 040 | [png](./logos/bancos/banco-cargill.png) |
| Banco da Amazônia | `banco-da-amazonia` | 003 | [svg](./logos/bancos/banco-da-amazonia.svg) · [png](./logos/bancos/banco-da-amazonia.png) |
| Banco de la Nación Argentina | `banco-de-la-nacion-argentina` | 300 | [svg](./logos/bancos/banco-de-la-nacion-argentina.svg) · [png](./logos/bancos/banco-de-la-nacion-argentina.png) |
| Banco do Brasil | `banco-do-brasil` | 001 | [svg](./logos/bancos/banco-do-brasil.svg) · [png](./logos/bancos/banco-do-brasil.png) |
| Banco do Nordeste | `banco-do-nordeste` | 004 | [svg](./logos/bancos/banco-do-nordeste.svg) · [png](./logos/bancos/banco-do-nordeste.png) |
| Banco Original | `banco-original` | 212 | [svg](./logos/bancos/banco-original.svg) · [png](./logos/bancos/banco-original.png) |
| Banco Pan | `banco-pan` | 555, 623 | [svg](./logos/bancos/banco-pan.svg) · [png](./logos/bancos/banco-pan.png) |
| Banco Paulista | `banco-paulista` | 611 | [png](./logos/bancos/banco-paulista.png) |
| Banco Ribeirão Preto | `banco-ribeirao-preto` | 741 | [svg](./logos/bancos/banco-ribeirao-preto.svg) · [png](./logos/bancos/banco-ribeirao-preto.png) |
| Banese | `banese` | 047 | [svg](./logos/bancos/banese.svg) · [png](./logos/bancos/banese.png) |
| Banestes | `banestes` | 021 | [svg](./logos/bancos/banestes.svg) · [png](./logos/bancos/banestes.png) |
| Bank of America | `bank-of-america` | 755 | [png](./logos/bancos/bank-of-america.png) |
| Banpará | `banpara` | 037 | [svg](./logos/bancos/banpara.svg) · [png](./logos/bancos/banpara.png) |
| Banrisul | `banrisul` | 041 | [svg](./logos/bancos/banrisul.svg) · [png](./logos/bancos/banrisul.png) |
| BMG | `bmg` | 233, 250, 318 | [svg](./logos/bancos/bmg.svg) · [png](./logos/bancos/bmg.png) |
| BMP | `bmp` | 274, 531 | [svg](./logos/bancos/bmp.svg) · [png](./logos/bancos/bmp.png) |
| BNDES | `bndes` | 007 | [svg](./logos/bancos/bndes.svg) · [png](./logos/bancos/bndes.png) |
| BNP Paribas | `bnp-paribas` | 752 | [svg](./logos/bancos/bnp-paribas.svg) · [png](./logos/bancos/bnp-paribas.png) |
| BNY Mellon | `bny-mellon` | 017 | [png](./logos/bancos/bny-mellon.png) |
| Bocom BBM | `bocom-bbm` | 107 | [png](./logos/bancos/bocom-bbm.png) |
| Bradesco | `bradesco` | 036, 063, 122, 237 | [svg](./logos/bancos/bradesco.svg) · [png](./logos/bancos/bradesco.png) |
| Bradesco Financiamentos | `bradesco-financiamentos` | 394 | [png](./logos/bancos/bradesco-financiamentos.png) |
| Brasil Card | `brasil-card` | — | [svg](./logos/bancos/brasil-card.svg) · [png](./logos/bancos/brasil-card.png) |
| BRB | `brb` | 070 | [svg](./logos/bancos/brb.svg) · [png](./logos/bancos/brb.png) |
| BS2 | `bs2` | 218 | [png](./logos/bancos/bs2.png) |
| BTG Pactual | `btg-pactual` | 208 | [svg](./logos/bancos/btg-pactual.svg) · [png](./logos/bancos/btg-pactual.png) |
| BV | `bv` | 413, 655 | [svg](./logos/bancos/bv.svg) · [png](./logos/bancos/bv.png) |
| C6 Bank | `c6-bank` | 336, 626 | [svg](./logos/bancos/c6-bank.svg) · [png](./logos/bancos/c6-bank.png) |
| Caixa | `caixa` | 104 | [svg](./logos/bancos/caixa.svg) · [png](./logos/bancos/caixa.png) |
| Casas Bahia Pay | `casas-bahia-pay` | 675 | [svg](./logos/bancos/casas-bahia-pay.svg) · [png](./logos/bancos/casas-bahia-pay.png) |
| Celcoin | `celcoin` | 509, 668 | [svg](./logos/bancos/celcoin.svg) · [png](./logos/bancos/celcoin.png) |
| Citibank | `citibank` | 477, 745 | [svg](./logos/bancos/citibank.svg) · [png](./logos/bancos/citibank.png) |
| ContaAzul | `contaazul` | 775 | [png](./logos/bancos/contaazul.png) |
| Cora | `cora` | 403 | [svg](./logos/bancos/cora.svg) · [png](./logos/bancos/cora.png) |
| Crédit Agricole | `credit-agricole` | 222 | [png](./logos/bancos/credit-agricole.png) |
| CredSystem | `credsystem` | 428 | [svg](./logos/bancos/credsystem.svg) · [png](./logos/bancos/credsystem.png) |
| Crefisa | `crefisa` | 069 | [svg](./logos/bancos/crefisa.svg) · [png](./logos/bancos/crefisa.png) |
| Cresol | `cresol` | 133 | [svg](./logos/bancos/cresol.svg) · [png](./logos/bancos/cresol.png) |
| Daycoval | `daycoval` | 707 | [svg](./logos/bancos/daycoval.svg) · [png](./logos/bancos/daycoval.png) |
| Delfinance | `delfinance` | 435 | [svg](./logos/bancos/delfinance.svg) · [png](./logos/bancos/delfinance.png) |
| Delfinance (cinza, fundo escuro) | `delfinance-cinza` | — | [svg](./logos/bancos/delfinance-cinza.svg) · [png](./logos/bancos/delfinance-cinza.png) (para fundo escuro) |
| Delfinance (fundo escuro) | `delfinance-fundo-escuro` | — | [png](./logos/bancos/delfinance-fundo-escuro.png) (para fundo escuro) |
| Deutsche Bank | `deutsche-bank` | 487 | [png](./logos/bancos/deutsche-bank.png) |
| Digimais | `digimais` | 654 | [svg](./logos/bancos/digimais.svg) · [png](./logos/bancos/digimais.png) |
| Digio | `digio` | 335 | [svg](./logos/bancos/digio.svg) · [png](./logos/bancos/digio.png) |
| dLocal | `dlocal` | 803 | [svg](./logos/bancos/dlocal.svg) · [png](./logos/bancos/dlocal.png) |
| Dock | `dock` | 301 | [svg](./logos/bancos/dock.svg) · [png](./logos/bancos/dock.png) |
| EBANX | `ebanx` | 383 | [svg](./logos/bancos/ebanx.svg) · [png](./logos/bancos/ebanx.png) |
| Ebury | `ebury` | 144 | [png](./logos/bancos/ebury.png) |
| Efí | `efi` | 364, 507 | [svg](./logos/bancos/efi.svg) · [png](./logos/bancos/efi.png) |
| Ewally | `ewally` | 534 | [png](./logos/bancos/ewally.png) |
| Fator | `fator` | 265 | [png](./logos/bancos/fator.png) |
| FGC | `fgc` | 541 | [svg](./logos/bancos/fgc.svg) · [png](./logos/bancos/fgc.png) |
| Fibra | `fibra` | 224 | [png](./logos/bancos/fibra.png) |
| FITS | `fits` | 450 | [svg](./logos/bancos/fits.svg) · [png](./logos/bancos/fits.png) |
| Galapagos Capital | `galapagos-capital` | 292 | [png](./logos/bancos/galapagos-capital.png) |
| Genial | `genial` | 125 | [svg](./logos/bancos/genial.svg) · [png](./logos/bancos/genial.png) |
| GifttyPay (Acesso) | `gifttypay` | 332 | [svg](./logos/bancos/gifttypay.svg) · [png](./logos/bancos/gifttypay.png) |
| Goldman Sachs | `goldman-sachs` | 064 | [png](./logos/bancos/goldman-sachs.png) |
| Guanabara | `guanabara` | 612 | [svg](./logos/bancos/guanabara.svg) · [png](./logos/bancos/guanabara.png) |
| HSBC | `hsbc` | 269 | [svg](./logos/bancos/hsbc.svg) · [png](./logos/bancos/hsbc.png) |
| iFood Pago | `ifood-pago` | 595 | [svg](./logos/bancos/ifood-pago.svg) · [png](./logos/bancos/ifood-pago.png) |
| Inter | `inter` | 077 | [svg](./logos/bancos/inter.svg) · [png](./logos/bancos/inter.png) |
| Intex Bank | `intex-bank` | 143 | [png](./logos/bancos/intex-bank.png) |
| Itaú | `itau` | 341, 479 | [svg](./logos/bancos/itau.svg) · [png](./logos/bancos/itau.png) |
| iugu | `iugu` | 401 | [svg](./logos/bancos/iugu.svg) · [png](./logos/bancos/iugu.png) |
| J.P. Morgan | `jp-morgan` | 376, 488 | [png](./logos/bancos/jp-morgan.png) |
| John Deere | `john-deere` | 217 | [png](./logos/bancos/john-deere.png) |
| Kiwify | `kiwify` | 773 | [svg](./logos/bancos/kiwify.svg) · [png](./logos/bancos/kiwify.png) |
| Lecca | `lecca` | 105 | [png](./logos/bancos/lecca.png) |
| Listo | `listo` | 397 | [svg](./logos/bancos/listo.svg) · [png](./logos/bancos/listo.png) |
| MagaluPay | `magalupay` | 396, 793 | [svg](./logos/bancos/magalupay.svg) · [png](./logos/bancos/magalupay.png) |
| Max | `max` | 790 | [svg](./logos/bancos/max.svg) · [png](./logos/bancos/max.png) |
| Mercado Bitcoin | `mercado-bitcoin` | 576 | [svg](./logos/bancos/mercado-bitcoin.svg) · [png](./logos/bancos/mercado-bitcoin.png) |
| Mercantil | `mercantil` | 389, 567 | [svg](./logos/bancos/mercantil.svg) · [png](./logos/bancos/mercantil.png) |
| Mercedes-Benz | `mercedes-benz` | 381 | [png](./logos/bancos/mercedes-benz.png) |
| meutudo | `meutudo` | — | [svg](./logos/bancos/meutudo.svg) · [png](./logos/bancos/meutudo.png) |
| Midway | `midway` | 358 | [svg](./logos/bancos/midway.svg) · [png](./logos/bancos/midway.png) |
| Mizuho | `mizuho` | 370 | [png](./logos/bancos/mizuho.png) |
| Morgan Stanley | `morgan-stanley` | 066 | [png](./logos/bancos/morgan-stanley.png) |
| Neon | `neon` | 113, 426, 536 | [svg](./logos/bancos/neon.svg) · [png](./logos/bancos/neon.png) |
| NG.CASH | `ngcash` | 586 | [png](./logos/bancos/ngcash.png) |
| Nubank | `nubank` | 140, 260, 386 | [svg](./logos/bancos/nubank.svg) · [png](./logos/bancos/nubank.png) |
| Oliveira Trust | `oliveira-trust` | 111 | [png](./logos/bancos/oliveira-trust.png) |
| Omni | `omni` | 613 | [png](./logos/bancos/omni.png) |
| Ouribank | `ouribank` | 712 | [png](./logos/bancos/ouribank.png) |
| PagueVeloz | `pagueveloz` | 517 | [svg](./logos/bancos/pagueveloz.svg) · [png](./logos/bancos/pagueveloz.png) |
| Paraná Banco | `parana-banco` | 254 | [png](./logos/bancos/parana-banco.png) |
| Parati (meutudo) | `parati` | 326 | [svg](./logos/bancos/parati.svg) · [png](./logos/bancos/parati.png) (marca anterior, veja `meutudo`) |
| Pefisa | `pefisa` | 174 | [svg](./logos/bancos/pefisa.svg) · [png](./logos/bancos/pefisa.png) |
| PicPay | `picpay` | 079, 380, 469 | [svg](./logos/bancos/picpay.svg) · [png](./logos/bancos/picpay.png) |
| PinBank | `pinbank` | — | [png](./logos/bancos/pinbank.png) (marca anterior, veja `pinfinance`) |
| Pine | `pine` | 643 | [svg](./logos/bancos/pine.svg) · [png](./logos/bancos/pine.png) |
| Planner | `planner` | 100, 410 | [png](./logos/bancos/planner.png) |
| QI Tech | `qi-tech` | 329, 363 | [svg](./logos/bancos/qi-tech.svg) · [png](./logos/bancos/qi-tech.png) |
| QQPag (Verdecard) | `qqpag` | — | [svg](./logos/bancos/qqpag.svg) · [png](./logos/bancos/qqpag.png) |
| Realize | `realize` | 374 | [svg](./logos/bancos/realize.svg) · [png](./logos/bancos/realize.png) |
| RecargaPay | `recargapay` | — | [svg](./logos/bancos/recargapay.svg) · [png](./logos/bancos/recargapay.png) |
| Rendimento | `rendimento` | 633, 808 | [svg](./logos/bancos/rendimento.svg) · [png](./logos/bancos/rendimento.png) |
| Revolut | `revolut` | 620 | [svg](./logos/bancos/revolut.svg) · [png](./logos/bancos/revolut.png) |
| Rodobens | `rodobens` | 120 | [png](./logos/bancos/rodobens.png) |
| Safra | `safra` | 074, 422 | [svg](./logos/bancos/safra.svg) · [png](./logos/bancos/safra.png) |
| Santander | `santander` | 033, 352 | [svg](./logos/bancos/santander.svg) · [png](./logos/bancos/santander.png) |
| Sefer | `sefer` | 407 | [svg](./logos/bancos/sefer.svg) · [png](./logos/bancos/sefer.png) |
| Semear | `semear` | 743 | [svg](./logos/bancos/semear.svg) · [png](./logos/bancos/semear.png) |
| Senff | `senff` | 276 | [png](./logos/bancos/senff.png) |
| Shopee (Monee) | `shopee` | — | [svg](./logos/bancos/shopee.svg) · [png](./logos/bancos/shopee.png) |
| Sicoob | `sicoob` | 016, 756 | [svg](./logos/bancos/sicoob.svg) · [png](./logos/bancos/sicoob.png) |
| Sicredi | `sicredi` | 748 | [svg](./logos/bancos/sicredi.svg) · [png](./logos/bancos/sicredi.png) |
| Sisprime | `sisprime` | 084 | [svg](./logos/bancos/sisprime.svg) · [png](./logos/bancos/sisprime.png) |
| Social Bank | `social-bank` | 412 | [png](./logos/bancos/social-bank.png) |
| Sofisa | `sofisa` | 637 | [svg](./logos/bancos/sofisa.svg) · [png](./logos/bancos/sofisa.png) |
| Stark Bank | `stark-bank` | 462, 665 | [png](./logos/bancos/stark-bank.png) |
| State Street | `state-street` | 014 | [png](./logos/bancos/state-street.png) |
| StoneX | `stonex` | 554 | [svg](./logos/bancos/stonex.svg) · [png](./logos/bancos/stonex.png) |
| Swap | `swap` | 783 | [svg](./logos/bancos/swap.svg) · [png](./logos/bancos/swap.png) |
| Transfeera | `transfeera` | 593 | [svg](./logos/bancos/transfeera.svg) · [png](./logos/bancos/transfeera.png) |
| Tribanco | `tribanco` | 634 | [svg](./logos/bancos/tribanco.svg) · [png](./logos/bancos/tribanco.png) |
| UBS | `ubs` | 011, 015, 129, 505 | [png](./logos/bancos/ubs.png) |
| Unicred | `unicred` | 136 | [svg](./logos/bancos/unicred.svg) · [png](./logos/bancos/unicred.png) |
| Volkswagen | `volkswagen` | 393 | [png](./logos/bancos/volkswagen.png) |
| Vórtx | `vortx` | 310 | [png](./logos/bancos/vortx.png) |
| Vuepay | `vuepay` | 763 | [png](./logos/bancos/vuepay.png) |
| Warren | `warren` | 101 | [png](./logos/bancos/warren.png) |
| Western Union | `western-union` | 119 | [svg](./logos/bancos/western-union.svg) · [png](./logos/bancos/western-union.png) |
| Wise | `wise` | — | [svg](./logos/bancos/wise.svg) · [png](./logos/bancos/wise.png) |
| Woovi | `woovi` | 694 | [png](./logos/bancos/woovi.png) |
| XP | `xp` | 102, 348 | [svg](./logos/bancos/xp.svg) · [png](./logos/bancos/xp.png) |
| Yamaha | `yamaha` | 475 | [svg](./logos/bancos/yamaha.svg) · [png](./logos/bancos/yamaha.png) |

</details>

## Instituições de pagamento

<img src="./previa/instituicoes-de-pagamento.png" alt="Logos de instituições de pagamento" width="900">

Empresas que mantêm contas de pagamento, emitem cartões ou moeda eletrônica, credenciam lojistas ou iniciam pagamentos, com autorização do Banco Central.

<!-- outras:instituicoes-de-pagamento -->
Também fazem parte, com a logo em outra seção: 99Pay, Adyen, Afinz, Asaas, AstroPay, Avancard, Beeteller, Belluno Pagamentos, Blu, Bolt, Brasil Card, Brasil Cash, BS2 Payments (antiga Adiq), Caixa, Caju, Calcard, Cappta, Cartwave, Casas Bahia Pay, Celcoin, Checkout.com, Cielo, ContaAzul, Coopercred, Credishop, CredSystem, dLocal, Dock, EBANX, Efí, Ewally, FITS, Flash, Getnet, GifttyPay (Acesso), Google Pay, iFood Pago, InfinitePay, Inter Pag (antiga Granito), iugu, Kiwify, Kredit Pagamentos, Listo, MagaluPay, Max, Mercado Bitcoin, Mercado Pago, Mr Pay, Mulvi Pay (Banese), Neon, NG.CASH, Nubank, Nuvei, Pag.aí, Pagare, PagBank, PagBrasil, Pagsmile, PagueVeloz, PayPal, PicPay, Pinfinance (antigo Pinbank), PinPag, Pluxee, QQPag (Verdecard), RecargaPay, Rede, Redeflex, Rendimento Pay, Senff, Shopee (Monee), Stark Bank, Stone, Stripe, SumUp, Swap, Swile, Transfeera, Unlimit, Vale Card, Vero (Banrisul), Vindi (Yapay), Visa, Volus, Vuepay, Wise, Woovi, Worldpay.

<details>
<summary><strong>Ver a lista completa com os arquivos</strong></summary>

| Instituição | `id` | Arquivos |
| --- | --- | --- |
| 3XPay | `3xpay` | [svg](./logos/instituicoes-de-pagamento/3xpay.svg) · [png](./logos/instituicoes-de-pagamento/3xpay.png) |
| 8bpay | `8bpay` | [png](./logos/instituicoes-de-pagamento/8bpay.png) |
| A27 Pagamentos | `a27-pagamentos` | [png](./logos/instituicoes-de-pagamento/a27-pagamentos.png) (baixa resolução) |
| Accesstage | `accesstage` | [png](./logos/instituicoes-de-pagamento/accesstage.png) |
| Airwallex | `airwallex` | [svg](./logos/instituicoes-de-pagamento/airwallex.svg) · [png](./logos/instituicoes-de-pagamento/airwallex.png) |
| Antom | `antom` | [png](./logos/instituicoes-de-pagamento/antom.png) |
| Aproms Net | `aproms` | [svg](./logos/instituicoes-de-pagamento/aproms.svg) · [png](./logos/instituicoes-de-pagamento/aproms.png) |
| Aptare | `aptare` | [png](./logos/instituicoes-de-pagamento/aptare.png) (para fundo escuro) |
| ApusDigital | `apusdigital` | [svg](./logos/instituicoes-de-pagamento/apusdigital.svg) · [png](./logos/instituicoes-de-pagamento/apusdigital.png) |
| ARQ | `arq` | [svg](./logos/instituicoes-de-pagamento/arq.svg) · [png](./logos/instituicoes-de-pagamento/arq.png) (para fundo escuro) |
| AstraPay | `astrapay` | [png](./logos/instituicoes-de-pagamento/astrapay.png) |
| Attrus | `attrus` | [svg](./logos/instituicoes-de-pagamento/attrus.svg) · [png](./logos/instituicoes-de-pagamento/attrus.png) |
| B3 | `b3` | [png](./logos/instituicoes-de-pagamento/b3.png) |
| Belvo | `belvo` | [svg](./logos/instituicoes-de-pagamento/belvo.svg) · [png](./logos/instituicoes-de-pagamento/belvo.png) |
| Bipa | `bipa` | [svg](./logos/instituicoes-de-pagamento/bipa.svg) · [png](./logos/instituicoes-de-pagamento/bipa.png) |
| Bitso | `bitso` | [svg](./logos/instituicoes-de-pagamento/bitso.svg) · [png](./logos/instituicoes-de-pagamento/bitso.png) |
| Bitz | `bitz` | [svg](./logos/instituicoes-de-pagamento/bitz.svg) · [png](./logos/instituicoes-de-pagamento/bitz.png) |
| Biz | `biz` | [svg](./logos/instituicoes-de-pagamento/biz.svg) · [png](./logos/instituicoes-de-pagamento/biz.png) |
| Boku | `boku` | [svg](./logos/instituicoes-de-pagamento/boku.svg) · [png](./logos/instituicoes-de-pagamento/boku.png) |
| BSN Digital | `bsn-digital` | [png](./logos/instituicoes-de-pagamento/bsn-digital.png) (para fundo escuro) |
| Bullla | `bullla` | [svg](./logos/instituicoes-de-pagamento/bullla.svg) · [png](./logos/instituicoes-de-pagamento/bullla.png) |
| Cactvs | `cactvs` | [png](./logos/instituicoes-de-pagamento/cactvs.png) |
| Capital 365 | `capital-365` | [png](./logos/instituicoes-de-pagamento/capital-365.png) |
| Cartão Tenda | `cartao-tenda` | [svg](./logos/instituicoes-de-pagamento/cartao-tenda.svg) · [png](./logos/instituicoes-de-pagamento/cartao-tenda.png) (para fundo escuro) |
| Clara | `clara` | [png](./logos/instituicoes-de-pagamento/clara.png) (baixa resolução; para fundo escuro) |
| Conpay | `conpay` | [svg](./logos/instituicoes-de-pagamento/conpay.svg) · [png](./logos/instituicoes-de-pagamento/conpay.png) |
| Crypto.com | `crypto-com` | [svg](./logos/instituicoes-de-pagamento/crypto-com.svg) · [png](./logos/instituicoes-de-pagamento/crypto-com.png) |
| CSU Digital | `csu-digital` | [svg](./logos/instituicoes-de-pagamento/csu-digital.svg) · [png](./logos/instituicoes-de-pagamento/csu-digital.png) |
| Cumbuca | `cumbuca` | [svg](./logos/instituicoes-de-pagamento/cumbuca.svg) · [png](./logos/instituicoes-de-pagamento/cumbuca.png) |
| Delend | `delend` | [svg](./logos/instituicoes-de-pagamento/delend.svg) · [png](./logos/instituicoes-de-pagamento/delend.png) |
| e-Frete | `e-frete` | [svg](./logos/instituicoes-de-pagamento/e-frete.svg) · [png](./logos/instituicoes-de-pagamento/e-frete.png) (para fundo escuro) |
| Edenred Pay | `edenred-pay` | [png](./logos/instituicoes-de-pagamento/edenred-pay.png) |
| Efex | `efex` | [png](./logos/instituicoes-de-pagamento/efex.png) |
| Extratta | `extratta` | [svg](./logos/instituicoes-de-pagamento/extratta.svg) · [png](./logos/instituicoes-de-pagamento/extratta.png) |
| FFCred | `ffcred` | [png](./logos/instituicoes-de-pagamento/ffcred.png) |
| Finnet | `finnet` | [svg](./logos/instituicoes-de-pagamento/finnet.svg) · [png](./logos/instituicoes-de-pagamento/finnet.png) |
| Fiserv | `fiserv` | [svg](./logos/instituicoes-de-pagamento/fiserv.svg) · [png](./logos/instituicoes-de-pagamento/fiserv.png) |
| Fitmoby | `fitmoby` | [png](./logos/instituicoes-de-pagamento/fitmoby.png) |
| Flagship | `flagship` | [svg](./logos/instituicoes-de-pagamento/flagship.svg) · [png](./logos/instituicoes-de-pagamento/flagship.png) (para fundo escuro) |
| Fortrust | `fortrust` | [svg](./logos/instituicoes-de-pagamento/fortrust.svg) · [png](./logos/instituicoes-de-pagamento/fortrust.png) |
| Friday | `friday` | [png](./logos/instituicoes-de-pagamento/friday.png) (baixa resolução) |
| Giropay | `giropay` | [png](./logos/instituicoes-de-pagamento/giropay.png) |
| Gowd | `gowd` | [svg](./logos/instituicoes-de-pagamento/gowd.svg) · [png](./logos/instituicoes-de-pagamento/gowd.png) (para fundo escuro) |
| Hinova Pay | `hinova-pay` | [png](./logos/instituicoes-de-pagamento/hinova-pay.png) |
| Idea Maker | `idea-maker` | [svg](./logos/instituicoes-de-pagamento/idea-maker.svg) · [png](./logos/instituicoes-de-pagamento/idea-maker.png) |
| Infinia | `infinia` | [svg](./logos/instituicoes-de-pagamento/infinia.svg) · [png](./logos/instituicoes-de-pagamento/infinia.png) (para fundo escuro) |
| Iniciador | `iniciador` | [svg](./logos/instituicoes-de-pagamento/iniciador.svg) · [png](./logos/instituicoes-de-pagamento/iniciador.png) (para fundo escuro) |
| Inovanti | `inovanti` | [png](./logos/instituicoes-de-pagamento/inovanti.png) |
| Issuer | `issuer` | [png](./logos/instituicoes-de-pagamento/issuer.png) (para fundo escuro) |
| Klavi | `klavi` | [svg](./logos/instituicoes-de-pagamento/klavi.svg) · [png](./logos/instituicoes-de-pagamento/klavi.png) |
| La Finteca | `la-finteca` | [svg](./logos/instituicoes-de-pagamento/la-finteca.svg) · [png](./logos/instituicoes-de-pagamento/la-finteca.png) (para fundo escuro) |
| LB Pay | `lb-pay` | [png](./logos/instituicoes-de-pagamento/lb-pay.png) (para fundo escuro) |
| Lend | `lend` | [svg](./logos/instituicoes-de-pagamento/lend.svg) · [png](./logos/instituicoes-de-pagamento/lend.png) |
| Lina | `lina` | [png](./logos/instituicoes-de-pagamento/lina.png) |
| Localpayment | `localpayment` | [png](./logos/instituicoes-de-pagamento/localpayment.png) |
| MAG | `mag` | [svg](./logos/instituicoes-de-pagamento/mag.svg) · [png](./logos/instituicoes-de-pagamento/mag.png) (para fundo escuro) |
| Maps | `maps` | [svg](./logos/instituicoes-de-pagamento/maps.svg) · [png](./logos/instituicoes-de-pagamento/maps.png) |
| Mêntore | `mentore` | [svg](./logos/instituicoes-de-pagamento/mentore.svg) · [png](./logos/instituicoes-de-pagamento/mentore.png) |
| Meta | `meta` | [svg](./logos/instituicoes-de-pagamento/meta.svg) · [png](./logos/instituicoes-de-pagamento/meta.png) |
| Minha Konta | `minha-konta` | [png](./logos/instituicoes-de-pagamento/minha-konta.png) (para fundo escuro) |
| Monery | `monery` | [svg](./logos/instituicoes-de-pagamento/monery.svg) · [png](./logos/instituicoes-de-pagamento/monery.png) (para fundo escuro) |
| Mount Pay | `mount-pay` | [png](./logos/instituicoes-de-pagamento/mount-pay.png) |
| MT Pagamentos | `mt-pagamentos` | [png](./logos/instituicoes-de-pagamento/mt-pagamentos.png) |
| Muevy | `muevy` | [svg](./logos/instituicoes-de-pagamento/muevy.svg) · [png](./logos/instituicoes-de-pagamento/muevy.png) |
| Naip | `naip` | [png](./logos/instituicoes-de-pagamento/naip.png) |
| NDD Pay | `ndd-pay` | [svg](./logos/instituicoes-de-pagamento/ndd-pay.svg) · [png](./logos/instituicoes-de-pagamento/ndd-pay.png) |
| Nium | `nium` | [svg](./logos/instituicoes-de-pagamento/nium.svg) · [png](./logos/instituicoes-de-pagamento/nium.png) |
| Okto Payments | `okto` | [png](./logos/instituicoes-de-pagamento/okto.png) |
| OneKey Payments | `onekey-payments` | [svg](./logos/instituicoes-de-pagamento/onekey-payments.svg) · [png](./logos/instituicoes-de-pagamento/onekey-payments.png) |
| Pagaleve | `pagaleve` | [svg](./logos/instituicoes-de-pagamento/pagaleve.svg) · [png](./logos/instituicoes-de-pagamento/pagaleve.png) |
| PagCorp | `pagcorp` | [png](./logos/instituicoes-de-pagamento/pagcorp.png) (para fundo escuro) |
| PagHiper | `paghiper` | [png](./logos/instituicoes-de-pagamento/paghiper.png) |
| PagMe | `pagme` | [png](./logos/instituicoes-de-pagamento/pagme.png) |
| Partner | `partner` | [png](./logos/instituicoes-de-pagamento/partner.png) (para fundo escuro) |
| Pay | `pay` | [png](./logos/instituicoes-de-pagamento/pay.png) (para fundo escuro) |
| Pay4Fun | `pay4fun` | [png](./logos/instituicoes-de-pagamento/pay4fun.png) (para fundo escuro) |
| Paybrokers | `paybrokers` | [svg](./logos/instituicoes-de-pagamento/paybrokers.svg) · [png](./logos/instituicoes-de-pagamento/paybrokers.png) |
| PayMee | `paymee` | [svg](./logos/instituicoes-de-pagamento/paymee.svg) · [png](./logos/instituicoes-de-pagamento/paymee.png) |
| PayRetailers | `payretailers` | [svg](./logos/instituicoes-de-pagamento/payretailers.svg) · [png](./logos/instituicoes-de-pagamento/payretailers.png) |
| Pluggy | `pluggy` | [png](./logos/instituicoes-de-pagamento/pluggy.png) |
| Pomelo | `pomelo` | [svg](./logos/instituicoes-de-pagamento/pomelo.svg) · [png](./logos/instituicoes-de-pagamento/pomelo.png) (para fundo escuro) |
| Protege Cash | `protege-cash` | [svg](./logos/instituicoes-de-pagamento/protege-cash.svg) · [png](./logos/instituicoes-de-pagamento/protege-cash.png) |
| Qesh | `qesh` | [svg](./logos/instituicoes-de-pagamento/qesh.svg) · [png](./logos/instituicoes-de-pagamento/qesh.png) (para fundo escuro) |
| Qyon | `qyon` | [png](./logos/instituicoes-de-pagamento/qyon.png) (para fundo escuro) |
| Ringgo | `ringgo` | [png](./logos/instituicoes-de-pagamento/ringgo.png) |
| Roadcard | `roadcard` | [svg](./logos/instituicoes-de-pagamento/roadcard.svg) · [png](./logos/instituicoes-de-pagamento/roadcard.png) |
| SafetyPay | `safetypay` | [svg](./logos/instituicoes-de-pagamento/safetypay.svg) · [png](./logos/instituicoes-de-pagamento/safetypay.png) |
| Sem Parar | `sem-parar` | [png](./logos/instituicoes-de-pagamento/sem-parar.png) |
| SRM | `srm` | [svg](./logos/instituicoes-de-pagamento/srm.svg) · [png](./logos/instituicoes-de-pagamento/srm.png) |
| Strada | `strada` | [svg](./logos/instituicoes-de-pagamento/strada.svg) · [png](./logos/instituicoes-de-pagamento/strada.png) |
| Target Tech | `target-tech` | [png](./logos/instituicoes-de-pagamento/target-tech.png) (para fundo escuro) |
| Transfero | `transfero` | [svg](./logos/instituicoes-de-pagamento/transfero.svg) · [png](./logos/instituicoes-de-pagamento/transfero.png) |
| Treeal | `treeal` | [png](./logos/instituicoes-de-pagamento/treeal.png) |
| Trio | `trio` | [svg](./logos/instituicoes-de-pagamento/trio.svg) · [png](./logos/instituicoes-de-pagamento/trio.png) |
| UzziPay | `uzzipay` | [png](./logos/instituicoes-de-pagamento/uzzipay.png) |
| Villela Pay | `villela-pay` | [png](./logos/instituicoes-de-pagamento/villela-pay.png) (para fundo escuro) |
| We Payments | `we-payments` | [png](./logos/instituicoes-de-pagamento/we-payments.png) |
| Wohpag | `wohpag` | [png](./logos/instituicoes-de-pagamento/wohpag.png) |
| Work 8 | `work8` | [svg](./logos/instituicoes-de-pagamento/work8.svg) · [png](./logos/instituicoes-de-pagamento/work8.png) (para fundo escuro) |
| WX Pay | `wx-pay` | [png](./logos/instituicoes-de-pagamento/wx-pay.png) |
| Zimpler | `zimpler` | [svg](./logos/instituicoes-de-pagamento/zimpler.svg) · [png](./logos/instituicoes-de-pagamento/zimpler.png) |
| Zro Bank | `zro-bank` | [svg](./logos/instituicoes-de-pagamento/zro-bank.svg) · [png](./logos/instituicoes-de-pagamento/zro-bank.png) (para fundo escuro) |

</details>

## Sociedades de crédito direto

<img src="./previa/credito-direto.png" alt="Logos de sociedades de crédito direto" width="900">

As SCDs são fintechs que emprestam dinheiro próprio, só por meio eletrônico.

<!-- outras:credito-direto -->
Também fazem parte, com a logo em outra seção: Accredito, Bitso, Bullla, Casas Bahia Pay, Celcoin, Credishop, Credpar, CredSystem, Delfinance, DM (DMCard), FFCred, Fiserv, Getnet, Hotmart, iFood Pago, Lend, Listo, NG.CASH, Planner, QI Tech, Rede, Rendimento, Revolut, Safra, Sem Parar, Stark Bank, Stone, Vórtx.

<details>
<summary><strong>Ver a lista completa com os arquivos</strong></summary>

| Instituição | `id` | Arquivos |
| --- | --- | --- |
| 321bank | `321bank` | [png](./logos/credito-direto/321bank.png) |
| Alesta | `alesta` | [svg](./logos/credito-direto/alesta.svg) · [png](./logos/credito-direto/alesta.png) |
| Ant International | `ant-international` | [png](./logos/credito-direto/ant-international.png) |
| ATF | `atf` | [svg](./logos/credito-direto/atf.svg) · [png](./logos/credito-direto/atf.png) |
| Aticca | `aticca` | [png](./logos/credito-direto/aticca.png) (para fundo escuro) |
| Atlanta | `atlanta` | [svg](./logos/credito-direto/atlanta.svg) · [png](./logos/credito-direto/atlanta.png) (para fundo escuro) |
| b.Uni | `buni` | [svg](./logos/credito-direto/buni.svg) · [png](./logos/credito-direto/buni.png) |
| Bansur JM | `bansur-jm` | [png](./logos/credito-direto/bansur-jm.png) |
| Bezz | `bezz` | [png](./logos/credito-direto/bezz.png) |
| BFC | `bfc` | [png](./logos/credito-direto/bfc.png) (baixa resolução; para fundo escuro) |
| BigCash | `bigcash` | [png](./logos/credito-direto/bigcash.png) |
| Bit SCD | `bit-scd` | [png](./logos/credito-direto/bit-scd.png) |
| BM4Cred | `bm4` | [png](./logos/credito-direto/bm4.png) |
| BMS | `bms` | [png](./logos/credito-direto/bms.png) |
| BNK Digital | `bnk-digital` | [png](./logos/credito-direto/bnk-digital.png) |
| BonusPago | `bonuspago` | [svg](./logos/credito-direto/bonuspago.svg) · [png](./logos/credito-direto/bonuspago.png) |
| BRCondos | `brcondos` | [svg](./logos/credito-direto/brcondos.svg) · [png](./logos/credito-direto/brcondos.png) |
| C&A | `cea` | [svg](./logos/credito-direto/cea.svg) · [png](./logos/credito-direto/cea.png) |
| Canal | `canal` | [png](./logos/credito-direto/canal.png) |
| Capital Consig | `capital-consig` | [png](./logos/credito-direto/capital-consig.png) |
| Cartos | `cartos` | [svg](./logos/credito-direto/cartos.svg) · [png](./logos/credito-direto/cartos.png) (para fundo escuro) |
| CDC | `cdc` | [svg](./logos/credito-direto/cdc.svg) · [png](./logos/credito-direto/cdc.png) |
| Conlife | `conlife` | [svg](./logos/credito-direto/conlife.svg) · [png](./logos/credito-direto/conlife.png) |
| Conta Simples | `conta-simples` | [svg](./logos/credito-direto/conta-simples.svg) · [png](./logos/credito-direto/conta-simples.png) |
| CredFC | `credfc` | [png](./logos/credito-direto/credfc.png) |
| Credifit | `credifit` | [svg](./logos/credito-direto/credifit.svg) · [png](./logos/credito-direto/credifit.png) |
| Creditas | `creditas` | [svg](./logos/credito-direto/creditas.svg) · [png](./logos/credito-direto/creditas.png) |
| Dapper | `dapper` | [png](./logos/credito-direto/dapper.png) |
| Daux | `daux` | [png](./logos/credito-direto/daux.png) |
| Delta Global | `delta-global` | [png](./logos/credito-direto/delta-global.png) |
| DGBk Credit | `dgbk` | [png](./logos/credito-direto/dgbk.png) (para fundo escuro) |
| DueCred | `duecred` | [svg](./logos/credito-direto/duecred.svg) · [png](./logos/credito-direto/duecred.png) (para fundo escuro) |
| Easy Money | `easy-money` | [png](./logos/credito-direto/easy-money.png) (para fundo escuro) |
| EasyCrédito | `easycredito` | [png](./logos/credito-direto/easycredito.png) |
| Emana Pay | `emana-pay` | [png](./logos/credito-direto/emana-pay.png) (para fundo escuro) |
| FaturaCred | `faturacred` | [png](./logos/credito-direto/faturacred.png) |
| Fidem Cred | `fidem` | [png](./logos/credito-direto/fidem.png) |
| Finazo | `finazo` | [png](./logos/credito-direto/finazo.png) (para fundo escuro) |
| Finlev | `finlev` | [png](./logos/credito-direto/finlev.png) |
| First SCD | `first-scd` | [png](./logos/credito-direto/first-scd.png) (para fundo escuro) |
| Fontecred | `fontecred` | [png](./logos/credito-direto/fontecred.png) |
| Futuro SCD | `futuro-scd` | [png](./logos/credito-direto/futuro-scd.png) |
| G5Pay | `g5pay` | [png](./logos/credito-direto/g5pay.png) (baixa resolução) |
| Galleria SCD | `galleria` | [png](./logos/credito-direto/galleria.png) |
| Geru | `geru` | [svg](./logos/credito-direto/geru.svg) · [png](./logos/credito-direto/geru.png) |
| Giro | `giro-scd` | [png](./logos/credito-direto/giro-scd.png) (baixa resolução) |
| Go SCD | `go-scd` | [png](./logos/credito-direto/go-scd.png) |
| Grupo Euro17 | `euro17` | [svg](./logos/credito-direto/euro17.svg) · [png](./logos/credito-direto/euro17.png) (para fundo escuro) |
| Guardian | `guardian` | [svg](./logos/credito-direto/guardian.svg) · [png](./logos/credito-direto/guardian.png) (para fundo escuro) |
| HR Digital | `hr-digital` | [png](./logos/credito-direto/hr-digital.png) (para fundo escuro) |
| Humu | `humu` | [svg](./logos/credito-direto/humu.svg) · [png](./logos/credito-direto/humu.png) |
| J17 | `j17` | [svg](./logos/credito-direto/j17.svg) · [png](./logos/credito-direto/j17.png) (para fundo escuro) |
| Loan Brasil | `loan-brasil` | [png](./logos/credito-direto/loan-brasil.png) (para fundo escuro) |
| Magnum SCD | `magnum-scd` | [png](./logos/credito-direto/magnum-scd.png) |
| Maree | `maree` | [svg](./logos/credito-direto/maree.svg) · [png](./logos/credito-direto/maree.png) |
| Monetarie | `monetarie` | [svg](./logos/credito-direto/monetarie.svg) · [png](./logos/credito-direto/monetarie.png) |
| Mottu | `mottu` | [svg](./logos/credito-direto/mottu.svg) · [png](./logos/credito-direto/mottu.png) |
| Multicred | `multicred` | [png](./logos/credito-direto/multicred.png) |
| Nagro | `nagro` | [png](./logos/credito-direto/nagro.png) |
| Niivo | `niivo` | [svg](./logos/credito-direto/niivo.svg) · [png](./logos/credito-direto/niivo.png) (para fundo escuro) |
| Nixfin | `nixfin` | [png](./logos/credito-direto/nixfin.png) |
| Numbrs | `numbrs` | [png](./logos/credito-direto/numbrs.png) (para fundo escuro) |
| Oncred | `oncred` | [svg](./logos/credito-direto/oncred.svg) · [png](./logos/credito-direto/oncred.png) |
| Opea | `opea` | [svg](./logos/credito-direto/opea.svg) · [png](./logos/credito-direto/opea.png) |
| Opera Capital | `opera-capital` | [svg](./logos/credito-direto/opera-capital.svg) · [png](./logos/credito-direto/opera-capital.png) |
| Ótimo | `otimo` | [svg](./logos/credito-direto/otimo.svg) · [png](./logos/credito-direto/otimo.png) (para fundo escuro) |
| Pagol | `pagol` | [png](./logos/credito-direto/pagol.png) (baixa resolução) |
| Percapital | `percapital` | [png](./logos/credito-direto/percapital.png) (baixa resolução) |
| Quadra | `quadra` | [png](./logos/credito-direto/quadra.png) |
| Querocred | `querocred` | [svg](./logos/credito-direto/querocred.svg) · [png](./logos/credito-direto/querocred.png) |
| Red SCD | `red-scd` | [png](./logos/credito-direto/red-scd.png) |
| Sedona | `sedona` | [png](./logos/credito-direto/sedona.png) |
| Senior Capital | `senior-capital` | [svg](./logos/credito-direto/senior-capital.svg) · [png](./logos/credito-direto/senior-capital.png) |
| Sethi Soluções Financeiras | `sethi` | [png](./logos/credito-direto/sethi.png) (para fundo escuro) |
| Somapay | `somapay` | [svg](./logos/credito-direto/somapay.svg) · [png](./logos/credito-direto/somapay.png) |
| Sudacred | `sudacred` | [png](./logos/credito-direto/sudacred.png) |
| Superlógica | `superlogica` | [svg](./logos/credito-direto/superlogica.svg) · [png](./logos/credito-direto/superlogica.png) |
| Tambasa Financeira | `tambasa` | [png](./logos/credito-direto/tambasa.png) |
| TMB SCD | `tmb` | [png](./logos/credito-direto/tmb.png) (para fundo escuro) |
| Torra | `torra` | [png](./logos/credito-direto/torra.png) |
| Trinus | `trinus` | [svg](./logos/credito-direto/trinus.svg) · [png](./logos/credito-direto/trinus.png) (para fundo escuro) |
| Unavanti | `unavanti` | [png](./logos/credito-direto/unavanti.png) |
| UY3 | `uy3` | [svg](./logos/credito-direto/uy3.svg) · [png](./logos/credito-direto/uy3.png) |
| VBS | `vbs` | [png](./logos/credito-direto/vbs.png) (para fundo escuro) |
| Vivo Pay | `vivo-pay` | [svg](./logos/credito-direto/vivo-pay.svg) · [png](./logos/credito-direto/vivo-pay.png) |
| VuonCard | `vuoncard` | [svg](./logos/credito-direto/vuoncard.svg) · [png](./logos/credito-direto/vuoncard.png) |
| Z-ON | `z-on` | [png](./logos/credito-direto/z-on.png) (baixa resolução) |
| Zili | `zili` | [svg](./logos/credito-direto/zili.svg) · [png](./logos/credito-direto/zili.png) |
| Zipdin | `zipdin` | [svg](./logos/credito-direto/zipdin.svg) · [png](./logos/credito-direto/zipdin.png) |

</details>

## Financeiras

<img src="./previa/financeiras.png" alt="Logos de financeiras" width="900">

São as sociedades de crédito, financiamento e investimento, conhecidas como SCFI.

<!-- outras:financeiras -->
Também fazem parte, com a logo em outra seção: 99Pay, Agibank, ASA, Asaas, Banco Alfa, Banco Pan, BRB, Cora, Crefisa, DM (DMCard), Efí, Itaú, Lecca, MagaluPay, Maree, Mercado Pago, Mercantil, Midway, Neon, Nubank, Omni, Parati (meutudo), Pefisa, Realize, Safra, Santander, Sofisa, Stone, SumUp, Trinus.

<details>
<summary><strong>Ver a lista completa com os arquivos</strong></summary>

| Instituição | `id` | Arquivos |
| --- | --- | --- |
| Ágil | `agil` | [png](./logos/financeiras/agil.png) (para fundo escuro) |
| Agoracred | `agoracred` | [png](./logos/financeiras/agoracred.png) |
| Agrolend | `agrolend` | [png](./logos/financeiras/agrolend.png) (baixa resolução) |
| AL5 Amaggi | `al5` | [png](./logos/financeiras/al5.png) |
| Baru Financeira | `baru-financeira` | [svg](./logos/financeiras/baru-financeira.svg) · [png](./logos/financeiras/baru-financeira.png) |
| Becker Financeira | `becker-financeira` | [png](./logos/financeiras/becker-financeira.png) (para fundo escuro) |
| BOC Financeira | `boc-financeira` | [png](./logos/financeiras/boc-financeira.png) |
| Calcred | `calcred` | [png](./logos/financeiras/calcred.png) |
| Caruana | `caruana` | [png](./logos/financeiras/caruana.png) |
| Centrocred | `centrocred` | [png](./logos/financeiras/centrocred.png) |
| CloudWalk | `cloudwalk` | [svg](./logos/financeiras/cloudwalk.svg) · [png](./logos/financeiras/cloudwalk.png) |
| Comprev | `comprev` | [png](./logos/financeiras/comprev.png) |
| Crediare | `crediare` | [png](./logos/financeiras/crediare.png) |
| Credipar | `credipar` | [png](./logos/financeiras/credipar.png) |
| Credit Saison Brazil | `credit-saison` | [svg](./logos/financeiras/credit-saison.svg) · [png](./logos/financeiras/credit-saison.png) |
| Creditá | `credita` | [svg](./logos/financeiras/credita.svg) · [png](./logos/financeiras/credita.png) |
| Dufrio | `dufrio` | [png](./logos/financeiras/dufrio.png) |
| Facta | `facta` | [png](./logos/financeiras/facta.png) |
| Farmtech | `farmtech` | [svg](./logos/financeiras/farmtech.svg) · [png](./logos/financeiras/farmtech.png) |
| Finamax | `finamax` | [png](./logos/financeiras/finamax.png) |
| Gazin Bank | `gazin-bank` | [svg](./logos/financeiras/gazin-bank.svg) · [png](./logos/financeiras/gazin-bank.png) |
| Golcred | `golcred` | [png](./logos/financeiras/golcred.png) |
| Grazziotin Financeira | `grazziotin` | [png](./logos/financeiras/grazziotin.png) (para fundo escuro) |
| Harmos | `harmos` | [png](./logos/financeiras/harmos.png) |
| HS Financeira | `hs-financeira` | [png](./logos/financeiras/hs-financeira.png) |
| JBCred | `jbcred` | [png](./logos/financeiras/jbcred.png) |
| Kanastra | `kanastra` | [svg](./logos/financeiras/kanastra.svg) · [png](./logos/financeiras/kanastra.png) (para fundo escuro) |
| Kredilig | `kredilig` | [svg](./logos/financeiras/kredilig.svg) · [png](./logos/financeiras/kredilig.png) |
| Lebes Financeira | `lebes` | [png](./logos/financeiras/lebes.png) |
| Mérito | `merito` | [svg](./logos/financeiras/merito.svg) · [png](./logos/financeiras/merito.png) (para fundo escuro) |
| Multiplike | `multiplike` | [png](./logos/financeiras/multiplike.png) |
| Ocredi | `ocredi` | [png](./logos/financeiras/ocredi.png) |
| PlacarPay | `placarpay` | [svg](./logos/financeiras/placarpay.svg) · [png](./logos/financeiras/placarpay.png) |
| Plantae | `plantae` | [svg](./logos/financeiras/plantae.svg) · [png](./logos/financeiras/plantae.png) |
| Porto | `porto` | [svg](./logos/financeiras/porto.svg) · [png](./logos/financeiras/porto.png) |
| RNX | `rnx` | [png](./logos/financeiras/rnx.png) |
| Sinosserra | `sinosserra` | [png](./logos/financeiras/sinosserra.png) |
| Socinal | `socinal` | [png](./logos/financeiras/socinal.png) |
| Solfácil | `solfacil` | [svg](./logos/financeiras/solfacil.svg) · [png](./logos/financeiras/solfacil.png) (para fundo escuro) |
| Stara Financeira | `stara-financeira` | [png](./logos/financeiras/stara-financeira.png) |
| Stellantis Financiamentos | `stellantis-financiamentos` | [svg](./logos/financeiras/stellantis-financiamentos.svg) · [png](./logos/financeiras/stellantis-financiamentos.png) |
| Valor Financiamentos | `valor-financiamentos` | [png](./logos/financeiras/valor-financiamentos.png) |
| Via Certa | `via-certa` | [svg](./logos/financeiras/via-certa.svg) · [png](./logos/financeiras/via-certa.png) |
| Zema | `zema` | [png](./logos/financeiras/zema.png) (para fundo escuro) |

</details>

## Cooperativas de crédito

<img src="./previa/cooperativas.png" alt="Logos de cooperativas de crédito" width="900">

Cooperativas que têm marca própria. As que usam só a logo do sistema, como Sicoob, Sicredi, Cresol e Unicred, estão ligadas à logo do sistema em [`dados/instituicoes.json`](./dados/instituicoes.json).

<!-- outras:cooperativas -->
Também fazem parte, com a logo em outra seção: Ailos, CrediSis, Cresol, Sicoob, Sicredi, Sisprime, Unicred.

<details>
<summary><strong>Ver a lista completa com os arquivos</strong></summary>

| Instituição | `id` | Arquivos |
| --- | --- | --- |
| A Nossa Cooperativa | `a-nossa-cooperativa` | [png](./logos/cooperativas/a-nossa-cooperativa.png) |
| Acentra | `acentra` | [svg](./logos/cooperativas/acentra.svg) · [png](./logos/cooperativas/acentra.png) |
| Bancredi | `bancredi` | [png](./logos/cooperativas/bancredi.png) |
| Barracred | `barracred` | [png](./logos/cooperativas/barracred.png) |
| BD Credi | `bdcredi` | [png](./logos/cooperativas/bdcredi.png) |
| BeCooper | `becooper` | [svg](./logos/cooperativas/becooper.svg) · [png](./logos/cooperativas/becooper.png) |
| Cecrem | `cecrem` | [png](./logos/cooperativas/cecrem.png) (para fundo escuro) |
| Cecresa | `cecresa` | [png](./logos/cooperativas/cecresa.png) |
| Civia | `civia` | [svg](./logos/cooperativas/civia.svg) · [png](./logos/cooperativas/civia.png) |
| Cocban | `cocban` | [png](./logos/cooperativas/cocban.png) |
| Cocreuni | `cocreuni` | [png](./logos/cooperativas/cocreuni.png) |
| Cogem | `cogem` | [png](./logos/cooperativas/cogem.png) |
| Coliberte | `coliberte` | [png](./logos/cooperativas/coliberte.png) (para fundo escuro) |
| Coofab | `coofab` | [png](./logos/cooperativas/coofab.png) |
| Coofer | `coofer` | [png](./logos/cooperativas/coofer.png) |
| Cooferse | `cooferse` | [png](./logos/cooperativas/cooferse.png) |
| Coomar | `coomar` | [png](./logos/cooperativas/coomar.png) (para fundo escuro) |
| Coop AkzoNobel | `coop-akzonobel` | [png](./logos/cooperativas/coop-akzonobel.png) |
| Coop Ericsson | `coopericsson` | [png](./logos/cooperativas/coopericsson.png) |
| Coop JFK | `coop-jfk` | [png](./logos/cooperativas/coop-jfk.png) |
| Coop Jolimode | `coop-jolimode` | [png](./logos/cooperativas/coop-jolimode.png) |
| Coop OIB | `coop-oib` | [png](./logos/cooperativas/coop-oib.png) |
| Coop Reckitt | `coop-reckitt` | [png](./logos/cooperativas/coop-reckitt.png) |
| Coopaço | `coopaco` | [png](./logos/cooperativas/coopaco.png) |
| Coopaspacer | `coopaspacer` | [svg](./logos/cooperativas/coopaspacer.svg) · [png](./logos/cooperativas/coopaspacer.png) |
| CoopBraun | `coopbraun` | [png](./logos/cooperativas/coopbraun.png) |
| Coopcargill | `coopcargill` | [png](./logos/cooperativas/coopcargill.png) |
| Coopcomlurb | `coopcomlurb` | [png](./logos/cooperativas/coopcomlurb.png) |
| Coopcorreios | `coopcorreios` | [png](./logos/cooperativas/coopcorreios.png) |
| Coopcrece | `coopcrece` | [png](./logos/cooperativas/coopcrece.png) (para fundo escuro) |
| Coopcred-Ensino | `coopcred-ensino` | [png](./logos/cooperativas/coopcred-ensino.png) |
| CoopCreder | `coopcreder` | [png](./logos/cooperativas/coopcreder.png) |
| Coopcredita | `coopcredita` | [png](./logos/cooperativas/coopcredita.png) |
| Coopcredtransrio | `coopcredtransrio` | [png](./logos/cooperativas/coopcredtransrio.png) (para fundo escuro) |
| Coopcrefi | `coopcrefi` | [png](./logos/cooperativas/coopcrefi.png) |
| Coopdana | `coopdana` | [png](./logos/cooperativas/coopdana.png) |
| Coopeb | `coopeb` | [png](./logos/cooperativas/coopeb.png) |
| Coopecic | `coopecic` | [png](./logos/cooperativas/coopecic.png) |
| Coopejus Bahia | `coopejus-bahia` | [png](./logos/cooperativas/coopejus-bahia.png) |
| Coopelgin | `coopelgin` | [png](./logos/cooperativas/coopelgin.png) |
| Coopemater | `coopemater` | [png](./logos/cooperativas/coopemater.png) |
| Cooper Avibras | `cooper-avibras` | [png](./logos/cooperativas/cooper-avibras.png) |
| Cooper Kyn | `cooper-kyn` | [svg](./logos/cooperativas/cooper-kyn.svg) · [png](./logos/cooperativas/cooper-kyn.png) |
| Cooper Pilkington | `cooper-pilkington` | [png](./logos/cooperativas/cooper-pilkington.png) |
| Cooper-Sekurit | `cooper-sekurit` | [png](./logos/cooperativas/cooper-sekurit.png) |
| Cooperacument | `cooperacument` | [png](./logos/cooperativas/cooperacument.png) |
| Cooperáguia | `cooperaguia` | [svg](./logos/cooperativas/cooperaguia.svg) · [png](./logos/cooperativas/cooperaguia.png) (para fundo escuro) |
| Cooperalesp | `cooperalesp` | [png](./logos/cooperativas/cooperalesp.png) |
| Cooperalpina | `cooperalpina` | [png](./logos/cooperativas/cooperalpina.png) |
| Cooperata | `cooperata` | [png](./logos/cooperativas/cooperata.png) |
| Cooperativa Atlas | `cooperativa-atlas` | [png](./logos/cooperativas/cooperativa-atlas.png) |
| Cooperativa MWM Tupy | `coop-mwm` | [png](./logos/cooperativas/coop-mwm.png) |
| Cooperativa Novelis | `coop-novelis` | [png](./logos/cooperativas/coop-novelis.png) |
| Cooperativa Tenaris | `coop-tenaris` | [png](./logos/cooperativas/coop-tenaris.png) |
| Cooperativa Villares Metals | `coop-villares-metals` | [png](./logos/cooperativas/coop-villares-metals.png) |
| Cooperbant | `cooperbant` | [png](./logos/cooperativas/cooperbant.png) |
| Cooperbombril | `cooperbombril` | [png](./logos/cooperativas/cooperbombril.png) |
| Coopercred CBA | `coopercred-cba` | [png](./logos/cooperativas/coopercred-cba.png) |
| Coopercred Unilever | `coopercred-unilever` | [png](./logos/cooperativas/coopercred-unilever.png) |
| Coopercredi Fleury | `coopercredi-fleury` | [png](./logos/cooperativas/coopercredi-fleury.png) |
| Cooperfarquim | `cooperfarquim` | [png](./logos/cooperativas/cooperfarquim.png) |
| Cooperfeis | `cooperfeis` | [png](./logos/cooperativas/cooperfeis.png) |
| Cooperfemsa | `cooperfemsa` | [png](./logos/cooperativas/cooperfemsa.png) |
| Cooperforte | `cooperforte` | [png](./logos/cooperativas/cooperforte.png) |
| Cooperhidro | `cooperhidro` | [png](./logos/cooperativas/cooperhidro.png) |
| Cooperita | `cooperita` | [png](./logos/cooperativas/cooperita.png) |
| CooperJS | `cooperjs` | [png](./logos/cooperativas/cooperjs.png) |
| CooperJSS | `cooperjss` | [png](./logos/cooperativas/cooperjss.png) |
| Cooperlegis | `cooperlegis` | [png](./logos/cooperativas/cooperlegis.png) |
| Coopermc | `coopermc` | [png](./logos/cooperativas/coopermc.png) |
| Coopermel | `coopermel` | [png](./logos/cooperativas/coopermel.png) |
| Coopernitro | `coopernitro` | [png](./logos/cooperativas/coopernitro.png) |
| Cooperpak | `cooperpak` | [png](./logos/cooperativas/cooperpak.png) (para fundo escuro) |
| Cooperparques | `cooperparques` | [png](./logos/cooperativas/cooperparques.png) |
| Cooperpoa | `cooperpoa` | [svg](./logos/cooperativas/cooperpoa.svg) · [png](./logos/cooperativas/cooperpoa.png) |
| Cooperskf | `cooperskf` | [png](./logos/cooperativas/cooperskf.png) |
| Coopertel | `coopertel` | [png](./logos/cooperativas/coopertel.png) |
| Coopertim | `coopertim` | [png](./logos/cooperativas/coopertim.png) |
| Cooperunicamp | `cooperunicamp` | [png](./logos/cooperativas/cooperunicamp.png) |
| Coopesf | `coopesf` | [png](./logos/cooperativas/coopesf.png) |
| Coopestado | `coopestado` | [png](./logos/cooperativas/coopestado.png) |
| Coopfispro | `coopfispro` | [png](./logos/cooperativas/coopfispro.png) |
| CoopFMC | `coopfmc` | [png](./logos/cooperativas/coopfmc.png) |
| Coopharma | `coopharma` | [png](./logos/cooperativas/coopharma.png) |
| Coopincor | `coopincor` | [svg](./logos/cooperativas/coopincor.svg) · [png](./logos/cooperativas/coopincor.png) |
| Coopluiza | `coopluiza` | [png](./logos/cooperativas/coopluiza.png) |
| Coopmauá | `coopmaua` | [png](./logos/cooperativas/coopmaua.png) (para fundo escuro) |
| Coopoços | `coopocos` | [png](./logos/cooperativas/coopocos.png) |
| Coopschindler | `coopschindler` | [png](./logos/cooperativas/coopschindler.png) |
| Coopsebrae | `coopsebrae` | [png](./logos/cooperativas/coopsebrae.png) |
| CoopSelene | `coopselene` | [svg](./logos/cooperativas/coopselene.svg) · [png](./logos/cooperativas/coopselene.png) |
| Coopsergs | `coopsergs` | [png](./logos/cooperativas/coopsergs.png) |
| Coopserj | `coopserj` | [png](./logos/cooperativas/coopserj.png) |
| Coopsesp | `coopsesp` | [png](./logos/cooperativas/coopsesp.png) |
| Coopsol | `coopsol` | [png](./logos/cooperativas/coopsol.png) |
| Cooservcred | `cooservcred` | [png](./logos/cooperativas/cooservcred.png) |
| Coovall | `coovall` | [png](./logos/cooperativas/coovall.png) |
| Coovre | `coovre` | [png](./logos/cooperativas/coovre.png) (baixa resolução) |
| Copbayer | `copbayer` | [png](./logos/cooperativas/copbayer.png) |
| Copejal | `copejal` | [png](./logos/cooperativas/copejal.png) |
| Coperura | `coperura` | [png](./logos/cooperativas/coperura.png) (baixa resolução) |
| Copetro | `copetro` | [png](./logos/cooperativas/copetro.png) |
| Coplan | `coplan` | [png](./logos/cooperativas/coplan.png) |
| Copremon | `copremon` | [png](./logos/cooperativas/copremon.png) |
| Crebel | `crebel` | [png](./logos/cooperativas/crebel.png) |
| Cred.UFES | `credufes` | [png](./logos/cooperativas/credufes.png) |
| CredABC | `credabc` | [png](./logos/cooperativas/credabc.png) |
| CredCol | `credcol` | [png](./logos/cooperativas/credcol.png) |
| Credcoope | `credcoope` | [png](./logos/cooperativas/credcoope.png) |
| Credcrea | `credcrea` | [svg](./logos/cooperativas/credcrea.svg) · [png](./logos/cooperativas/credcrea.png) |
| Credelesc | `credelesc` | [svg](./logos/cooperativas/credelesc.svg) · [png](./logos/cooperativas/credelesc.png) |
| Credes | `credes` | [svg](./logos/cooperativas/credes.svg) · [png](./logos/cooperativas/credes.png) |
| Credeste | `credeste` | [png](./logos/cooperativas/credeste.png) |
| Credestiva | `credestiva` | [png](./logos/cooperativas/credestiva.png) |
| Credfederal | `credfederal` | [png](./logos/cooperativas/credfederal.png) |
| Credfisp | `credfisp` | [svg](./logos/cooperativas/credfisp.svg) · [png](./logos/cooperativas/credfisp.png) (para fundo escuro) |
| Credi Coatings | `credi-coatings` | [png](./logos/cooperativas/credi-coatings.png) |
| Credi Cooperalfa | `credicooperalfa` | [png](./logos/cooperativas/credicooperalfa.png) |
| Credi-Garoto | `credi-garoto` | [png](./logos/cooperativas/credi-garoto.png) |
| Credi-SP | `credi-sp` | [png](./logos/cooperativas/credi-sp.png) (baixa resolução) |
| Credi&Gente | `credigente` | [svg](./logos/cooperativas/credigente.svg) · [png](./logos/cooperativas/credigente.png) (para fundo escuro) |
| Crediafam | `crediafam` | [png](./logos/cooperativas/crediafam.png) |
| CrediBASF | `credibasf` | [png](./logos/cooperativas/credibasf.png) |
| Credicebrace | `credicebrace` | [svg](./logos/cooperativas/credicebrace.svg) · [png](./logos/cooperativas/credicebrace.png) |
| Credicentro | `credicentro` | [png](./logos/cooperativas/credicentro.png) (para fundo escuro) |
| Credicoamo | `credicoamo` | [png](./logos/cooperativas/credicoamo.png) |
| Credicomin | `credicomin` | [svg](./logos/cooperativas/credicomin.svg) · [png](./logos/cooperativas/credicomin.png) |
| Credicoopavel | `credicoopavel` | [svg](./logos/cooperativas/credicoopavel.svg) · [png](./logos/cooperativas/credicoopavel.png) |
| Credifoz | `credifoz` | [svg](./logos/cooperativas/credifoz.svg) · [png](./logos/cooperativas/credifoz.png) |
| Crediguaçuí | `crediguacui` | [png](./logos/cooperativas/crediguacui.png) |
| CredIndorama | `credindorama` | [png](./logos/cooperativas/credindorama.png) |
| Credipaulista | `credipaulista` | [png](./logos/cooperativas/credipaulista.png) |
| Credisan | `credisan` | [svg](./logos/cooperativas/credisan.svg) · [png](./logos/cooperativas/credisan.png) |
| Credisanepar | `credisanepar` | [png](./logos/cooperativas/credisanepar.png) |
| Crediscoop | `crediscoop` | [png](./logos/cooperativas/crediscoop.png) (baixa resolução; para fundo escuro) |
| Credivista | `credivista` | [png](./logos/cooperativas/credivista.png) |
| Credjust | `credjust` | [png](./logos/cooperativas/credjust.png) |
| CredMais | `credmais` | [png](./logos/cooperativas/credmais.png) |
| Credmaxion | `credmaxion` | [png](./logos/cooperativas/credmaxion.png) |
| Credmil | `credmil` | [png](./logos/cooperativas/credmil.png) |
| Credneffa | `credneffa` | [png](./logos/cooperativas/credneffa.png) (baixa resolução; para fundo escuro) |
| Crednorte | `crednorte` | [png](./logos/cooperativas/crednorte.png) |
| Crehnor | `crehnor` | [png](./logos/cooperativas/crehnor.png) (baixa resolução) |
| Cretovale | `cretovale` | [png](./logos/cooperativas/cretovale.png) (para fundo escuro) |
| Crevisc | `crevisc` | [svg](./logos/cooperativas/crevisc.svg) · [png](./logos/cooperativas/crevisc.png) |
| Educredi | `educredi` | [png](./logos/cooperativas/educredi.png) |
| Evolua | `evolua` | [svg](./logos/cooperativas/evolua.svg) · [png](./logos/cooperativas/evolua.png) |
| Fundcoop | `fundcoop` | [png](./logos/cooperativas/fundcoop.png) |
| GPAtiva | `gpativa` | [svg](./logos/cooperativas/gpativa.svg) · [png](./logos/cooperativas/gpativa.png) |
| Independência | `independencia` | [svg](./logos/cooperativas/independencia.svg) · [png](./logos/cooperativas/independencia.png) |
| Lar Credi | `lar-credi` | [png](./logos/cooperativas/lar-credi.png) |
| Magicredi-RJ | `magicredi-rj` | [svg](./logos/cooperativas/magicredi-rj.svg) · [png](./logos/cooperativas/magicredi-rj.png) |
| Magiscred | `magiscred` | [png](./logos/cooperativas/magiscred.png) |
| Minuano | `minuano` | [png](./logos/cooperativas/minuano.png) |
| Nescred | `nescred` | [png](./logos/cooperativas/nescred.png) |
| Nossa Terra Brasil | `nossa-terra` | [png](./logos/cooperativas/nossa-terra.png) |
| Piloncred | `piloncred` | [png](./logos/cooperativas/piloncred.png) |
| Poupecredi | `poupecredi` | [png](./logos/cooperativas/poupecredi.png) |
| Promocred | `promocred` | [png](./logos/cooperativas/promocred.png) |
| Scoop CPII | `coopcp2` | [png](./logos/cooperativas/coopcp2.png) |
| Servicoop | `servicoop` | [svg](./logos/cooperativas/servicoop.svg) · [png](./logos/cooperativas/servicoop.png) |
| Sicres | `sicres` | [png](./logos/cooperativas/sicres.png) |
| SPCred | `spcred` | [png](./logos/cooperativas/spcred.png) (para fundo escuro) |
| Sugcred | `sugcred` | [png](./logos/cooperativas/sugcred.png) |
| Sulcred | `sulcred` | [png](./logos/cooperativas/sulcred.png) |
| Sulcredi | `sulcredi` | [png](./logos/cooperativas/sulcredi.png) |
| Sulcredi Amplea | `sulcredi-amplea` | [png](./logos/cooperativas/sulcredi-amplea.png) |
| Transpocred | `transpocred` | [svg](./logos/cooperativas/transpocred.svg) · [png](./logos/cooperativas/transpocred.png) |
| Uescoop | `uescoop` | [svg](./logos/cooperativas/uescoop.svg) · [png](./logos/cooperativas/uescoop.png) |
| Únilos | `unilos` | [svg](./logos/cooperativas/unilos.svg) · [png](./logos/cooperativas/unilos.png) |
| Uniprime | `uniprime` | [png](./logos/cooperativas/uniprime.png) (para fundo escuro) |
| Uniprime Greencred | `greencred` | [png](./logos/cooperativas/greencred.png) (para fundo escuro) |
| Usicred | `usicred` | [svg](./logos/cooperativas/usicred.svg) · [png](./logos/cooperativas/usicred.png) |
| Viacredi | `viacredi` | [svg](./logos/cooperativas/viacredi.svg) · [png](./logos/cooperativas/viacredi.png) |
| Viacredi Alto Vale | `viacredi-alto-vale` | [svg](./logos/cooperativas/viacredi-alto-vale.svg) · [png](./logos/cooperativas/viacredi-alto-vale.png) |

</details>

## Microcrédito / OSCIP

<img src="./previa/microcredito-oscip.png" alt="Logos de OSCIPs de microcrédito" width="900">

Organizações da Sociedade Civil de Interesse Público que emprestam a pequenos empreendedores, e a ABCRED, associação que as representa. Elas não aparecem nas listas do Banco Central, por isso não têm ISPB.

<details>
<summary><strong>Ver a lista completa com os arquivos</strong></summary>

| Instituição | `id` | Arquivos |
| --- | --- | --- |
| ABCRED | `abcred` | [png](./logos/microcredito-oscip/abcred.png) |
| Banco da Família | `banco-da-familia` | [png](./logos/microcredito-oscip/banco-da-familia.png) |
| BluSol | `blusol` | [png](./logos/microcredito-oscip/blusol.png) |
| Casa do Microcrédito | `casa-do-microcredito` | [png](./logos/microcredito-oscip/casa-do-microcredito.png) |
| Credisol | `credisol` | [svg](./logos/microcredito-oscip/credisol.svg) · [png](./logos/microcredito-oscip/credisol.png) (para fundo escuro) |

</details>

## Microcrédito / Outras

<img src="./previa/microcredito.png" alt="Logos de sociedades de crédito ao microempreendedor" width="900">

Empresas de microcrédito que não são OSCIP. Aqui estão as sociedades de crédito ao microempreendedor e à empresa de pequeno porte (SCM), autorizadas pelo Banco Central.

<!-- outras:microcredito -->
Também fazem parte, com a logo em outra seção: Casa do Crédito, Itaú.

<details>
<summary><strong>Ver a lista completa com os arquivos</strong></summary>

| Instituição | `id` | Arquivos |
| --- | --- | --- |
| Crefaz | `crefaz` | [svg](./logos/microcredito/crefaz.svg) · [png](./logos/microcredito/crefaz.png) (para fundo escuro) |
| Fidúcia | `fiducia` | [svg](./logos/microcredito/fiducia.svg) · [png](./logos/microcredito/fiducia.png) (para fundo escuro) |
| Finsol | `finsol` | [png](./logos/microcredito/finsol.png) |
| Global SCM | `global-scm` | [png](./logos/microcredito/global-scm.png) |
| HSCM | `hscm` | [svg](./logos/microcredito/hscm.svg) · [png](./logos/microcredito/hscm.png) |
| Pólocred | `polocred` | [png](./logos/microcredito/polocred.png) |
| Rapidium | `rapidium` | [png](./logos/microcredito/rapidium.png) (para fundo escuro) |
| SCB Crédito | `scb-credito` | [png](./logos/microcredito/scb-credito.png) |
| SocialCred | `socialcred` | [png](./logos/microcredito/socialcred.png) |

</details>

## Empréstimo entre pessoas

<img src="./previa/emprestimo-entre-pessoas.png" alt="Logos de sociedades de empréstimo entre pessoas" width="900">

As SEPs são fintechs que aproximam quem quer emprestar de quem precisa do dinheiro.

<!-- outras:emprestimo-entre-pessoas -->
Também fazem parte, com a logo em outra seção: PicPay.

<details>
<summary><strong>Ver a lista completa com os arquivos</strong></summary>

| Instituição | `id` | Arquivos |
| --- | --- | --- |
| Cap Rate | `cap-rate` | [svg](./logos/emprestimo-entre-pessoas/cap-rate.svg) · [png](./logos/emprestimo-entre-pessoas/cap-rate.png) (para fundo escuro) |
| Emcash | `emcash` | [png](./logos/emprestimo-entre-pessoas/emcash.png) |
| Fido | `fido` | [png](./logos/emprestimo-entre-pessoas/fido.png) (baixa resolução) |
| Inco | `inco` | [png](./logos/emprestimo-entre-pessoas/inco.png) (para fundo escuro) |
| Mova | `mova` | [svg](./logos/emprestimo-entre-pessoas/mova.svg) · [png](./logos/emprestimo-entre-pessoas/mova.png) |
| Nexoos | `nexoos` | [png](./logos/emprestimo-entre-pessoas/nexoos.png) |
| Peak Invest | `peak-invest` | [png](./logos/emprestimo-entre-pessoas/peak-invest.png) (para fundo escuro) |
| UP.P | `upp` | [png](./logos/emprestimo-entre-pessoas/upp.png) (para fundo escuro) |

</details>

## OSCIP

<img src="./previa/oscip.png" alt="Logos de OSCIPs" width="900">

Todas as OSCIPs do pacote, de qualquer área, e as entidades que as representam. As de microcrédito também têm uma seção própria.

<details>
<summary><strong>Ver a lista completa com os arquivos</strong></summary>

| Instituição | `id` | Arquivos |
| --- | --- | --- |
| ABCRED | `abcred` | [png](./logos/oscip/abcred.png) |
| Banco da Família | `banco-da-familia` | [png](./logos/oscip/banco-da-familia.png) |
| BluSol | `blusol` | [png](./logos/oscip/blusol.png) |
| Casa do Microcrédito | `casa-do-microcredito` | [png](./logos/oscip/casa-do-microcredito.png) |
| Credisol | `credisol` | [svg](./logos/oscip/credisol.svg) · [png](./logos/oscip/credisol.png) (para fundo escuro) |
| OSCIP/BR | `oscip-br` | [png](./logos/oscip/oscip-br.png) |
| Recicleiros | `recicleiros` | [png](./logos/oscip/recicleiros.png) |

</details>

## Bandeiras de cartão

<img src="./previa/bandeiras.png" alt="Logos de bandeiras de cartão nacionais, internacionais e regionais" width="900">

| Marca | `id` | Arquivos |
| --- | --- | --- |
| American Express | `american-express` | [svg](./logos/bandeiras/american-express.svg) · [png](./logos/bandeiras/american-express.png) |
| Aura | `aura` | [svg](./logos/bandeiras/aura.svg) · [png](./logos/bandeiras/aura.png) |
| Banescard | `banescard` | [svg](./logos/bandeiras/banescard.svg) · [png](./logos/bandeiras/banescard.png) |
| Banescard Visa | `banescard-visa` | [svg](./logos/bandeiras/banescard-visa.svg) · [png](./logos/bandeiras/banescard-visa.png) |
| Banese Card | `banese-card` | [svg](./logos/bandeiras/banese-card.svg) · [png](./logos/bandeiras/banese-card.png) |
| Banricompras | `banricompras` | [svg](./logos/bandeiras/banricompras.svg) · [png](./logos/bandeiras/banricompras.png) |
| BNB Clube Card | `bnb-clube-card` | [svg](./logos/bandeiras/bnb-clube-card.svg) · [png](./logos/bandeiras/bnb-clube-card.png) |
| BNCard | `bncard` | [png](./logos/bandeiras/bncard.png) (baixa resolução) |
| BrasilCard | `brasilcard` | [svg](./logos/bandeiras/brasilcard.svg) · [png](./logos/bandeiras/brasilcard.png) |
| BTG Pay | `btg-pay` | [svg](./logos/bandeiras/btg-pay.svg) · [png](./logos/bandeiras/btg-pay.png) |
| Cabal | `cabal` | [svg](./logos/bandeiras/cabal.svg) · [png](./logos/bandeiras/cabal.png) |
| Cirrus | `cirrus` | [svg](./logos/bandeiras/cirrus.svg) · [png](./logos/bandeiras/cirrus.png) |
| Credishop | `credishop` | [svg](./logos/bandeiras/credishop.svg) · [png](./logos/bandeiras/credishop.png) |
| CrediSis | `credisis` | [svg](./logos/bandeiras/credisis.svg) · [png](./logos/bandeiras/credisis.png) |
| Diners Club | `diners-club` | [svg](./logos/bandeiras/diners-club.svg) · [png](./logos/bandeiras/diners-club.png) |
| Discover | `discover` | [svg](./logos/bandeiras/discover.svg) · [png](./logos/bandeiras/discover.png) |
| DM (FortBrasil) | `dm-fortbrasil` | [png](./logos/bandeiras/dm-fortbrasil.png) |
| Dotz | `dotz` | [svg](./logos/bandeiras/dotz.svg) · [png](./logos/bandeiras/dotz.png) |
| Elo | `elo` | [svg](./logos/bandeiras/elo.svg) · [png](./logos/bandeiras/elo.png) |
| Fortbrasil | `fortbrasil` | [svg](./logos/bandeiras/fortbrasil.svg) · [png](./logos/bandeiras/fortbrasil.png) (marca anterior, veja `dm-fortbrasil`) |
| Hiper | `hiper` | [svg](./logos/bandeiras/hiper.svg) · [png](./logos/bandeiras/hiper.png) |
| Hipercard | `hipercard` | [svg](./logos/bandeiras/hipercard.svg) · [png](./logos/bandeiras/hipercard.png) |
| JCB | `jcb` | [svg](./logos/bandeiras/jcb.svg) · [png](./logos/bandeiras/jcb.png) |
| Mais! | `mais` | [svg](./logos/bandeiras/mais.svg) · [png](./logos/bandeiras/mais.png) |
| Mastercard | `mastercard` | [svg](./logos/bandeiras/mastercard.svg) · [png](./logos/bandeiras/mastercard.png) |
| Plus (PlusCard) | `plus` | [svg](./logos/bandeiras/plus.svg) · [png](./logos/bandeiras/plus.png) |
| UnionPay | `unionpay` | [svg](./logos/bandeiras/unionpay.svg) · [png](./logos/bandeiras/unionpay.png) |
| Visa | `visa` | [svg](./logos/bandeiras/visa.svg) · [png](./logos/bandeiras/visa.png) |

## Vouchers e benefícios

Cartões de alimentação, refeição, convênio, frota e crédito aceitos em redes próprias.

<img src="./previa/vouchers.png" alt="Logos de vouchers e cartões de benefícios" width="900">

<details>
<summary><strong>Ver a lista completa com os arquivos</strong></summary>

| Marca | `id` | Arquivos |
| --- | --- | --- |
| Abrapetite | `abrapetite` | [svg](./logos/vouchers/abrapetite.svg) · [png](./logos/vouchers/abrapetite.png) |
| Accredito | `accredito` | [svg](./logos/vouchers/accredito.svg) · [png](./logos/vouchers/accredito.png) |
| Alelo | `alelo` | [svg](./logos/vouchers/alelo.svg) · [png](./logos/vouchers/alelo.png) |
| Avancard | `avancard` | [svg](./logos/vouchers/avancard.svg) · [png](./logos/vouchers/avancard.png) |
| Banpará | `banpara` | [svg](./logos/vouchers/banpara.svg) · [png](./logos/vouchers/banpara.png) |
| Banricard | `banricard` | [svg](./logos/vouchers/banricard.svg) · [png](./logos/vouchers/banricard.png) |
| Ben | `ben` | [png](./logos/vouchers/ben.png) (baixa resolução) |
| BigCard | `bigcard` | [svg](./logos/vouchers/bigcard.svg) · [png](./logos/vouchers/bigcard.png) |
| Biq Benefícios | `biq` | [svg](./logos/vouchers/biq.svg) · [png](./logos/vouchers/biq.png) |
| BonusCred | `bonuscred` | [svg](./logos/vouchers/bonuscred.svg) · [png](./logos/vouchers/bonuscred.png) |
| Bpf | `bpf` | [png](./logos/vouchers/bpf.png) (baixa resolução) |
| BraxCard | `braxcard` | [svg](./logos/vouchers/braxcard.svg) · [png](./logos/vouchers/braxcard.png) |
| Caju | `caju` | [svg](./logos/vouchers/caju.svg) · [png](./logos/vouchers/caju.png) |
| Calcard | `calcard` | [png](./logos/vouchers/calcard.png) (baixa resolução; marca anterior, veja `ouze`) |
| CdcCard | `cdccard` | [svg](./logos/vouchers/cdccard.svg) · [png](./logos/vouchers/cdccard.png) |
| ComproCard | `comprocard` | [svg](./logos/vouchers/comprocard.svg) · [png](./logos/vouchers/comprocard.png) |
| Controllife | `controllife` | [png](./logos/vouchers/controllife.png) (baixa resolução) |
| ConvCard | `convcard` | [svg](./logos/vouchers/convcard.svg) · [png](./logos/vouchers/convcard.png) |
| Coopercred | `coopercred` | [png](./logos/vouchers/coopercred.png) (baixa resolução) |
| CrediAlimentação | `credialimentacao` | [png](./logos/vouchers/credialimentacao.png) (baixa resolução) |
| Credifarma | `credifarma` | [svg](./logos/vouchers/credifarma.svg) · [png](./logos/vouchers/credifarma.png) |
| Credpar | `credpar` | [svg](./logos/vouchers/credpar.svg) · [png](./logos/vouchers/credpar.png) |
| CredSystem | `credsystem` | [svg](./logos/vouchers/credsystem.svg) · [png](./logos/vouchers/credsystem.png) |
| Credz | `credz` | [svg](./logos/vouchers/credz.svg) · [png](./logos/vouchers/credz.png) |
| Croscard | `croscard` | [svg](./logos/vouchers/croscard.svg) · [png](./logos/vouchers/croscard.png) |
| Eovale | `eovale` | [svg](./logos/vouchers/eovale.svg) · [png](./logos/vouchers/eovale.png) |
| Eucard | `eucard` | [svg](./logos/vouchers/eucard.svg) · [png](./logos/vouchers/eucard.png) |
| Face Card | `face-card` | [svg](./logos/vouchers/face-card.svg) · [png](./logos/vouchers/face-card.png) |
| Flash | `flash` | [svg](./logos/vouchers/flash.svg) · [png](./logos/vouchers/flash.png) |
| Flexo Card | `flexo-card` | [svg](./logos/vouchers/flexo-card.svg) · [png](./logos/vouchers/flexo-card.png) |
| FortCard | `fortcard` | [png](./logos/vouchers/fortcard.png) (baixa resolução) |
| GoiasCard | `goiascard` | [svg](./logos/vouchers/goiascard.svg) · [png](./logos/vouchers/goiascard.png) |
| GoodCard | `goodcard` | [svg](./logos/vouchers/goodcard.svg) · [png](./logos/vouchers/goodcard.png) |
| Grandcard | `grandcard` | [svg](./logos/vouchers/grandcard.svg) · [png](./logos/vouchers/grandcard.png) |
| Green Benefícios | `green-beneficios` | [png](./logos/vouchers/green-beneficios.png) |
| GreenCard | `greencard` | [svg](./logos/vouchers/greencard.svg) · [png](./logos/vouchers/greencard.png) (marca anterior, veja `green-beneficios`) |
| IdealCard | `idealcard` | [svg](./logos/vouchers/idealcard.svg) · [png](./logos/vouchers/idealcard.png) |
| iFood Benefícios | `ifood-beneficios` | [svg](./logos/vouchers/ifood-beneficios.svg) · [png](./logos/vouchers/ifood-beneficios.png) |
| Lecard | `lecard` | [svg](./logos/vouchers/lecard.svg) · [png](./logos/vouchers/lecard.png) |
| Libercard | `libercard` | [svg](./logos/vouchers/libercard.svg) · [png](./logos/vouchers/libercard.png) |
| MaxxCard | `maxxcard` | [svg](./logos/vouchers/maxxcard.svg) · [png](./logos/vouchers/maxxcard.png) |
| Megavale | `megavale` | [svg](./logos/vouchers/megavale.svg) · [png](./logos/vouchers/megavale.png) |
| MettaCard | `mettacard` | [png](./logos/vouchers/mettacard.png) (baixa resolução) |
| MinasCred | `minascred` | [svg](./logos/vouchers/minascred.svg) · [png](./logos/vouchers/minascred.png) |
| NgvCred | `ngvcred` | [svg](./logos/vouchers/ngvcred.svg) · [png](./logos/vouchers/ngvcred.png) |
| NovoCard | `novocard` | [png](./logos/vouchers/novocard.png) (baixa resolução) |
| NutriCard | `nutricard` | [svg](./logos/vouchers/nutricard.svg) · [png](./logos/vouchers/nutricard.png) |
| Nutricash | `nutricash` | [svg](./logos/vouchers/nutricash.svg) · [png](./logos/vouchers/nutricash.png) |
| Ok Cartões | `ok-cartoes` | [png](./logos/vouchers/ok-cartoes.png) (baixa resolução) |
| Onecard | `onecard` | [svg](./logos/vouchers/onecard.svg) · [png](./logos/vouchers/onecard.png) |
| Onecard Multi (fundo escuro) | `onecard-fundo-escuro` | [png](./logos/vouchers/onecard-fundo-escuro.png) (para fundo escuro) |
| Ouze | `ouze` | [svg](./logos/vouchers/ouze.svg) · [png](./logos/vouchers/ouze.png) (para fundo escuro) |
| Personal Card | `personal-card` | [svg](./logos/vouchers/personal-card.svg) · [png](./logos/vouchers/personal-card.png) |
| Personal Card (fundo escuro) | `personal-card-fundo-escuro` | [svg](./logos/vouchers/personal-card-fundo-escuro.svg) · [png](./logos/vouchers/personal-card-fundo-escuro.png) (para fundo escuro) |
| Planvale | `planvale` | [svg](./logos/vouchers/planvale.svg) · [png](./logos/vouchers/planvale.png) |
| Pluxee | `pluxee` | [svg](./logos/vouchers/pluxee.svg) · [png](./logos/vouchers/pluxee.png) |
| Policard | `policard` | [svg](./logos/vouchers/policard.svg) · [png](./logos/vouchers/policard.png) |
| Ponto Certo | `ponto-certo` | [svg](./logos/vouchers/ponto-certo.svg) · [png](./logos/vouchers/ponto-certo.png) |
| Praticard | `praticard` | [png](./logos/vouchers/praticard.png) (baixa resolução) |
| Realcard | `realcard` | [svg](./logos/vouchers/realcard.svg) · [png](./logos/vouchers/realcard.png) |
| Rede Compras | `rede-compras` | [svg](./logos/vouchers/rede-compras.svg) · [png](./logos/vouchers/rede-compras.png) |
| RomCard | `romcard` | [svg](./logos/vouchers/romcard.svg) · [png](./logos/vouchers/romcard.png) |
| Senff | `senff` | [svg](./logos/vouchers/senff.svg) · [png](./logos/vouchers/senff.png) |
| SinCard | `sincard` | [svg](./logos/vouchers/sincard.svg) · [png](./logos/vouchers/sincard.png) |
| Sodexo (marca antiga) | `sodexo` | [svg](./logos/vouchers/sodexo.svg) · [png](./logos/vouchers/sodexo.png) |
| Softnex | `softnex` | [svg](./logos/vouchers/softnex.svg) · [png](./logos/vouchers/softnex.png) |
| Soma | `soma` | [png](./logos/vouchers/soma.png) (baixa resolução) |
| SoroCred | `sorocred` | [svg](./logos/vouchers/sorocred.svg) · [png](./logos/vouchers/sorocred.png) |
| Swile | `swile` | [svg](./logos/vouchers/swile.svg) · [png](./logos/vouchers/swile.png) |
| Syspro Card | `syspro-card` | [svg](./logos/vouchers/syspro-card.svg) · [png](./logos/vouchers/syspro-card.png) |
| System Farma | `system-farma` | [svg](./logos/vouchers/system-farma.svg) · [png](./logos/vouchers/system-farma.png) |
| Ticket | `ticket` | [svg](./logos/vouchers/ticket.svg) · [png](./logos/vouchers/ticket.png) |
| Ticket Log | `ticket-log` | [svg](./logos/vouchers/ticket-log.svg) · [png](./logos/vouchers/ticket-log.png) |
| TrioCard | `triocard` | [svg](./logos/vouchers/triocard.svg) · [png](./logos/vouchers/triocard.png) |
| UneoCard | `uneocard` | [png](./logos/vouchers/uneocard.png) (baixa resolução) |
| Unik | `unik` | [png](./logos/vouchers/unik.png) (baixa resolução) |
| Up Brasil (Up Plan) | `up-brasil` | [svg](./logos/vouchers/up-brasil.svg) · [png](./logos/vouchers/up-brasil.png) |
| Usecred | `usecred` | [svg](./logos/vouchers/usecred.svg) · [png](./logos/vouchers/usecred.png) |
| Vale Card | `vale-card` | [svg](./logos/vouchers/vale-card.svg) · [png](./logos/vouchers/vale-card.png) |
| Vale Shop | `vale-shop` | [png](./logos/vouchers/vale-shop.png) (baixa resolução) |
| Valemais | `valemais` | [png](./logos/vouchers/valemais.png) (baixa resolução) |
| Vegas | `vegas` | [svg](./logos/vouchers/vegas.svg) · [png](./logos/vouchers/vegas.png) |
| Verde Card | `verde-card` | [svg](./logos/vouchers/verde-card.svg) · [png](./logos/vouchers/verde-card.png) |
| Vero Pay | `vero-pay` | [png](./logos/vouchers/vero-pay.png) (baixa resolução) |
| Verocard | `verocard` | [svg](./logos/vouchers/verocard.svg) · [png](./logos/vouchers/verocard.png) |
| Verocard (fundo escuro) | `verocard-fundo-escuro` | [svg](./logos/vouchers/verocard-fundo-escuro.svg) · [png](./logos/vouchers/verocard-fundo-escuro.png) (para fundo escuro) |
| Verocheque | `verocheque` | [png](./logos/vouchers/verocheque.png) (baixa resolução) |
| Viasoft Pay | `viasoft-pay` | [svg](./logos/vouchers/viasoft-pay.svg) · [png](./logos/vouchers/viasoft-pay.png) |
| Volus | `volus` | [svg](./logos/vouchers/volus.svg) · [png](./logos/vouchers/volus.png) |
| VR | `vr` | [svg](./logos/vouchers/vr.svg) · [png](./logos/vouchers/vr.png) |
| VS Card | `vs-card` | [svg](./logos/vouchers/vs-card.svg) · [png](./logos/vouchers/vs-card.png) |

</details>

## Adquirentes

<img src="./previa/adquirentes.png" alt="Logos de adquirentes" width="800">

| Instituição | `id` | COMPE | Arquivos |
| --- | --- | --- | --- |
| Adyen | `adyen` | — | [svg](./logos/adquirentes/adyen.svg) · [png](./logos/adquirentes/adyen.png) |
| Afinz | `afinz` | — | [png](./logos/adquirentes/afinz.png) |
| Ágilli | `agilli` | — | [png](./logos/adquirentes/agilli.png) |
| Bin (Fiserv) | `bin` | — | [svg](./logos/adquirentes/bin.svg) · [png](./logos/adquirentes/bin.png) |
| Bolt | `bolt` | — | [svg](./logos/adquirentes/bolt.svg) · [png](./logos/adquirentes/bolt.png) |
| BS2 Payments (antiga Adiq) | `bs2-payments` | — | [png](./logos/adquirentes/bs2-payments.png) |
| Checkout.com | `checkout-com` | — | [svg](./logos/adquirentes/checkout-com.svg) · [png](./logos/adquirentes/checkout-com.png) |
| Cielo | `cielo` | 362 | [svg](./logos/adquirentes/cielo.svg) · [png](./logos/adquirentes/cielo.png) |
| Dock | `dock` | 301 | [svg](./logos/adquirentes/dock.svg) · [png](./logos/adquirentes/dock.png) |
| Elavon | `elavon` | — | [svg](./logos/adquirentes/elavon.svg) · [png](./logos/adquirentes/elavon.png) |
| Getnet | `getnet` | 703 | [svg](./logos/adquirentes/getnet.svg) · [png](./logos/adquirentes/getnet.png) |
| Global Payments | `global-payments` | — | [svg](./logos/adquirentes/global-payments.svg) · [png](./logos/adquirentes/global-payments.png) |
| InfinitePay | `infinitepay` | 542 | [svg](./logos/adquirentes/infinitepay.svg) · [png](./logos/adquirentes/infinitepay.png) |
| Inter Pag (antiga Granito) | `inter-pag` | — | [png](./logos/adquirentes/inter-pag.png) |
| Listo | `listo` | 397 | [svg](./logos/adquirentes/listo.svg) · [png](./logos/adquirentes/listo.png) |
| Mercado Pago | `mercado-pago` | 323, 518 | [svg](./logos/adquirentes/mercado-pago.svg) · [png](./logos/adquirentes/mercado-pago.png) |
| Mulvi Pay (Banese) | `mulvi` | — | [svg](./logos/adquirentes/mulvi.svg) · [png](./logos/adquirentes/mulvi.png) |
| OWN Financial | `own` | — | [png](./logos/adquirentes/own.png) |
| Pag.aí | `pag-ai` | — | [svg](./logos/adquirentes/pag-ai.svg) · [png](./logos/adquirentes/pag-ai.png) |
| PagBank | `pagbank` | 290 | [svg](./logos/adquirentes/pagbank.svg) · [png](./logos/adquirentes/pagbank.png) |
| PayPal | `paypal` | — | [svg](./logos/adquirentes/paypal.svg) · [png](./logos/adquirentes/paypal.png) |
| PicPay | `picpay` | 079, 380, 469 | [svg](./logos/adquirentes/picpay.svg) · [png](./logos/adquirentes/picpay.png) |
| Pinfinance (antigo Pinbank) | `pinfinance` | 529 | [svg](./logos/adquirentes/pinfinance.svg) · [png](./logos/adquirentes/pinfinance.png) |
| Pinfinance (fundo escuro) | `pinfinance-fundo-escuro` | — | [svg](./logos/adquirentes/pinfinance-fundo-escuro.svg) · [png](./logos/adquirentes/pinfinance-fundo-escuro.png) (para fundo escuro) |
| Planet | `planet` | — | [svg](./logos/adquirentes/planet.svg) · [png](./logos/adquirentes/planet.png) |
| Rede | `rede` | — | [svg](./logos/adquirentes/rede.svg) · [png](./logos/adquirentes/rede.png) |
| Redeflex | `redeflex` | — | [svg](./logos/adquirentes/redeflex.svg) · [png](./logos/adquirentes/redeflex.png) |
| Rendimento Pay | `rendimento-pay` | — | [png](./logos/adquirentes/rendimento-pay.png) |
| SafraPay | `safrapay` | — | [svg](./logos/adquirentes/safrapay.svg) · [png](./logos/adquirentes/safrapay.png) |
| Saque e Pague | `saque-e-pague` | — | [png](./logos/adquirentes/saque-e-pague.png) |
| Sipag (Sicoob) | `sipag` | — | [png](./logos/adquirentes/sipag.png) |
| Stone | `stone` | 197, 672 | [svg](./logos/adquirentes/stone.svg) · [png](./logos/adquirentes/stone.png) |
| Stripe | `stripe` | — | [svg](./logos/adquirentes/stripe.svg) · [png](./logos/adquirentes/stripe.png) |
| SumUp | `sumup` | 404 | [svg](./logos/adquirentes/sumup.svg) · [png](./logos/adquirentes/sumup.png) |
| Tribanco | `tribanco` | 634 | [svg](./logos/adquirentes/tribanco.svg) · [png](./logos/adquirentes/tribanco.png) |
| Unlimit | `unlimit` | — | [svg](./logos/adquirentes/unlimit.svg) · [png](./logos/adquirentes/unlimit.png) |
| Vero (Banrisul) | `vero` | — | [svg](./logos/adquirentes/vero.svg) · [png](./logos/adquirentes/vero.png) |
| Worldpay | `worldpay` | — | [svg](./logos/adquirentes/worldpay.svg) · [png](./logos/adquirentes/worldpay.png) |

## Subadquirentes

<img src="./previa/subadquirentes.png" alt="Logos de subadquirentes" width="900">

Aqui estão subadquirentes, gateways, plataformas de venda e empresas de parcelamento que processam pagamentos por meio de uma adquirente.

<details>
<summary><strong>Ver a lista completa com os arquivos</strong></summary>

| Marca | `id` | Arquivos |
| --- | --- | --- |
| AbexPay | `abexpay` | [png](./logos/subadquirentes/abexpay.png) |
| Akirede | `akirede` | [png](./logos/subadquirentes/akirede.png) |
| APOIA.se | `apoia-se` | [svg](./logos/subadquirentes/apoia-se.svg) · [png](./logos/subadquirentes/apoia-se.png) |
| Appmax | `appmax` | [svg](./logos/subadquirentes/appmax.svg) · [png](./logos/subadquirentes/appmax.png) |
| Asaas | `asaas` | [svg](./logos/subadquirentes/asaas.svg) · [png](./logos/subadquirentes/asaas.png) |
| Assiny | `assiny` | [png](./logos/subadquirentes/assiny.png) |
| Asteroide | `asteroide` | [png](./logos/subadquirentes/asteroide.png) (para fundo escuro) |
| B23 Parcelamentos | `b23-parcelamentos` | [png](./logos/subadquirentes/b23-parcelamentos.png) |
| Banco Pan | `banco-pan` | [svg](./logos/subadquirentes/banco-pan.svg) · [png](./logos/subadquirentes/banco-pan.png) |
| Barte | `barte` | [svg](./logos/subadquirentes/barte.svg) · [png](./logos/subadquirentes/barte.png) |
| Bee2Pay | `bee2pay` | [svg](./logos/subadquirentes/bee2pay.svg) · [png](./logos/subadquirentes/bee2pay.png) |
| Beeteller | `beeteller` | [svg](./logos/subadquirentes/beeteller.svg) · [png](./logos/subadquirentes/beeteller.png) |
| Belluno Pagamentos | `belluno` | [png](./logos/subadquirentes/belluno.png) (para fundo escuro) |
| Bemfácil | `bemfacil` | [png](./logos/subadquirentes/bemfacil.png) |
| Bemobi | `bemobi` | [png](./logos/subadquirentes/bemobi.png) |
| BigPag | `bigpag` | [png](./logos/subadquirentes/bigpag.png) |
| Blu | `blu` | [svg](./logos/subadquirentes/blu.svg) · [png](./logos/subadquirentes/blu.png) |
| Brasil Cash | `brasil-cash` | [png](./logos/subadquirentes/brasil-cash.png) |
| BS2 Payments (antiga Adiq) | `bs2-payments` | [png](./logos/subadquirentes/bs2-payments.png) |
| BTG Pactual | `btg-pactual` | [svg](./logos/subadquirentes/btg-pactual.svg) · [png](./logos/subadquirentes/btg-pactual.png) |
| Cakto | `cakto` | [svg](./logos/subadquirentes/cakto.svg) · [png](./logos/subadquirentes/cakto.png) |
| Capim | `capim` | [svg](./logos/subadquirentes/capim.svg) · [png](./logos/subadquirentes/capim.png) |
| Cappta | `cappta` | [png](./logos/subadquirentes/cappta.png) |
| Car10 | `car10` | [png](./logos/subadquirentes/car10.png) (baixa resolução) |
| Cartpanda | `cartpanda` | [svg](./logos/subadquirentes/cartpanda.svg) · [png](./logos/subadquirentes/cartpanda.png) |
| Cartwave | `cartwave` | [png](./logos/subadquirentes/cartwave.png) |
| Casa do Crédito | `casa-do-credito` | [png](./logos/subadquirentes/casa-do-credito.png) |
| CDX Auto | `cdx-auto` | [png](./logos/subadquirentes/cdx-auto.png) |
| Celcoin | `celcoin` | [svg](./logos/subadquirentes/celcoin.svg) · [png](./logos/subadquirentes/celcoin.png) |
| Center Pag | `center-pag` | [svg](./logos/subadquirentes/center-pag.svg) · [png](./logos/subadquirentes/center-pag.png) |
| Codepay | `codepay` | [svg](./logos/subadquirentes/codepay.svg) · [png](./logos/subadquirentes/codepay.png) |
| ComproPay | `compropay` | [svg](./logos/subadquirentes/compropay.svg) · [png](./logos/subadquirentes/compropay.png) |
| Contabilizei | `contabilizei` | [svg](./logos/subadquirentes/contabilizei.svg) · [png](./logos/subadquirentes/contabilizei.png) |
| Credpag | `credpag` | [png](./logos/subadquirentes/credpag.png) |
| Cronos | `cronos` | [svg](./logos/subadquirentes/cronos.svg) · [png](./logos/subadquirentes/cronos.png) |
| DeltaPag | `deltapag` | [png](./logos/subadquirentes/deltapag.png) |
| Divibank | `divibank` | [png](./logos/subadquirentes/divibank.png) (para fundo escuro) |
| dLocal | `dlocal` | [svg](./logos/subadquirentes/dlocal.svg) · [png](./logos/subadquirentes/dlocal.png) |
| DM (DMCard) | `dm` | [svg](./logos/subadquirentes/dm.svg) · [png](./logos/subadquirentes/dm.png) |
| DNA Pagamentos | `dna-pagamentos` | [png](./logos/subadquirentes/dna-pagamentos.png) (para fundo escuro) |
| DOK Despachante | `dok` | [svg](./logos/subadquirentes/dok.svg) · [png](./logos/subadquirentes/dok.png) |
| EBANX | `ebanx` | [svg](./logos/subadquirentes/ebanx.svg) · [png](./logos/subadquirentes/ebanx.png) |
| EBW Bank | `ebw-bank` | [png](./logos/subadquirentes/ebw-bank.png) |
| EDANPAY | `edanpay` | [png](./logos/subadquirentes/edanpay.png) (para fundo escuro) |
| Efí | `efi` | [svg](./logos/subadquirentes/efi.svg) · [png](./logos/subadquirentes/efi.png) |
| Europag | `europag` | [png](./logos/subadquirentes/europag.png) (para fundo escuro) |
| EvoluServices | `evoluservices` | [png](./logos/subadquirentes/evoluservices.png) |
| Fix Pay | `fix-pay` | [svg](./logos/subadquirentes/fix-pay.svg) · [png](./logos/subadquirentes/fix-pay.png) |
| Flypay | `flypay` | [svg](./logos/subadquirentes/flypay.svg) · [png](./logos/subadquirentes/flypay.png) |
| Frogway (Frogpay) | `frogway` | [png](./logos/subadquirentes/frogway.png) |
| Geopagos | `geopagos` | [svg](./logos/subadquirentes/geopagos.svg) · [png](./logos/subadquirentes/geopagos.png) (para fundo escuro) |
| Giro Pagamentos | `giro-pagamentos` | [png](./logos/subadquirentes/giro-pagamentos.png) |
| Greenn Pay | `greenn` | [svg](./logos/subadquirentes/greenn.svg) · [png](./logos/subadquirentes/greenn.png) |
| GregPay | `gregpay` | [png](./logos/subadquirentes/gregpay.png) (para fundo escuro) |
| Gringo | `gringo` | [png](./logos/subadquirentes/gringo.png) |
| HeroSpark | `herospark` | [svg](./logos/subadquirentes/herospark.svg) · [png](./logos/subadquirentes/herospark.png) |
| Hotmart | `hotmart` | [svg](./logos/subadquirentes/hotmart.svg) · [png](./logos/subadquirentes/hotmart.png) |
| Hubla | `hubla` | [png](./logos/subadquirentes/hubla.png) |
| Hyperlocal | `hyperlocal` | [png](./logos/subadquirentes/hyperlocal.png) |
| iPag | `ipag` | [png](./logos/subadquirentes/ipag.png) |
| iugu | `iugu` | [svg](./logos/subadquirentes/iugu.svg) · [png](./logos/subadquirentes/iugu.png) |
| KeyPay | `keypay` | [png](./logos/subadquirentes/keypay.png) (baixa resolução) |
| Kiwify | `kiwify` | [svg](./logos/subadquirentes/kiwify.svg) · [png](./logos/subadquirentes/kiwify.png) |
| Kredit Pagamentos | `kredit` | [png](./logos/subadquirentes/kredit.png) |
| Lastlink | `lastlink` | [png](./logos/subadquirentes/lastlink.png) |
| Lend4U (antiga Lendpay) | `lend4u` | [svg](./logos/subadquirentes/lend4u.svg) · [png](./logos/subadquirentes/lend4u.png) |
| Lera Bank | `lera-bank` | [png](./logos/subadquirentes/lera-bank.png) (para fundo escuro) |
| LigaSegura | `ligasegura` | [png](./logos/subadquirentes/ligasegura.png) |
| LogPro | `logpro` | [png](./logos/subadquirentes/logpro.png) |
| Lucree | `lucree` | [png](./logos/subadquirentes/lucree.png) |
| LW Tecnologia | `lw-tecnologia` | [svg](./logos/subadquirentes/lw-tecnologia.svg) · [png](./logos/subadquirentes/lw-tecnologia.png) |
| Lyra | `lyra` | [svg](./logos/subadquirentes/lyra.svg) · [png](./logos/subadquirentes/lyra.png) |
| LyTex Pagamentos | `lytex` | [png](./logos/subadquirentes/lytex.png) |
| MagaluPay | `magalupay` | [svg](./logos/subadquirentes/magalupay.svg) · [png](./logos/subadquirentes/magalupay.png) |
| MaisTODOS | `maistodos` | [png](./logos/subadquirentes/maistodos.png) |
| Malga | `malga` | [svg](./logos/subadquirentes/malga.svg) · [png](./logos/subadquirentes/malga.png) |
| Maupi | `maupi` | [png](./logos/subadquirentes/maupi.png) |
| Meep | `meep` | [svg](./logos/subadquirentes/meep.svg) · [png](./logos/subadquirentes/meep.png) |
| Mercado Pago | `mercado-pago` | [svg](./logos/subadquirentes/mercado-pago.svg) · [png](./logos/subadquirentes/mercado-pago.png) |
| Moka Pay | `moka-pay` | [png](./logos/subadquirentes/moka-pay.png) |
| Monetizze | `monetizze` | [png](./logos/subadquirentes/monetizze.png) |
| Montanari Tecnologia | `montanari` | [png](./logos/subadquirentes/montanari.png) |
| Mooz | `mooz` | [svg](./logos/subadquirentes/mooz.svg) · [png](./logos/subadquirentes/mooz.png) |
| Mr Pay | `mr-pay` | [svg](./logos/subadquirentes/mr-pay.svg) · [png](./logos/subadquirentes/mr-pay.png) |
| Multicom | `multicom` | [png](./logos/subadquirentes/multicom.png) |
| Mulvi Pay | `mulvi-pay` | [svg](./logos/subadquirentes/mulvi-pay.svg) · [png](./logos/subadquirentes/mulvi-pay.png) |
| Muse | `muse` | [svg](./logos/subadquirentes/muse.svg) · [png](./logos/subadquirentes/muse.png) |
| Nayax | `nayax` | [svg](./logos/subadquirentes/nayax.svg) · [png](./logos/subadquirentes/nayax.png) |
| Neo Pay | `neo-pay` | [png](./logos/subadquirentes/neo-pay.png) |
| NetCred | `netcred` | [png](./logos/subadquirentes/netcred.png) |
| Nuvei | `nuvei` | [svg](./logos/subadquirentes/nuvei.svg) · [png](./logos/subadquirentes/nuvei.png) |
| Nuvemshop | `nuvemshop` | [png](./logos/subadquirentes/nuvemshop.png) |
| Nuvende | `nuvende` | [svg](./logos/subadquirentes/nuvende.svg) · [png](./logos/subadquirentes/nuvende.png) |
| Online IPS | `online-ips` | [png](./logos/subadquirentes/online-ips.png) (para fundo escuro) |
| Origam | `origam` | [svg](./logos/subadquirentes/origam.svg) · [png](./logos/subadquirentes/origam.png) |
| Pagali | `pagali` | [svg](./logos/subadquirentes/pagali.svg) · [png](./logos/subadquirentes/pagali.png) |
| Pagar.me | `pagar-me` | [svg](./logos/subadquirentes/pagar-me.svg) · [png](./logos/subadquirentes/pagar-me.png) |
| Pagare | `pagare` | [png](./logos/subadquirentes/pagare.png) |
| PagBank | `pagbank` | [svg](./logos/subadquirentes/pagbank.svg) · [png](./logos/subadquirentes/pagbank.png) |
| PagBrasil | `pagbrasil` | [png](./logos/subadquirentes/pagbrasil.png) |
| Pagmoda | `pagmoda` | [png](./logos/subadquirentes/pagmoda.png) |
| PagPlan | `pagplan` | [svg](./logos/subadquirentes/pagplan.svg) · [png](./logos/subadquirentes/pagplan.png) |
| PagPós | `pagpos` | [png](./logos/subadquirentes/pagpos.png) |
| Pagsmile | `pagsmile` | [svg](./logos/subadquirentes/pagsmile.svg) · [png](./logos/subadquirentes/pagsmile.png) |
| PagueVeloz | `pagueveloz` | [svg](./logos/subadquirentes/pagueveloz.svg) · [png](./logos/subadquirentes/pagueveloz.png) |
| Parcela Express (PEX) | `parcela-express` | [png](./logos/subadquirentes/parcela-express.png) (para fundo escuro) |
| Parcelamos Tudo | `parcelamos-tudo` | [svg](./logos/subadquirentes/parcelamos-tudo.svg) · [png](./logos/subadquirentes/parcelamos-tudo.png) |
| Parcele Agora | `parcele-agora` | [png](./logos/subadquirentes/parcele-agora.png) |
| Passou Ganhou | `passou-ganhou` | [svg](./logos/subadquirentes/passou-ganhou.svg) · [png](./logos/subadquirentes/passou-ganhou.png) |
| PayGo | `paygo` | [png](./logos/subadquirentes/paygo.png) |
| Paynet | `paynet` | [svg](./logos/subadquirentes/paynet.svg) · [png](./logos/subadquirentes/paynet.png) |
| PayPal | `paypal` | [svg](./logos/subadquirentes/paypal.svg) · [png](./logos/subadquirentes/paypal.png) |
| PAYPI | `paypi` | [svg](./logos/subadquirentes/paypi.svg) · [png](./logos/subadquirentes/paypi.png) |
| Payt | `payt` | [svg](./logos/subadquirentes/payt.svg) · [png](./logos/subadquirentes/payt.png) |
| Paytime | `paytime` | [svg](./logos/subadquirentes/paytime.svg) · [png](./logos/subadquirentes/paytime.png) |
| PayUP | `payup` | [svg](./logos/subadquirentes/payup.svg) · [png](./logos/subadquirentes/payup.png) |
| Perfect Pay | `perfect-pay` | [png](./logos/subadquirentes/perfect-pay.png) |
| PicPay | `picpay` | [svg](./logos/subadquirentes/picpay.svg) · [png](./logos/subadquirentes/picpay.png) |
| Pink Cash (antiga Pink Pay) | `pink-cash` | [png](./logos/subadquirentes/pink-cash.png) |
| PinPag | `pinpag` | [svg](./logos/subadquirentes/pinpag.svg) · [png](./logos/subadquirentes/pinpag.png) |
| PixPay | `pixpay` | [png](./logos/subadquirentes/pixpay.png) |
| PJBank | `pjbank` | [svg](./logos/subadquirentes/pjbank.svg) · [png](./logos/subadquirentes/pjbank.png) (para fundo escuro) |
| Pocket Pay | `pocket-pay` | [png](./logos/subadquirentes/pocket-pay.png) |
| PowerPay | `powerpay` | [png](./logos/subadquirentes/powerpay.png) |
| PPRO | `ppro` | [svg](./logos/subadquirentes/ppro.svg) · [png](./logos/subadquirentes/ppro.png) |
| ProntoPaguei | `prontopaguei` | [svg](./logos/subadquirentes/prontopaguei.svg) · [png](./logos/subadquirentes/prontopaguei.png) |
| Rapyd (antiga PayU) | `rapyd` | [png](./logos/subadquirentes/rapyd.png) |
| RecargaPay | `recargapay` | [svg](./logos/subadquirentes/recargapay.svg) · [png](./logos/subadquirentes/recargapay.png) |
| RecebeAqui | `recebeaqui` | [png](./logos/subadquirentes/recebeaqui.png) |
| RP3 Pay | `rp3-pay` | [svg](./logos/subadquirentes/rp3-pay.svg) · [png](./logos/subadquirentes/rp3-pay.png) |
| Safe2Pay | `safe2pay` | [png](./logos/subadquirentes/safe2pay.png) |
| Serveloja | `serveloja` | [svg](./logos/subadquirentes/serveloja.svg) · [png](./logos/subadquirentes/serveloja.png) |
| Serveloja (símbolo) | `serveloja-simbolo` | [svg](./logos/subadquirentes/serveloja-simbolo.svg) · [png](./logos/subadquirentes/serveloja-simbolo.png) |
| Simpay | `simpay` | [png](./logos/subadquirentes/simpay.png) |
| Sistematize | `sistematize` | [png](./logos/subadquirentes/sistematize.png) |
| Smart Pagamentos | `smart-pagamentos` | [svg](./logos/subadquirentes/smart-pagamentos.svg) · [png](./logos/subadquirentes/smart-pagamentos.png) |
| Solutions One | `solutions-one` | [png](./logos/subadquirentes/solutions-one.png) |
| Sopague | `sopague` | [png](./logos/subadquirentes/sopague.png) |
| Soulpay | `soulpay` | [svg](./logos/subadquirentes/soulpay.svg) · [png](./logos/subadquirentes/soulpay.png) |
| Stark Bank | `stark-bank` | [png](./logos/subadquirentes/stark-bank.png) |
| SumUp | `sumup` | [svg](./logos/subadquirentes/sumup.svg) · [png](./logos/subadquirentes/sumup.png) |
| Ticket and Go | `ticket-and-go` | [svg](./logos/subadquirentes/ticket-and-go.svg) · [png](./logos/subadquirentes/ticket-and-go.png) |
| Tuna | `tuna` | [svg](./logos/subadquirentes/tuna.svg) · [png](./logos/subadquirentes/tuna.png) (para fundo escuro) |
| Up Vendas | `up-vendas` | [png](./logos/subadquirentes/up-vendas.png) |
| UvviPague | `uvvipague` | [png](./logos/subadquirentes/uvvipague.png) |
| Valorem | `valorem` | [png](./logos/subadquirentes/valorem.png) (para fundo escuro) |
| Valori | `valori` | [png](./logos/subadquirentes/valori.png) |
| Vindi (Yapay) | `vindi` | [svg](./logos/subadquirentes/vindi.svg) · [png](./logos/subadquirentes/vindi.png) |
| WisePay | `wisepay` | [png](./logos/subadquirentes/wisepay.png) |
| XPay (antiga 2M Payments) | `xpay` | [png](./logos/subadquirentes/xpay.png) |
| Yever | `yever` | [svg](./logos/subadquirentes/yever.svg) · [png](./logos/subadquirentes/yever.png) |
| YumePay | `yumepay` | [svg](./logos/subadquirentes/yumepay.svg) · [png](./logos/subadquirentes/yumepay.png) |
| Zapay | `zapay` | [png](./logos/subadquirentes/zapay.png) |
| Zig | `zig` | [png](./logos/subadquirentes/zig.png) (baixa resolução) |
| Zignet | `zignet` | [png](./logos/subadquirentes/zignet.png) |
| Zoop | `zoop` | [svg](./logos/subadquirentes/zoop.svg) · [png](./logos/subadquirentes/zoop.png) |

</details>

## Carteiras digitais

<img src="./previa/carteiras-digitais.png" alt="Logos de carteiras digitais" width="900">

| Marca | `id` | Arquivos |
| --- | --- | --- |
| 99Pay | `99pay` | [svg](./logos/carteiras-digitais/99pay.svg) · [png](./logos/carteiras-digitais/99pay.png) |
| Airtm | `airtm` | [svg](./logos/carteiras-digitais/airtm.svg) · [png](./logos/carteiras-digitais/airtm.png) |
| Alipay | `alipay` | [png](./logos/carteiras-digitais/alipay.png) |
| Apple Pay | `apple-pay` | [svg](./logos/carteiras-digitais/apple-pay.svg) · [png](./logos/carteiras-digitais/apple-pay.png) |
| AstroPay | `astropay` | [svg](./logos/carteiras-digitais/astropay.svg) · [png](./logos/carteiras-digitais/astropay.png) |
| Casas Bahia Pay | `casas-bahia-pay` | [svg](./logos/carteiras-digitais/casas-bahia-pay.svg) · [png](./logos/carteiras-digitais/casas-bahia-pay.png) |
| Google Pay | `google-pay` | [png](./logos/carteiras-digitais/google-pay.png) |
| MagaluPay | `magalupay` | [svg](./logos/carteiras-digitais/magalupay.svg) · [png](./logos/carteiras-digitais/magalupay.png) |
| Méliuz | `meliuz` | [svg](./logos/carteiras-digitais/meliuz.svg) · [png](./logos/carteiras-digitais/meliuz.png) |
| Mercado Pago | `mercado-pago` | [svg](./logos/carteiras-digitais/mercado-pago.svg) · [png](./logos/carteiras-digitais/mercado-pago.png) |
| Neteller | `neteller` | [png](./logos/carteiras-digitais/neteller.png) |
| Nomad | `nomad` | [svg](./logos/carteiras-digitais/nomad.svg) · [png](./logos/carteiras-digitais/nomad.png) |
| PagBank | `pagbank` | [svg](./logos/carteiras-digitais/pagbank.svg) · [png](./logos/carteiras-digitais/pagbank.png) |
| PayPal | `paypal` | [svg](./logos/carteiras-digitais/paypal.svg) · [png](./logos/carteiras-digitais/paypal.png) |
| PicPay | `picpay` | [svg](./logos/carteiras-digitais/picpay.svg) · [png](./logos/carteiras-digitais/picpay.png) |
| RecargaPay | `recargapay` | [svg](./logos/carteiras-digitais/recargapay.svg) · [png](./logos/carteiras-digitais/recargapay.png) |
| Revolut | `revolut` | [svg](./logos/carteiras-digitais/revolut.svg) · [png](./logos/carteiras-digitais/revolut.png) |
| Samsung Pay | `samsung-pay` | [svg](./logos/carteiras-digitais/samsung-pay.svg) · [png](./logos/carteiras-digitais/samsung-pay.png) |
| Shopee (Monee) | `shopee` | [svg](./logos/carteiras-digitais/shopee.svg) · [png](./logos/carteiras-digitais/shopee.png) |
| Skrill | `skrill` | [png](./logos/carteiras-digitais/skrill.png) |
| WeChat Pay (Weixin Pay) | `wechat-pay` | [svg](./logos/carteiras-digitais/wechat-pay.svg) · [png](./logos/carteiras-digitais/wechat-pay.png) |
| Wise | `wise` | [svg](./logos/carteiras-digitais/wise.svg) · [png](./logos/carteiras-digitais/wise.png) |

## Meios de pagamento

<img src="./previa/meios-de-pagamento.png" alt="Pix, Boleto, Apple Pay, Google Pay e Samsung Pay" width="750">

| Marca | `id` | Arquivos |
| --- | --- | --- |
| Apple Pay | `apple-pay` | [svg](./logos/meios-de-pagamento/apple-pay.svg) · [png](./logos/meios-de-pagamento/apple-pay.png) |
| Boleto | `boleto` | [svg](./logos/meios-de-pagamento/boleto.svg) · [png](./logos/meios-de-pagamento/boleto.png) |
| Google Pay | `google-pay` | [png](./logos/meios-de-pagamento/google-pay.png) |
| Google Pay (texto cinza) | `google-pay-cinza` | [svg](./logos/meios-de-pagamento/google-pay-cinza.svg) · [png](./logos/meios-de-pagamento/google-pay-cinza.png) |
| Pix | `pix` | [svg](./logos/meios-de-pagamento/pix.svg) · [png](./logos/meios-de-pagamento/pix.png) |
| Pix (texto preto) | `pix-preto` | [png](./logos/meios-de-pagamento/pix-preto.png) |
| Samsung Pay | `samsung-pay` | [svg](./logos/meios-de-pagamento/samsung-pay.svg) · [png](./logos/meios-de-pagamento/samsung-pay.png) |

O [manual do Banco Central](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/I_manual_uso_marca_pix.pdf) indica como preferencial a versão com símbolo verde e texto cinza, que aqui é o `pix`. A versão com texto preto continua disponível como `pix-preto`.

## Criptomoedas

<img src="./previa/cripto.png" alt="Bitcoin, BRLA, BRZ, USDC e USDT" width="900">

USDT e USDC acompanham o dólar. BRZ e BRLA acompanham o real.

| Marca | `id` | Arquivos |
| --- | --- | --- |
| Bitcoin (BTC) | `bitcoin` | [svg](./logos/cripto/bitcoin.svg) · [png](./logos/cripto/bitcoin.png) |
| BRLA (Avenia) | `brla` | [png](./logos/cripto/brla.png) |
| BRZ (Transfero) | `brz` | [svg](./logos/cripto/brz.svg) · [png](./logos/cripto/brz.png) |
| USDC (USD Coin) | `usdc` | [svg](./logos/cripto/usdc.svg) · [png](./logos/cripto/usdc.png) |
| USDT (Tether) | `usdt` | [svg](./logos/cripto/usdt.svg) · [png](./logos/cripto/usdt.png) |

## Recargas e serviços digitais

<img src="./previa/recargas.png" alt="Logos de empresas de recarga e serviços digitais" width="860">

Empresas de recarga de celular, gift cards e distribuição de créditos e serviços digitais.

| Marca | `id` | Arquivos |
| --- | --- | --- |
| Bemobi | `bemobi` | [png](./logos/recargas/bemobi.png) |
| Cardway | `cardway` | [svg](./logos/recargas/cardway.svg) · [png](./logos/recargas/cardway.png) |
| Celcoin | `celcoin` | [svg](./logos/recargas/celcoin.svg) · [png](./logos/recargas/celcoin.png) |
| Ding | `ding` | [svg](./logos/recargas/ding.svg) · [png](./logos/recargas/ding.png) |
| Enterative | `enterative` | [png](./logos/recargas/enterative.png) |
| epay | `epay` | [svg](./logos/recargas/epay.svg) · [png](./logos/recargas/epay.png) |
| Incentivale | `incentivale` | [png](./logos/recargas/incentivale.png) (baixa resolução) |
| Movilway | `movilway` | [png](./logos/recargas/movilway.png) |
| Ponto Certo | `ponto-certo` | [svg](./logos/recargas/ponto-certo.svg) · [png](./logos/recargas/ponto-certo.png) |
| RecargaPay | `recargapay` | [svg](./logos/recargas/recargapay.svg) · [png](./logos/recargas/recargapay.png) |
| Recharge.com | `recharge` | [svg](./logos/recargas/recharge.svg) · [png](./logos/recargas/recharge.png) |
| Reloadly | `reloadly` | [svg](./logos/recargas/reloadly.svg) · [png](./logos/recargas/reloadly.png) |
| RV Digital | `rv-digital` | [png](./logos/recargas/rv-digital.png) (baixa resolução) |
| Servlot | `servlot` | [svg](./logos/recargas/servlot.svg) · [png](./logos/recargas/servlot.png) |
| Ubiqfy | `ubiqfy` | [png](./logos/recargas/ubiqfy.png) (para fundo escuro) |

## Operadoras

<img src="./previa/operadoras.png" alt="Logos de operadoras de telefonia" width="700">

| Marca | `id` | Arquivos |
| --- | --- | --- |
| Algar (fundo escuro) | `algar-fundo-escuro` | [svg](./logos/operadoras/algar-fundo-escuro.svg) · [png](./logos/operadoras/algar-fundo-escuro.png) (para fundo escuro) |
| Algar Telecom | `algar` | [svg](./logos/operadoras/algar.svg) · [png](./logos/operadoras/algar.png) |
| Claro | `claro` | [svg](./logos/operadoras/claro.svg) · [png](./logos/operadoras/claro.png) |
| Claro tv | `claro-tv` | [svg](./logos/operadoras/claro-tv.svg) · [png](./logos/operadoras/claro-tv.png) |
| Correios (Correios Celular) | `correios` | [svg](./logos/operadoras/correios.svg) · [png](./logos/operadoras/correios.png) |
| Sercomtel | `sercomtel` | [svg](./logos/operadoras/sercomtel.svg) · [png](./logos/operadoras/sercomtel.png) |
| TIM | `tim` | [svg](./logos/operadoras/tim.svg) · [png](./logos/operadoras/tim.png) |
| Vivo | `vivo` | [svg](./logos/operadoras/vivo.svg) · [png](./logos/operadoras/vivo.png) |

## Dicas

- **Prefira fundo claro.** Apple Pay, Samsung Pay, Boleto, Elo e outras são escuras e somem em fundo escuro. Nesse caso, coloque a logo sobre um cartão branco.
- **Algumas são só para fundo escuro.** São as marcadas com `"fundo_escuro": true`, como `ouze`, `algar-fundo-escuro` e `divibank`. O texto delas é branco.
- **Marcas que mudaram de nome** continuam no pacote, com o campo `substituida_por` apontando para a atual. Exemplo: `greencard` aponta para `green-beneficios`.
- **Não mude cores nem distorça as logos.** Cada marca tem o próprio manual de uso.
- **Links da primeira versão:** `logos/vivo.svg`, `logos/claro.svg` e os outros endereços antigos das operadoras continuam no repositório. Em projetos novos, use `logos/operadoras/`. A Serveloja mudou de `logos/adquirentes/` para `logos/subadquirentes/`, a Pinfinance, de `logos/bancos/` para `logos/adquirentes/`, e a Rendimento Pay, de `logos/subadquirentes/` para `logos/adquirentes/`. Os endereços anteriores também funcionam.

## Como manter o pacote

É preciso ter o [Node.js](https://nodejs.org/) 18.17 ou mais novo. Na primeira vez, rode `npm install`.

| Comando | O que faz |
| --- | --- |
| `npm run padronizar` | Lê os originais de `fontes/` e gera os arquivos de `logos/` em 256×256 |
| `npm run padronizar -- visa elo` | Faz o mesmo só com as logos informadas |
| `npm run previa` | Atualiza a página `previa/index.html` |
| `npm run documentar` | Atualiza o relatório, as tabelas deste README e as categorias do site |
| `npm run validar` | Testa os arquivos, as medidas, a transparência, as proporções e os links |
| `npm run tudo` | Roda os quatro, nessa ordem |

O site é o `index.html` com a pasta `site/`, sem nenhuma etapa de montagem: ele lê `dados/` e se atualiza sozinho quando uma logo entra. Para ver no seu computador, rode `npx serve` nesta pasta.

Os arquivos de `logos/` são gerados. Para mudar uma logo, mexa sempre no original, em `fontes/`.

**Adicionar uma logo**

1. Coloque o arquivo em `fontes/<categoria>/<id>.svg`, ou `.png` se não houver SVG. O `id` usa minúsculas, sem acentos e com hífens.
2. Inclua a entrada em `dados/logos.json`. O arquivo fica na pasta da primeira categoria da lista. Se `adquirentes`, `subadquirentes`, `carteiras-digitais` ou `recargas` vier depois, a cópia nessa pasta é criada sozinha.
3. Registre a fonte oficial, a data e o status em `dados/verificacao.json`.
4. Se o arquivo tiver fundo branco que não faz parte da marca, inclua o `id` em `fontes/opcoes.json`.
5. Rode `npm run tudo`.

**Atualizar uma logo:** troque o arquivo em `fontes/`, ajuste a data e a fonte em `dados/verificacao.json` e rode `npm run tudo`. Mantenha o mesmo `id`. Se a marca mudou de nome, crie um `id` novo e preencha `substituida_por` no antigo.

**Voltar uma versão:** o original anterior fica no histórico do Git. Recupere com `git checkout <commit> -- fontes/<categoria>/<arquivo>` e rode `npm run tudo`.

## Marcas e direitos

Este é um projeto independente, **sem vínculo, patrocínio ou aprovação das empresas citadas**. As logos e os nomes são marcas dos seus respectivos donos e estão reunidos aqui apenas para identificar cada empresa.

Você pode baixar e usar o pacote livremente, mas este repositório não concede direitos sobre as marcas. Não use as logos de forma que sugira parceria ou aprovação que não exista. Para campanhas, produtos ou material publicitário, consulte o manual de marca da empresa.

Representa uma das marcas e quer pedir correção ou remoção? [Abra uma issue](https://github.com/lucianomaynard/logos-brasil/issues/new).

## Créditos

As logos de bancos, as de Adyen, Cielo, Getnet, InfinitePay, Mercado Pago, PagBank, Stone e SumUp e os códigos ISPB e COMPE vêm do projeto [logos-bancos-br](https://github.com/rzmt/logos-bancos-br), de **Rafael Matos**, sob licença MIT. Lá você encontra a base completa, com a origem de cada arquivo e pacote para npm. Aqui os arquivos foram renomeados, agrupados por categoria e enquadrados em 256×256. Banestes, BRB, Dock, meutudo, Pinfinance e RecargaPay foram trocadas ou incluídas depois, a partir dos canais das próprias marcas.

Avancard e Mais! também partem de arquivos desse projeto, assim como a imagem usada na Senff e a parte "btg" da BTG Pay, completada a partir de uma foto de divulgação do cartão.

JCB, Discover, UnionPay e Cirrus vêm do projeto [gilbarbara/logos](https://github.com/gilbarbara/logos), em domínio público (CC0). As outras adquirentes e as logos de subadquirentes, carteiras digitais, criptomoedas e recargas incluídas em dezembro de 2026 vêm dos sites das próprias marcas ou dos aplicativos oficiais na App Store. As de instituições de pagamento, crédito direto, financeiras, cooperativas, microcrédito e empréstimo entre pessoas vêm dos sites das próprias instituições e, em algumas cooperativas, da página de associadas da [FNCC](https://fncc.com.br/associadas/). A lista das instituições é a do [Banco Central](https://www.bcb.gov.br/). As demais logos vêm dos sites das próprias marcas, do [Wikimedia Commons](https://commons.wikimedia.org/), de páginas que listam bandeiras aceitas em maquininhas e de arquivos reunidos pelo autor. Quando a origem é conhecida, o endereço está no campo `fonte` de [`dados/logos.json`](./dados/logos.json).

Os textos, os dados e os exemplos de código estão sob a licença MIT. Os detalhes estão em [`LICENSE.md`](./LICENSE.md).

## Como contribuir

Faltou uma marca ou alguma logo mudou? [Abra uma issue](https://github.com/lucianomaynard/logos-brasil/issues/new) ou envie um pull request com:

1. o arquivo original em `fontes/<categoria>/`, em SVG de preferência, e os arquivos gerados por `npm run tudo`;
2. as entradas em `dados/logos.json` e `dados/verificacao.json`;
3. o link da fonte da logo, de preferência o site da própria empresa.

Se o pacote ajudou você, deixe uma estrela para que mais gente o encontre.
