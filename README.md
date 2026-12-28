<h1 align="center">Logos de Bancos, Bandeiras, Adquirentes e Operadoras do Brasil</h1>

<p align="center">
  168 logos organizadas por categoria, com nomes fáceis de achar e prontas para o seu projeto.
</p>

<p align="center">
  <img src="./previa/capa.png" alt="Logos de bancos, bandeiras, adquirentes, meios de pagamento e operadoras do Brasil" width="900">
</p>

<p align="center">
  <a href="https://github.com/lucianomaynard/logos-brasil/archive/refs/heads/main.zip"><strong>Baixar tudo em ZIP</strong></a>
</p>

Checkout, maquininha, tela de recarga, lista de bancos para Pix, comparador de taxas, extrato: quase todo sistema brasileiro precisa dessas logos em algum momento. Aqui elas estão reunidas em um só lugar.

| Categoria | Logos | Pasta |
| --- | --- | --- |
| [Bancos e instituições](#bancos-e-instituições) | 138 | [`logos/bancos`](./logos/bancos) |
| [Bandeiras de cartão](#bandeiras-de-cartão) | 7 | [`logos/bandeiras`](./logos/bandeiras) |
| [Adquirentes](#adquirentes) | 9 | [`logos/adquirentes`](./logos/adquirentes) |
| [Meios de pagamento](#meios-de-pagamento) | 7 | [`logos/meios-de-pagamento`](./logos/meios-de-pagamento) |
| [Operadoras](#operadoras) | 7 | [`logos/operadoras`](./logos/operadoras) |

Todas têm **PNG**, e 122 delas também têm **SVG**, que fica nítido em qualquer tamanho.

## Como usar

### Direto da internet, sem baixar nada

```html
<img src="https://cdn.jsdelivr.net/gh/lucianomaynard/logos-brasil@main/logos/bandeiras/visa.svg" alt="Visa" height="40">
<img src="https://cdn.jsdelivr.net/gh/lucianomaynard/logos-brasil@main/logos/bancos/nubank.svg" alt="Nubank" width="48" height="48">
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

- **Bancos e adquirentes:** ícones quadrados. O PNG tem 256×256. No SVG, defina largura e altura iguais.
- **Bandeiras, meios de pagamento e operadoras:** proporção 3:1. Use 120×40, 180×60 ou 240×80.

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
| John Deere | `john-deere` | 217 | [png](./logos/bancos/john-deere.png) |
| J.P. Morgan | `jp-morgan` | 376, 488 | [png](./logos/bancos/jp-morgan.png) |
| Kiwify | `kiwify` | 773 | [svg](./logos/bancos/kiwify.svg) · [png](./logos/bancos/kiwify.png) |
| Lecca | `lecca` | 105 | [png](./logos/bancos/lecca.png) |
| Listo | `listo` | 397 | [svg](./logos/bancos/listo.svg) · [png](./logos/bancos/listo.png) |
| MagaluPay | `magalupay` | 396, 793 | [svg](./logos/bancos/magalupay.svg) · [png](./logos/bancos/magalupay.png) |
| Max | `max` | 790 | [svg](./logos/bancos/max.svg) · [png](./logos/bancos/max.png) |
| Mercado Bitcoin | `mercado-bitcoin` | 576 | [svg](./logos/bancos/mercado-bitcoin.svg) · [png](./logos/bancos/mercado-bitcoin.png) |
| Mercantil | `mercantil` | 389, 567 | [svg](./logos/bancos/mercantil.svg) · [png](./logos/bancos/mercantil.png) |
| Mercedes-Benz | `mercedes-benz` | 381 | [png](./logos/bancos/mercedes-benz.png) |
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
| Parati (meutudo) | `parati` | 326 | [svg](./logos/bancos/parati.svg) · [png](./logos/bancos/parati.png) |
| Pefisa | `pefisa` | 174 | [svg](./logos/bancos/pefisa.svg) · [png](./logos/bancos/pefisa.png) |
| PicPay | `picpay` | 079, 380, 469 | [svg](./logos/bancos/picpay.svg) · [png](./logos/bancos/picpay.png) |
| PinBank | `pinbank` | 529 | [png](./logos/bancos/pinbank.png) |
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

<img src="./previa/bandeiras.png" alt="Visa, Mastercard, Elo, American Express, Hipercard, Diners Club e Cabal" width="700">

| Marca | `id` | Arquivos |
| --- | --- | --- |
| American Express | `american-express` | [svg](./logos/bandeiras/american-express.svg) · [png](./logos/bandeiras/american-express.png) |
| Cabal | `cabal` | [png](./logos/bandeiras/cabal.png) |
| Diners Club | `diners-club` | [svg](./logos/bandeiras/diners-club.svg) · [png](./logos/bandeiras/diners-club.png) |
| Elo | `elo` | [svg](./logos/bandeiras/elo.svg) · [png](./logos/bandeiras/elo.png) |
| Hipercard | `hipercard` | [svg](./logos/bandeiras/hipercard.svg) · [png](./logos/bandeiras/hipercard.png) |
| Mastercard | `mastercard` | [svg](./logos/bandeiras/mastercard.svg) · [png](./logos/bandeiras/mastercard.png) |
| Visa | `visa` | [svg](./logos/bandeiras/visa.svg) · [png](./logos/bandeiras/visa.png) |

## Adquirentes

<img src="./previa/adquirentes.png" alt="Logos de adquirentes" width="800">

| Instituição | `id` | COMPE | Arquivos |
| --- | --- | --- | --- |
| Adyen | `adyen` | — | [svg](./logos/adquirentes/adyen.svg) · [png](./logos/adquirentes/adyen.png) |
| Cielo | `cielo` | 362 | [svg](./logos/adquirentes/cielo.svg) · [png](./logos/adquirentes/cielo.png) |
| Getnet | `getnet` | 703 | [svg](./logos/adquirentes/getnet.svg) · [png](./logos/adquirentes/getnet.png) |
| InfinitePay | `infinitepay` | 542 | [svg](./logos/adquirentes/infinitepay.svg) · [png](./logos/adquirentes/infinitepay.png) |
| Mercado Pago | `mercado-pago` | 323, 518 | [svg](./logos/adquirentes/mercado-pago.svg) · [png](./logos/adquirentes/mercado-pago.png) |
| PagBank | `pagbank` | 290 | [svg](./logos/adquirentes/pagbank.svg) · [png](./logos/adquirentes/pagbank.png) |
| Rede | `rede` | — | [svg](./logos/adquirentes/rede.svg) · [png](./logos/adquirentes/rede.png) |
| Stone | `stone` | 197, 672 | [svg](./logos/adquirentes/stone.svg) · [png](./logos/adquirentes/stone.png) |
| SumUp | `sumup` | 404 | [svg](./logos/adquirentes/sumup.svg) · [png](./logos/adquirentes/sumup.png) |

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

## Operadoras

<img src="./previa/operadoras.png" alt="Logos de operadoras de telefonia" width="700">

| Marca | `id` | Arquivos |
| --- | --- | --- |
| Algar Telecom | `algar` | [svg](./logos/operadoras/algar.svg) · [png](./logos/operadoras/algar.png) |
| Claro | `claro` | [svg](./logos/operadoras/claro.svg) · [png](./logos/operadoras/claro.png) |
| Claro tv | `claro-tv` | [svg](./logos/operadoras/claro-tv.svg) · [png](./logos/operadoras/claro-tv.png) |
| Correios (Correios Celular) | `correios` | [svg](./logos/operadoras/correios.svg) · [png](./logos/operadoras/correios.png) |
| Sercomtel | `sercomtel` | [svg](./logos/operadoras/sercomtel.svg) · [png](./logos/operadoras/sercomtel.png) |
| TIM | `tim` | [svg](./logos/operadoras/tim.svg) · [png](./logos/operadoras/tim.png) |
| Vivo | `vivo` | [svg](./logos/operadoras/vivo.svg) · [png](./logos/operadoras/vivo.png) |

## Dicas

- **Prefira fundo claro.** Apple Pay, Samsung Pay, Boleto, Elo e outras são escuras e somem em fundo escuro. Nesse caso, coloque a logo sobre um cartão branco.
- **Não mude cores nem distorça as logos.** Cada marca tem o próprio manual de uso.
- **Links da primeira versão:** `logos/vivo.svg`, `logos/claro.svg` e os outros endereços antigos das operadoras continuam no repositório. Em projetos novos, use `logos/operadoras/`.

## Marcas e direitos

Este é um projeto independente, **sem vínculo, patrocínio ou aprovação das empresas citadas**. As logos e os nomes são marcas dos seus respectivos donos e estão reunidos aqui apenas para identificar cada empresa.

Você pode baixar e usar o pacote livremente, mas este repositório não concede direitos sobre as marcas. Não use as logos de forma que sugira parceria ou aprovação que não exista. Para campanhas, produtos ou material publicitário, consulte o manual de marca da empresa.

Representa uma das marcas e quer pedir correção ou remoção? [Abra uma issue](https://github.com/lucianomaynard/logos-brasil/issues/new).

## Créditos

As logos de bancos e adquirentes (exceto a Rede) e os códigos ISPB e COMPE vêm do projeto [logos-bancos-br](https://github.com/rzmt/logos-bancos-br), de **Rafael Matos**, sob licença MIT. Lá você encontra a base completa, com a origem de cada arquivo e pacote para npm. Aqui os arquivos foram renomeados e agrupados por categoria.

As demais logos vêm dos sites das próprias marcas, do [Wikimedia Commons](https://commons.wikimedia.org/) e de arquivos reunidos pelo autor. Quando a origem é conhecida, o endereço está no campo `fonte` de [`dados/logos.json`](./dados/logos.json).

Os textos, os dados e os exemplos de código estão sob a licença MIT. Os detalhes estão em [`LICENSE.md`](./LICENSE.md).

## Como contribuir

Faltou uma marca ou alguma logo mudou? [Abra uma issue](https://github.com/lucianomaynard/logos-brasil/issues/new) ou envie um pull request com:

1. o arquivo na pasta da categoria, em SVG de preferência, com nome em minúsculas, sem acentos e com hífens;
2. a entrada correspondente em `dados/logos.json`;
3. o link da fonte da logo, de preferência o site da própria empresa.

Se o pacote ajudou você, deixe uma estrela para que mais gente o encontre.
