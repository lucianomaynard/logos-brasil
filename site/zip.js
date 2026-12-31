// Monta um ZIP no navegador, sem compressão: PNG já é comprimido e os SVG são pequenos.
const TABELA = Uint32Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c;
});
function crc32(bytes) {
  let c = 0xffffffff;
  for (const b of bytes) c = TABELA[(c ^ b) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

/** @param {{nome: string, dados: Uint8Array}[]} arquivos */
export function criarZip(arquivos, agora = new Date()) {
  const hora = (agora.getHours() << 11) | (agora.getMinutes() << 5) | (agora.getSeconds() >> 1);
  const dia = ((agora.getFullYear() - 1980) << 9) | ((agora.getMonth() + 1) << 5) | agora.getDate();
  const partes = [], indice = [];
  let posicao = 0;
  for (const { nome, dados } of arquivos) {
    const n = new TextEncoder().encode(nome), crc = crc32(dados);
    // Campos que se repetem no cabeçalho do arquivo e no índice do fim.
    const comum = (v, i) => {
      v.setUint16(i, 20, true); v.setUint16(i + 2, 0x0800, true); v.setUint16(i + 4, 0, true); // 0x0800: nomes em UTF-8
      v.setUint16(i + 6, hora, true); v.setUint16(i + 8, dia, true); v.setUint32(i + 10, crc, true);
      v.setUint32(i + 14, dados.length, true); v.setUint32(i + 18, dados.length, true); v.setUint16(i + 22, n.length, true);
    };
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true); comum(local, 4);
    const central = new DataView(new ArrayBuffer(46));
    central.setUint32(0, 0x02014b50, true); central.setUint16(4, 20, true); comum(central, 6);
    central.setUint32(42, posicao, true);
    partes.push(local.buffer, n, dados); indice.push(central.buffer, n);
    posicao += 30 + n.length + dados.length;
  }
  const tamanho = indice.reduce((s, p) => s + p.byteLength, 0);
  const fim = new DataView(new ArrayBuffer(22));
  fim.setUint32(0, 0x06054b50, true); fim.setUint16(8, arquivos.length, true); fim.setUint16(10, arquivos.length, true);
  fim.setUint32(12, tamanho, true); fim.setUint32(16, posicao, true);
  return new Blob([...partes, ...indice, fim.buffer], { type: 'application/zip' });
}
