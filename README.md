# Laura e Rafael · 03.07.2027

Site do casamento, estático (HTML, CSS e JS puros), publicado no GitHub Pages em **lauraerafael.com.br**.
RSVP e lista de presentes ficam numa planilha Google, através de um Web App do Google Apps Script.

## Como editar os textos

Todo o conteúdo fica em **`conteudo.js`**: história, fotos da galeria, programação, traje, fazenda, prazo do RSVP, opções de restrição alimentar, como chegar, presentes (nome, descrição, valor, ícone), chave Pix, dúvidas, WhatsApps e o aviso do rodapé.

1. Abra o [`conteudo.js`](conteudo.js) no GitHub e clique no lápis (**Edit this file**). Funciona no celular também.
2. Mude o texto entre aspas e clique em **Commit changes**.
3. O site atualiza sozinho em cerca de 1 minuto.

A cada alteração, a verificação **Verificar conteúdo** (aba Actions) confere se o arquivo está válido: vírgulas e aspas, fotos que existem, ids e ícones dos presentes. Se aparecer um X vermelho, o GitHub manda um e-mail dizendo a linha do problema.

Para trocar uma foto: envie o arquivo `.jpg` para a pasta `img/` (**Add file > Upload files**) e use o nome dele, sem `.jpg`, no `conteudo.js`.

O convite do topo (envelope, peças, data, nomes) e o visual ficam no `index.html`.

## Estrutura

- `conteudo.js`: todos os textos editáveis
- `index.html`: visual, convite interativo e scripts
- `save-the-date.mp4` e `img/`: vídeo e fotos
- `favicon.svg`, `CNAME` (domínio), `.nojekyll`
- `apps-script/Code.gs`: backend para colar no Apps Script da planilha

## 1. Backend (Google Sheets + Apps Script)

1. Crie (ou abra) a planilha do casamento e vá em **Extensões > Apps Script**.
2. Cole o conteúdo de `apps-script/Code.gs` no arquivo `Code.gs` e salve.
3. Selecione a função `setup` e clique em **Executar**. Autorize o acesso. As abas **RSVP** e **Presentes** são criadas.
4. **Configurações do projeto** (engrenagem) > **Propriedades do script** > adicione `ADMIN_TOKEN` com o token do painel. O token nunca vai para este repositório.
5. **Implantar > Nova implantação** > tipo **App da Web**. Executar como: **Eu**. Quem pode acessar: **Qualquer pessoa**.
6. Copie a URL que termina em `/exec` e cole em `APPS_SCRIPT_URL`, no começo do `<script>` do `index.html`.

Ao mudar o `Code.gs` depois: **Implantar > Gerenciar implantações > lápis > Nova versão**, para manter a mesma URL.

## API

| Chamada | Resultado |
|---|---|
| `GET /exec` | `{ok, presentes:[ids]}`: presentes já dados, sem nomes |
| `GET /exec?token=...` | `{ok, rsvp:[...], presentes:[{id, presente, nome, data}]}` |
| `POST {tipo:"rsvp", cliente, nome, comparece, acompanhantes, nomes_acompanhantes, restricoes, musica, mensagem}` | grava ou atualiza a resposta daquele aparelho |
| `POST {tipo:"presente", id, presente, nome, cliente}` | marca o presente; erro `ja_presenteado` se alguém já deu |
| `POST {tipo:"presente", acao:"desmarcar", id, cliente}` | desmarca, só do mesmo aparelho que marcou |

O POST vai como `text/plain` com JSON no corpo, para evitar o preflight de CORS.

## Painel dos noivos

Abra `https://lauraerafael.com.br/#painel`, digite o token e veja as respostas e os presentes. O token fica salvo só naquele aparelho (botão "Esquecer token" apaga). A planilha continua sendo a fonte completa.

## 2. Domínio (registro.br + GitHub Pages)

1. No repositório: **Settings > Pages** > Source: branch `main`, pasta `/ (root)`. Custom domain: `lauraerafael.com.br`.
2. No registro.br, em **DNS > Editar zona**, crie:
   - `A` para `lauraerafael.com.br`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` para `www`: `<usuario-do-github>.github.io`
3. Quando o certificado sair (minutos a algumas horas), marque **Enforce HTTPS**.

## Testar localmente

```
python3 -m http.server 8000
```
e abra http://localhost:8000
