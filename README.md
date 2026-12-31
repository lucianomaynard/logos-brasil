<h1 align="center">Logos de Bancos, Bandeiras, Vouchers, Adquirentes, Subadquirentes, Carteiras Digitais, Cripto, Recargas e Operadoras do Brasil</h1>

<p align="center">
  471 logos organizadas por categoria, todas em 256×256, com fundo transparente e nomes fáceis de achar.
</p>

<p align="center">
  <img src="./previa/capa.png" alt="Logos de bancos, bandeiras, vouchers, adquirentes, subadquirentes, carteiras digitais, meios de pagamento, criptomoedas, recargas e operadoras do Brasil" width="900">
</p>

<p align="center">
  <a href="https://github.com/lucianomaynard/logos-brasil/archive/refs/heads/main.zip"><strong>Baixar tudo em ZIP</strong></a>
</p>

Checkout, maquininha, tela de recarga, lista de bancos para Pix, comparador de taxas, extrato: quase todo sistema brasileiro precisa dessas logos em algum momento. Aqui elas estão reunidas em um só lugar.

| Categoria | Logos | Pasta |
| --- | --- | --- |
| [Bancos e instituições](#bancos-e-instituições) | 142 | [`logos/bancos`](./logos/bancos) |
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

Todas têm **PNG**, e 310 delas também têm **SVG**, que fica nítido em qualquer tamanho. Dessas, 65 foram vetorizadas a partir de uma imagem: são traçados fiéis, não os arquivos originais das marcas, e estão marcadas com `"vetorizado": true` em [`dados/logos.json`](./dados/logos.json).

Outras 24 só foram encontradas em imagens pequenas e aparecem nas tabelas como "baixa resolução". Se você tiver o arquivo original de alguma, [envie para cá](#como-contribuir).

O [relatório de atualização](./LOGO_UPDATE_REPORT.md) mostra, marca por marca, a fonte consultada, a data e o que ainda falta confirmar.

## Como usar

### Direto da internet, sem baixar nada

```html
<img src="https://cdn.jsdelivr.net/gh/lucianomaynard/logos-brasil@main/logos/bandeiras/visa.svg" alt="Visa" width="64" height="64">
<img src="https://cdn.jsdelivr.net/gh/lucianomaynard/logos-brasil@main/logos/bancos/nubank.svg" alt="Nubank" width="64" height="64">
```

O endereço é sempre `logos/<categoria>/<id>.<svg ou png>`. O `id` está nas tabelas abaixo.

### Pelo ISPB ou código do banco

O arquivo [`dados/logos.json`](./dados/logos.json) liga cada logo aos códigos das instituições: são 619 ISPBs, incluindo as cooperativas que usam a logo do próprio sistema, como Sicoob e Sicredi.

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
| 99Pay | `99pay` | 769 | [svg](./logos/bancos/99pay.svg) · [png](./logos/bancos/99pay.png) |
| ABC Brasil | `abc-brasil` | 246 | [svg](./logos/bancos/abc-brasil.svg) · [png](./logos/bancos/abc-brasil.png) |
| Accredito | `accredito` | 406 | [svg](./logos/bancos/accredito.svg) · [png](./logos/bancos/accredito.png) |
| Agibank | `agibank` | 121 | [svg](./logos/bancos/agibank.svg) · [png](./logos/bancos/agibank.png) |
| Ágora | `agora` | 565 | [png](./logos/bancos/agora.png) |
| Ailos | `ailos` | 085 | [svg](./logos/bancos/ailos.svg) · [png](./logos/bancos/ailos.png) |
| Arbi | `arbi` | 213 | [svg](./logos/bancos/arbi.svg) · [png](./logos/bancos/arbi.png) |
| ASA | `asa` | 594 | [svg](./logos/bancos/asa.svg) · [png](./logos/bancos/asa.png) |
| Asaas | `asaas` | 461 | [svg](./logos/bancos/asaas.svg) · [png](./logos/bancos/asaas.png) |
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
| NG.CASH | `ngcash` | — | [png](./logos/bancos/ngcash.png) |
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
| Planner | `planner` | 100 | [png](./logos/bancos/planner.png) |
| QI Tech | `qi-tech` | 329, 363 | [svg](./logos/bancos/qi-tech.svg) · [png](./logos/bancos/qi-tech.png) |
| QQPag (Verdecard) | `qqpag` | — | [svg](./logos/bancos/qqpag.svg) · [png](./logos/bancos/qqpag.png) |
| Realize | `realize` | 374 | [svg](./logos/bancos/realize.svg) · [png](./logos/bancos/realize.png) |
| RecargaPay | `recargapay` | — | [svg](./logos/bancos/recargapay.svg) · [png](./logos/bancos/recargapay.png) |
| Rendimento | `rendimento` | 633 | [svg](./logos/bancos/rendimento.svg) · [png](./logos/bancos/rendimento.png) |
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
| Stark Bank | `stark-bank` | 665 | [png](./logos/bancos/stark-bank.png) |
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
| `npm run documentar` | Atualiza o relatório e as tabelas deste README |
| `npm run validar` | Testa os arquivos, as medidas, a transparência, as proporções e os links |
| `npm run tudo` | Roda os quatro, nessa ordem |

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

JCB, Discover, UnionPay e Cirrus vêm do projeto [gilbarbara/logos](https://github.com/gilbarbara/logos), em domínio público (CC0). As outras adquirentes e as logos de subadquirentes, carteiras digitais, criptomoedas e recargas incluídas em dezembro de 2026 vêm dos sites das próprias marcas ou dos aplicativos oficiais na App Store. As demais logos vêm dos sites das próprias marcas, do [Wikimedia Commons](https://commons.wikimedia.org/), de páginas que listam bandeiras aceitas em maquininhas e de arquivos reunidos pelo autor. Quando a origem é conhecida, o endereço está no campo `fonte` de [`dados/logos.json`](./dados/logos.json).

Os textos, os dados e os exemplos de código estão sob a licença MIT. Os detalhes estão em [`LICENSE.md`](./LICENSE.md).

## Como contribuir

Faltou uma marca ou alguma logo mudou? [Abra uma issue](https://github.com/lucianomaynard/logos-brasil/issues/new) ou envie um pull request com:

1. o arquivo original em `fontes/<categoria>/`, em SVG de preferência, e os arquivos gerados por `npm run tudo`;
2. as entradas em `dados/logos.json` e `dados/verificacao.json`;
3. o link da fonte da logo, de preferência o site da própria empresa.

Se o pacote ajudou você, deixe uma estrela para que mais gente o encontre.
