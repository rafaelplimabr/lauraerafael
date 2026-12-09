/**
 * Backend do site lauraerafael.com.br
 * RSVP e lista de presentes gravados nesta planilha (abas "RSVP" e "Presentes").
 *
 * Como usar:
 * 1. Na planilha: Extensões > Apps Script. Apague o conteúdo de Code.gs e cole este arquivo.
 * 2. Rode a função setup() uma vez (autorize quando pedir). Ela cria as abas.
 * 3. Configurações do projeto (engrenagem) > Propriedades do script > Adicionar:
 *      ADMIN_TOKEN = (o token do painel)
 * 4. Implantar > Nova implantação > Tipo: App da Web
 *      Executar como: Eu    |    Quem pode acessar: Qualquer pessoa
 *    Copie a URL que termina em /exec e cole em APPS_SCRIPT_URL no index.html.
 * 5. Ao alterar este código depois: Implantar > Gerenciar implantações > editar (lápis)
 *    > Versão: Nova versão. Assim a URL continua a mesma. Rode setup() de novo se
 *    o código novo pedir novas permissões.
 *
 * Aba "Lista de presentes": cópia da lista do site (conteudo.js), com o status de
 * cada presente. Atualiza sozinha a cada hora e logo depois de cada presente marcado
 * ou desmarcado. Para atualizar na hora: rode sincronizarLista(). Não edite essa aba
 * à mão: ela é reescrita a cada sincronização. Para mudar a lista, mude o conteudo.js.
 */

const ABA_RSVP = 'RSVP';
const ABA_PRESENTES = 'Presentes';
const ABA_LISTA = 'Lista de presentes';
const SITE_CONTEUDO = 'https://rafaelplimabr.github.io/lauraerafael/conteudo.js';

const COLS_RSVP = ['Recebido em', 'Atualizado em', 'Nome', 'Comparece', 'Acompanhantes',
  'Nomes dos acompanhantes', 'Crianças', 'Restrições alimentares', 'Música', 'Mensagem', 'Cliente'];
const COLS_PRESENTES = ['Data', 'ID do presente', 'Presente', 'Quem presenteou', 'Cliente'];
const COLS_LISTA = ['ID', 'Presente', 'Descrição', 'Valor (R$)', 'Status', 'Quem presenteou',
  'Marcado em', 'Link do produto'];

const MAX_ACOMPANHANTES = 1;

/* ===== configuração ===== */

function setup() {
  aba_(ABA_RSVP, COLS_RSVP);
  aba_(ABA_PRESENTES, COLS_PRESENTES);
  // Sincronização automática da aba "Lista de presentes", a cada hora.
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'sincronizarLista') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('sincronizarLista').timeBased().everyHours(1).create();
  sincronizarLista();
  const token = PropertiesService.getScriptProperties().getProperty('ADMIN_TOKEN');
  Logger.log(token
    ? 'Abas prontas. ADMIN_TOKEN já configurado.'
    : 'Abas prontas. Falta criar a propriedade ADMIN_TOKEN em Configurações do projeto > Propriedades do script.');
}

function aba_(nome, colunas, semColunaTecnica) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(nome);
  if (!sh) sh = ss.insertSheet(nome);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, colunas.length).setValues([colunas]).setFontWeight('bold');
    sh.setFrozenRows(1);
    // Coluna "Cliente" é só técnica (identifica o aparelho para permitir atualizar/desmarcar).
    if (!semColunaTecnica) sh.hideColumns(colunas.length);
  }
  return sh;
}

/* ===== GET ===== */

function doGet(e) {
  const p = (e && e.parameter) || {};
  try {
    if (p.token) {
      if (!tokenValido_(p.token)) return json_({ ok: false, erro: 'token_invalido' });
      return json_({ ok: true, rsvp: listarRsvp_(), presentes: listarPresentes_() });
    }
    // Público: só os IDs dos presentes já dados, sem nomes.
    const ids = listarPresentes_().map(function (x) { return x.id; });
    return json_({ ok: true, presentes: ids });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, erro: 'erro_interno' });
  }
}

/* ===== POST ===== */

function doPost(e) {
  let d;
  try {
    d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return json_({ ok: false, erro: 'json_invalido' });
  }
  // Campo-isca: robôs preenchem, pessoas não veem. Finge sucesso e não grava nada.
  if (d.site) return json_({ ok: true });

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
  } catch (err) {
    return json_({ ok: false, erro: 'ocupado' });
  }
  try {
    if (d.tipo === 'rsvp') return json_(salvarRsvp_(d));
    if (d.tipo === 'presente') {
      const r = d.acao === 'desmarcar' ? desmarcarPresente_(d) : marcarPresente_(d);
      if (r.ok) {
        try { sincronizarLista(); } catch (err) { console.error(err); }
      }
      return json_(r);
    }
    return json_({ ok: false, erro: 'tipo_invalido' });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, erro: 'erro_interno' });
  } finally {
    lock.releaseLock();
  }
}

/* ===== RSVP ===== */

function salvarRsvp_(d) {
  const nome = texto_(d.nome, 120);
  const cliente = id_(d.cliente, 64);
  if (!nome) return { ok: false, erro: 'nome_obrigatorio' };
  if (!cliente) return { ok: false, erro: 'cliente_invalido' };

  const vem = d.comparece === 'sim' ? 'sim' : 'nao';
  let acomp = parseInt(d.acompanhantes, 10);
  if (isNaN(acomp) || acomp < 0) acomp = 0;
  if (acomp > MAX_ACOMPANHANTES) acomp = MAX_ACOMPANHANTES;
  if (vem === 'nao') acomp = 0;

  const agora = new Date();
  const linha = [
    agora, agora, nome, vem, acomp,
    vem === 'sim' && acomp ? texto_(d.nomes_acompanhantes, 300) : '',
    vem === 'sim' ? texto_(d.criancas, 20) : '',
    vem === 'sim' ? texto_(d.restricoes, 120) : '',
    vem === 'sim' ? texto_(d.musica, 200) : '',
    texto_(d.mensagem, 1500),
    cliente
  ];

  const sh = aba_(ABA_RSVP, COLS_RSVP);
  const n = linhaDoCliente_(sh, COLS_RSVP.length, cliente);
  if (n) {
    linha[0] = sh.getRange(n, 1).getValue(); // mantém a data da primeira resposta
    sh.getRange(n, 1, 1, linha.length).setValues([linha]);
    return { ok: true, atualizado: true };
  }
  sh.appendRow(linha);
  return { ok: true, atualizado: false };
}

function listarRsvp_() {
  const sh = aba_(ABA_RSVP, COLS_RSVP);
  return linhas_(sh, COLS_RSVP.length).map(function (r) {
    return {
      recebido: iso_(r[0]),
      atualizado: iso_(r[1]),
      nome: String(r[2]),
      comparece: String(r[3]),
      acompanhantes: Number(r[4]) || 0,
      nomes_acompanhantes: String(r[5]),
      criancas: String(r[6]),
      restricoes: String(r[7]),
      musica: String(r[8]),
      mensagem: String(r[9])
    };
  });
}

/* ===== Presentes ===== */

function marcarPresente_(d) {
  const id = id_(d.id, 40);
  const nome = texto_(d.nome, 120);
  const cliente = id_(d.cliente, 64);
  if (!id || id === 'livre') return { ok: false, erro: 'presente_invalido' };
  if (!nome) return { ok: false, erro: 'nome_obrigatorio' };
  if (!cliente) return { ok: false, erro: 'cliente_invalido' };

  const sh = aba_(ABA_PRESENTES, COLS_PRESENTES);
  const ja = linhas_(sh, COLS_PRESENTES.length).some(function (r) { return String(r[1]) === id; });
  if (ja) return { ok: false, erro: 'ja_presenteado' };

  sh.appendRow([new Date(), id, texto_(d.presente, 120) || id, nome, cliente]);
  return { ok: true };
}

function desmarcarPresente_(d) {
  const id = id_(d.id, 40);
  const cliente = id_(d.cliente, 64);
  if (!id || !cliente) return { ok: false, erro: 'presente_invalido' };

  const sh = aba_(ABA_PRESENTES, COLS_PRESENTES);
  const rows = linhas_(sh, COLS_PRESENTES.length);
  for (let i = rows.length - 1; i >= 0; i -= 1) {
    if (String(rows[i][1]) === id) {
      // Só quem marcou (mesmo aparelho) pode desmarcar.
      if (String(rows[i][4]) !== cliente) return { ok: false, erro: 'nao_autorizado' };
      sh.deleteRow(i + 2);
      return { ok: true };
    }
  }
  return { ok: true }; // já não estava marcado
}

function listarPresentes_() {
  const sh = aba_(ABA_PRESENTES, COLS_PRESENTES);
  return linhas_(sh, COLS_PRESENTES.length).map(function (r) {
    return { data: iso_(r[0]), id: String(r[1]), presente: String(r[2]), nome: String(r[3]) };
  });
}

/* ===== Lista de presentes (cópia do site) ===== */

function sincronizarLista() {
  const resp = UrlFetchApp.fetch(SITE_CONTEUDO + '?t=' + Date.now(), { muteHttpExceptions: true });
  if (resp.getResponseCode() !== 200) throw new Error('Não consegui ler ' + SITE_CONTEUDO + ' (HTTP ' + resp.getResponseCode() + ')');
  const janela = {};
  new Function('window', resp.getContentText())(janela);
  const lista = (janela.SITE && janela.SITE.presentes && janela.SITE.presentes.lista) || [];
  if (!lista.length) throw new Error('A lista de presentes do site veio vazia.');

  const marcados = {};
  listarPresentes_().forEach(function (x) { marcados[x.id] = x; });

  const linhas = lista.map(function (g) {
    const m = marcados[g.id];
    const livre = !g.valor;
    return [
      texto_(g.id, 40),
      texto_(g.nome, 120),
      texto_(String(g.descricao || '').replace(/<[^>]+>/g, ''), 300),
      livre ? 'livre' : Number(g.valor),
      livre ? 'Cota livre' : (m ? 'Presenteado' : 'Disponível'),
      m ? m.nome : '',
      m && m.data ? new Date(m.data) : '',
      texto_(g.link || '', 300)
    ];
  });

  const sh = aba_(ABA_LISTA, COLS_LISTA, true);
  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, COLS_LISTA.length).clearContent();
  sh.getRange(2, 1, linhas.length, COLS_LISTA.length).setValues(linhas);
  sh.getRange(2, 7, linhas.length, 1).setNumberFormat('dd/mm/yyyy hh:mm');
  sh.getRange(1, COLS_LISTA.length + 2).setValue('Atualizada em ' +
    Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'dd/MM/yyyy HH:mm') + ', a partir do site.');
}

/* ===== utilidades ===== */

function linhas_(sh, ncols) {
  const n = sh.getLastRow() - 1;
  if (n < 1) return [];
  return sh.getRange(2, 1, n, ncols).getValues().filter(function (r) { return r.join('') !== ''; });
}

function linhaDoCliente_(sh, colCliente, cliente) {
  const n = sh.getLastRow() - 1;
  if (n < 1) return 0;
  const vals = sh.getRange(2, colCliente, n, 1).getValues();
  for (let i = 0; i < vals.length; i++) if (String(vals[i][0]) === cliente) return i + 2;
  return 0;
}

function tokenValido_(t) {
  const certo = PropertiesService.getScriptProperties().getProperty('ADMIN_TOKEN');
  if (!certo || typeof t !== 'string' || t.length !== certo.length) return false;
  let dif = 0;
  for (let i = 0; i < certo.length; i++) dif |= certo.charCodeAt(i) ^ t.charCodeAt(i);
  return dif === 0;
}

// Texto livre: limita o tamanho e impede que vire fórmula na planilha.
function texto_(v, max) {
  let s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim();
  if (s.length > max) s = s.slice(0, max);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

// Identificadores: só letras, números, hífen e sublinhado.
function id_(v, max) {
  const s = String(v == null ? '' : v).trim();
  return s.length <= max && /^[A-Za-z0-9_-]+$/.test(s) ? s : '';
}

function iso_(v) {
  return v instanceof Date ? v.toISOString() : String(v || '');
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
