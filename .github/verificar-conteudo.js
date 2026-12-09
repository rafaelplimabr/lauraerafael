// Confere o conteudo.js: sintaxe, campos obrigatórios, fotos e presentes.
const fs = require('fs'), vm = require('vm');
const erros = [];
const ctx = { window: {} };
try {
  vm.runInNewContext(fs.readFileSync('conteudo.js', 'utf8'), ctx, { filename: 'conteudo.js' });
} catch (e) {
  console.error('conteudo.js tem um erro de digitação (vírgula, aspas ou chave faltando):\n' + e.stack.split('\n').slice(0, 3).join('\n'));
  process.exit(1);
}
const S = ctx.window.SITE;
if (!S) { console.error('conteudo.js precisa começar com "window.SITE = {".'); process.exit(1); }
const foto = (f, onde) => { if (!fs.existsSync(`img/${f}.jpg`)) erros.push(`${onde}: a foto img/${f}.jpg não existe`); };
(S.historia?.marcos || []).forEach((m, i) => {
  const onde = `historia.marcos[${i + 1}] (${m.titulo || 'sem título'})`;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(m.data || '') || isNaN(new Date(m.data))) erros.push(`${onde}: data deve ser ano-mês-dia, por exemplo "2025-04-26"`);
  if (m.icone && !['conhecer', 'jantar', 'coracao', 'anel', 'casamento'].includes(m.icone)) erros.push(`${onde}: ícone "${m.icone}" não existe. Opções: conhecer, jantar, coracao, anel, casamento`);
  if (i && m.data < S.historia.marcos[i - 1].data) erros.push(`${onde}: data anterior ao marco de cima`);
});
(S.dia?.programacao || []).forEach((e, i) => { if (e.icone && !['drinks', 'cerimonia', 'brinde', 'jantar', 'festa'].includes(e.icone)) erros.push(`dia.programacao[${i + 1}] (${e.titulo || 'sem título'}): ícone "${e.icone}" não existe. Opções: drinks, cerimonia, brinde, jantar, festa`); });
(S.dia?.paleta || []).forEach((c, i) => { if (!/^#[0-9a-fA-F]{6}$/.test(c)) erros.push(`dia.paleta[${i + 1}]: cor deve ser um código como "#451f14"`); });
(S.historia?.galeria || []).forEach((p, i) => foto(p.foto, `historia.galeria[${i + 1}]`));
const icones = ['bus', 'dinner', 'camera', 'rice', 'knife', 'matcha', 'cutlery', 'lantern', 'micro', 'pot', 'pan', 'thermos', 'ring'];
const ids = new Set();
(S.presentes?.lista || []).forEach((g, i) => {
  const onde = `presentes.lista[${i + 1}] (${g.nome || 'sem nome'})`;
  if (!/^[a-z0-9-]+$/.test(g.id || '')) erros.push(`${onde}: id deve ter só letras minúsculas, números e hífen`);
  if (ids.has(g.id)) erros.push(`${onde}: id "${g.id}" repetido`);
  ids.add(g.id);
  if (!icones.includes(g.icone)) erros.push(`${onde}: ícone "${g.icone}" não existe. Opções: ${icones.join(', ')}`);
  if (g.foto) foto(g.foto, onde);
  if (typeof g.valor !== 'number') erros.push(`${onde}: valor deve ser um número, sem aspas`);
});
(S.whatsapp || []).forEach((z, i) => { if (!/^\d{12,13}$/.test(z.numero || '')) erros.push(`whatsapp[${i + 1}]: numero deve ter só dígitos, com 55 e DDD`); });
if (!S.presentes?.pix) erros.push('presentes.pix está vazio');
if (erros.length) { console.error('Problemas no conteudo.js:\n- ' + erros.join('\n- ')); process.exit(1); }
console.log('conteudo.js OK');
