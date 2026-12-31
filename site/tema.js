// Aplica o tema antes de a página aparecer, para não piscar.
try {
  const t = localStorage.getItem('tema');
  if (t === 'claro' || t === 'escuro') document.documentElement.dataset.tema = t;
} catch { /* sem armazenamento: segue o tema do sistema */ }
