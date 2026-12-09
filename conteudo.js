/* =====================================================================
   CONTEÚDO DO SITE DE LAURA E RAFAEL
   Edite os textos aqui. O resto do site (visual, convite, animações)
   fica no index.html e não precisa ser mexido.

   Regras rápidas para não quebrar nada:
   1. Mude só o que está entre as aspas: "assim".
   2. Se precisar de aspas dentro do texto, use “aspas curvas” ou 'simples'.
   3. Cada item de uma lista termina com vírgula.
   4. Para negrito, use <b>texto</b>.
   5. Fotos ficam na pasta img/. Use só o nome, sem ".jpg".
   Depois de salvar, o site atualiza sozinho em cerca de 1 minuto.
   ===================================================================== */

window.SITE = {

  /* Aviso pequeno no rodapé. Deixe "" (vazio) para esconder. */
  aviso_exemplos: "O prazo de confirmação e os valores dos presentes são exemplos para substituir.",

  /* Contatos: aparecem no rodapé e nas mensagens de erro do RSVP.
     numero: só dígitos, com 55 e DDD. exibir: como aparece na tela. */
  whatsapp: [
    { nome: "Laura",  numero: "5519999205287", exibir: "(19) 99920-5287" },
    { nome: "Rafael", numero: "5516996348884", exibir: "(16) 99634-8884" },
  ],

  /* ===== NOSSA HISTÓRIA ===== */
  historia: {
    titulo: "Nossa história",
    subtitulo: "Do dia em que nos conhecemos até o sim, no Japão.",
    /* Linha do tempo. data: ano-mês-dia. O tempo entre um marco e outro
       é calculado sozinho. texto pode ficar "" (vazio).
       icone: conhecer, jantar, coracao, anel, casamento */
    marcos: [
      { data: "2025-04-26", icone: "conhecer",  titulo: "Nos conhecemos",      texto: "Na career fair da École Centrale, onde a Laura estudou. O Rafael também estudou na França." },
      { data: "2025-05-17", icone: "jantar",    titulo: "O primeiro encontro", texto: "Um carbonara no Famiglia Mancini." },
      { data: "2025-06-14", icone: "coracao",   titulo: "Começamos a namorar", texto: "" },
      { data: "2026-10-10", icone: "anel",      titulo: "O pedido",            texto: "No Japão, de frente para o Monte Fuji, no meio do handshake de Operação Cupido. No último passo, em vez do final de sempre, o Rafael se ajoelhou com o anel. E ela disse sim!" },
      { data: "2027-07-03", icone: "casamento", titulo: "O casamento",         texto: "Na Fazenda das Cabras, com vocês." },
    ],
    galeria_titulo: "O pedido, no Japão",
    galeria_data: "10 de outubro de 2026",
    /* grande: true deixa a foto maior (use em uma só) */
    galeria: [
      { foto: "pedido",      legenda: "O último passo virou pedido", grande: true },
      { foto: "abraco-fuji", legenda: "O abraço depois do sim" },
      { foto: "anel",        legenda: "Noivos!" },
      { foto: "selfie",      legenda: "Fim de tarde com o Fuji" },
      { foto: "fuji",        legenda: "A vista pela janela" },
      { foto: "kochia",      legenda: "Entre as kochias vermelhas" },
    ],
  },

  /* ===== O GRANDE DIA ===== */
  dia: {
    titulo: "O grande dia",
    subtitulo: "Sábado, 3 de julho de 2027, na Fazenda das Cabras.",
    programacao: [
      { hora: "14h30", titulo: "Welcome drinks", texto: "Chegue com calma e tome algo gelado antes da cerimônia." },
      { hora: "15h",   titulo: "Cerimônia",      texto: "Ao ar livre, nos jardins da fazenda." },
      { hora: "16h",   titulo: "Coquetel",       texto: "Brinde entre as palmeiras, com o sol da tarde." },
      { hora: "18h",   titulo: "Jantar",         texto: "Servido no deck, com opções vegetarianas." },
      { hora: "até 1h", titulo: "Festa",         texto: "Depois do jantar, pista aberta até 1h da manhã. Traga disposição." },
    ],
    local_nome: "Fazenda das Cabras",
    local_endereco: "Distrito de Joaquim Egídio, Campinas (SP)",
    mapa: "https://www.google.com/maps/search/?api=1&query=Fazenda+das+Cabras+Joaquim+Eg%C3%ADdio+Campinas",
    traje: "Esporte fino. A cerimônia é ao ar livre, na grama: prefira saltos grossos ou sapatos baixos.",
    clima: "Julho é seco e ensolarado, mas as noites esfriam, por volta de 10 °C. Leve um casaco ou uma pashmina.",
    estacionamento: "No local, com rampa de acesso.",
  },

  /* Cartões que abrem ao clicar nas peças do convite, no topo do site */
  convite: {
    dia_texto: "Sábado, 3 de julho de 2027, na Fazenda das Cabras.",
    dia_traje: "Esporte fino. Cerimônia na grama: prefira saltos grossos ou sapatos baixos.",
    local_texto: "Joaquim Egídio, Campinas (SP). Uma fazenda de café de 1820, com casarão colonial, palmeiras imperiais e figueiras centenárias.",
    local_clima: "Julho é seco, mas as noites esfriam, por volta de 10 °C. Leve um casaco.",
  },

  /* ===== A FAZENDA ===== */
  fazenda: {
    titulo: "A fazenda",
    paragrafos: [
      "A Fazenda das Cabras nasceu em 1820 e foi fazenda de café no século 19. A casa sede, de 1883, mantém o casarão colonial de paredes vermelhas e janelas verdes, cercado por palmeiras imperiais e figueiras centenárias.",
      "Fica em Joaquim Egídio, numa Área de Proteção Ambiental cheia de mata nativa, a uns 20 minutos do centro de Campinas.",
    ],
    fatos: [
      { numero: "1820", texto: "fundação" },
      { numero: "1883", texto: "casa sede" },
      { numero: "APA",  texto: "área de proteção" },
    ],
    link_texto: "Conhecer a fazenda",
    link: "https://www.fazendadascabras.com.br",
  },

  /* ===== CONFIRMAÇÃO DE PRESENÇA ===== */
  rsvp: {
    titulo: "Confirme sua presença",
    subtitulo: "Pedimos que confirme até <b>3 de maio de 2027</b>. Você pode voltar aqui e alterar sua resposta quando quiser.",
    /* Opções do campo "Restrição alimentar" (a primeira é a padrão) */
    restricoes: ["Nenhuma", "Vegetariana", "Vegana", "Sem glúten", "Sem lactose", "Alergia (descrever abaixo)"],
    /* Máximo de acompanhantes por convite. Se aumentar, mude também
       MAX_ACOMPANHANTES no Code.gs do Apps Script. */
    max_acompanhantes: 3,
    nota: "Ao enviar, sua resposta fica visível apenas para os noivos.",
  },

  /* ===== COMO CHEGAR ===== */
  viagem: {
    titulo: "Como chegar e onde ficar",
    subtitulo: "Joaquim Egídio é um distrito charmoso de Campinas, com casarões, bares e restaurantes, a cerca de 100 km de São Paulo.",
    blocos: [
      { titulo: "De avião", itens: [
        "<b>Viracopos (VCP)</b>, em Campinas: cerca de 40 km, uns 45 minutos de carro.",
        "Viracopos tem voos diretos de várias capitais, como Goiânia e Cuiabá: é o caminho mais fácil para quem vem do Centro-Oeste.",
        "<b>Guarulhos (GRU)</b> ou <b>Congonhas (CGH)</b>: cerca de 110 km, de 1h30 a 2h, conforme o trânsito. Para quem vem do exterior, Guarulhos é a melhor opção.",
      ]},
      { titulo: "De carro", itens: [
        "De São Paulo, pela Rodovia dos Bandeirantes ou Anhanguera até Campinas, depois sentido Sousas e Joaquim Egídio.",
        "O último trecho tem estradas estreitas: dirija com calma, principalmente à noite.",
      ]},
      { titulo: "Onde ficar", itens: [
        "<b>Pousadas em Joaquim Egídio e Sousas</b>: as mais próximas, a poucos minutos da fazenda.",
        "<b>Hotéis no Cambuí</b>, em Campinas: mais opções, a cerca de 25 minutos.",
        "Vamos indicar hotéis parceiros e transporte assim que estiverem fechados.",
      ]},
    ],
  },

  /* ===== LISTA DE PRESENTES ===== */
  presentes: {
    titulo: "Lista de presentes",
    subtitulo: "Sua presença é o nosso maior presente. Se quiser nos mimar, montamos cotas da nossa lua de mel em Okinawa, no Japão, e de coisinhas para a casa nova. O valor vai por Pix, e você pode marcar o presente para que ele não se repita.",
    pix: "laurafaellima@gmail.com",
    /* id: identificador único, sem espaços nem acentos. NÃO mude o id de um
           presente que alguém já marcou (a marcação na planilha usa o id).
       valor: em reais, só o número. 0 = valor livre (pode ser dado várias vezes).
       icone: bus, dinner, camera, rice, knife, matcha, cutlery, lantern,
              micro, pot, pan, thermos, ring */
    lista: [
      { id: "okinawa-passeio", nome: "Passeio em Okinawa",        descricao: "Um dia de passeio a dois na lua de mel.",               valor: 500,  icone: "bus" },
      { id: "okinawa-jantar",  nome: "Jantar em Okinawa",         descricao: "Um jantar especial para dois na lua de mel.",           valor: 600,  icone: "dinner" },
      { id: "camera",          nome: "Câmera analógica",          descricao: "Para registrar a lua de mel em filme.",                 valor: 500,  icone: "camera" },
      { id: "arroz",           nome: "Panela de arroz Zojirushi", descricao: "A clássica japonesa, para o arroz perfeito todo dia.",  valor: 900,  icone: "rice" },
      { id: "nakiri",          nome: "Faca japonesa Nakiri",      descricao: "Uma faca Musashi, feita em Seki.",                      valor: 1200, icone: "knife" },
      { id: "matcha",          nome: "Kit de matcha",             descricao: "Tigela e batedor de bambu para o matcha de cada manhã.", valor: 250,  icone: "matcha" },
      { id: "talheres",        nome: "Jogo de talheres Muji",     descricao: "Talheres simples e bonitos para a casa nova.",          valor: 350,  icone: "cutlery" },
      { id: "luminaria",       nome: "Luminária japonesa",        descricao: "Uma lanterna de papel para a sala.",                    valor: 450,  icone: "lantern" },
      { id: "microondas",      nome: "Micro-ondas",               descricao: "Para os jantares de última hora.",                      valor: 1000, icone: "micro" },
      { id: "le-creuset",      nome: "Panela Le Creuset",         descricao: "A panela de ferro para a vida toda.",                   valor: 2500, icone: "pot" },
      { id: "ceramica",        nome: "Panela de cerâmica",        descricao: "Para o feijão de domingo.",                             valor: 300,  icone: "pan" },
      { id: "garrafa",         nome: "Garrafa térmica de café",   descricao: "Café quentinho a manhã inteira.",                       valor: 200,  icone: "thermos" },
      { id: "livre",           nome: "Cota livre",                descricao: "Qualquer valor que caiba no seu coração.",              valor: 0,    icone: "ring" },
    ],
  },

  /* ===== DÚVIDAS FREQUENTES ===== */
  duvidas: {
    titulo: "Dúvidas frequentes",
    subtitulo: "Não achou o que procurava? Fale com a gente.",
    perguntas: [
      { pergunta: "Posso levar acompanhante?",              resposta: "O convite indica quantas pessoas estão incluídas. Se tiver dúvida, fale com a gente antes de confirmar." },
      { pergunta: "Crianças são bem-vindas?",               resposta: "Sim! A fazenda tem muito espaço ao ar livre para elas brincarem." },
      { pergunta: "E se chover?",                           resposta: "Julho costuma ser seco, mas a fazenda tem espaços cobertos. A festa acontece de qualquer jeito." },
      { pergunta: "Vai fazer frio?",                        resposta: "Durante o dia costuma fazer sol e uns 23 °C; à noite esfria bem, por volta de 10 °C. Um casaco faz diferença." },
      { pergunta: "Até quando posso confirmar presença?",   resposta: "Até 3 de maio de 2027. Depois disso, fale direto com a gente." },
      { pergunta: "Posso tirar fotos durante a cerimônia?", resposta: "Pedimos uma cerimônia sem celulares. Nossos fotógrafos vão compartilhar tudo depois. Na festa, fique à vontade!" },
    ],
  },

};
