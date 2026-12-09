# Site de casamento Laura & Rafael

Este repositório é o site de casamento de Laura & Rafael (03/07/2027, Fazenda das Cabras, Joaquim Egídio, Campinas).
Site estático (HTML, CSS e JS puros, sem build), publicado pelo GitHub Pages a partir da branch `main`, pasta raiz.
O deploy acontece sozinho a cada push para `main`, e o site atualiza em cerca de 1 minuto.

## Instrução permanente

Depois de qualquer alteração nos arquivos do site (`index.html`, `conteudo.js`, `img/`, `save-the-date.mp4`, `apps-script/`), faça commit e push para `main` em seguida, para publicar.

Nunca commite segredos, tokens ou senhas. O token do painel (`ADMIN_TOKEN`) fica só nas Propriedades do script do Apps Script, nunca no repositório.

## Onde fica cada coisa

- `conteudo.js`: todos os textos editáveis (história, programação, fazenda, RSVP, como chegar, presentes, Pix, dúvidas, WhatsApps). Alterações de conteúdo vão aqui.
- `index.html`: visual, convite interativo do topo e scripts. A constante `APPS_SCRIPT_URL` fica no começo do `<script>` principal.
- `apps-script/Code.gs`: backend do RSVP e da lista de presentes (Google Sheets). A aba "Lista de presentes" da planilha "Casamento Laura e Rafael - Site" é uma cópia da lista do `conteudo.js`, preenchida pelo próprio Apps Script (`sincronizarLista`, a cada hora e a cada presente marcado). Para manter site e planilha iguais, mude os presentes só no `conteudo.js`; não edite essa aba à mão. Alterá-lo aqui não atualiza o Apps Script: os noivos precisam colar o código novo e publicar uma nova versão da implantação.
- `.github/verificar-conteudo.js`: verificação do `conteudo.js`, roda no GitHub Actions a cada push. Rode `node .github/verificar-conteudo.js` antes de commitar.

## Cuidados

- Não mude o `id` de um presente que já pode ter sido marcado: a planilha usa o id.
- Não coloque no site orçamentos, valores do local, nomes de convidados nem contatos do orçamento da fazenda.
- Domínio próprio (`lauraerafael.com.br`) ainda não está configurado: não adicione `CNAME` sem pedido dos noivos.
- Textos do site em português.
