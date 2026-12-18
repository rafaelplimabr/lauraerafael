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
  aviso_exemplos: "",

  /* Contatos: aparecem no rodapé e nas mensagens de erro do RSVP.
     numero: só dígitos, com 55 e DDD. exibir: como aparece na tela. */
  whatsapp: [
    { nome: "Laura",  numero: "5519999205287", exibir: "(19) 99920-5287" },
    { nome: "Rafael", numero: "5516996348884", exibir: "(16) 99634-8884" },
    { nome: "Maiara, nossa assessora", numero: "5519995944808", exibir: "(19) 99594-4808" },
  ],

  /* ===== NOSSA HISTÓRIA ===== */
  historia: {
    rotulo: "Desde 2025",
    titulo: "Nossa história",
    subtitulo: "Do dia em que nos conhecemos até o sim, no Japão.",
    /* Linha do tempo. data: ano-mês-dia. O tempo entre um marco e outro
       é calculado sozinho. local e texto podem ficar "" (vazios).
       icone: conhecer, jantar, coracao, anel, casamento */
    marcos: [
      { data: "2025-04-26", local: "São Paulo",                     icone: "conhecer",  titulo: "Nos conhecemos",      texto: "Na career fair da École Centrale." },
      { data: "2025-05-17", local: "São Paulo",                     icone: "jantar",    titulo: "O primeiro encontro", texto: "Um carbonara no Famiglia Mancini." },
      { data: "2025-06-14", local: "Campinas",                      icone: "coracao",   titulo: "Começamos a namorar", texto: "" },
      { data: "2026-10-10", local: "Kawaguchiko, Japão",            icone: "anel",      titulo: "O pedido",            texto: "De frente para o Monte Fuji, no meio do handshake de Operação Cupido." },
      { data: "2027-07-03", local: "Fazenda das Cabras, Campinas",  icone: "casamento", titulo: "O casamento",         texto: "Com vocês." },
    ],
    galeria_titulo: "O pedido, no Japão",
    galeria_data: "10 de outubro de 2026",
    /* grande: true deixa a foto maior (use em uma só) */
    galeria: [
      { foto: "pedido",      legenda: "Omakase is finally over", grande: true },
      { foto: "abraco-fuji", legenda: "Ufa, ela aceitou!" },
      { foto: "anel",        legenda: "Noivos!" },
      { foto: "selfie",      legenda: "" },
      { foto: "fuji",        legenda: "" },
      { foto: "kochia",      legenda: "" },
    ],
  },

  /* ===== O GRANDE DIA ===== */
  dia: {
    rotulo: "03 · 07 · 2027",
    titulo: "O grande dia",
    subtitulo: "Sábado, 3 de julho de 2027, na Fazenda das Cabras.",
    programacao: [
      { hora: "14h30", icone: "drinks",    titulo: "Chegada dos convidados", texto: "Horário do convite. A cerimônia começa às 15h." },
      { hora: "15h",   icone: "cerimonia", titulo: "Cerimônia",               texto: "Ao ar livre, nos jardins da fazenda." },
      { hora: "16h",   icone: "brinde",    titulo: "Coquetel",                texto: "Um brinde depois da cerimônia." },
      { hora: "17h",   icone: "brinde",    titulo: "Abertura do salão",       texto: "O salão abre para a festa." },
      { hora: "17h30", icone: "jantar",    titulo: "Entrada dos noivos",      texto: "Entrada e brinde dos noivos, com abertura das ilhas gastronômicas." },
      { hora: "até 0h", icone: "festa",     titulo: "Festa",                   texto: "A pista fica aberta até a meia-noite." },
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
    rotulo: "Joaquim Egídio · desde 1820",
    titulo: "A fazenda",
    paragrafos: [
      "A Fazenda das Cabras nasceu em 1820 e foi fazenda de café no século 19. A casa sede, de 1883, mantém o casarão colonial de paredes vermelhas e janelas verdes, cercado por palmeiras imperiais e figueiras centenárias.",
      "Fica em Joaquim Egídio, cercada de mata nativa, a uns 20 minutos do centro de Campinas.",
    ],
    fatos: [
      { numero: "1820", texto: "fundação" },
      { numero: "1883", texto: "casa sede" },
    ],
    link_texto: "Conhecer a fazenda",
    link: "https://www.fazendadascabras.com.br",
  },

  /* ===== CONFIRMAÇÃO DE PRESENÇA ===== */
  rsvp: {
    rotulo: "R.S.V.P.",
    titulo: "Confirme sua presença",
    subtitulo: "Pedimos que confirme até <b>3 de maio de 2027</b>.",
    /* Opções do campo "Restrição alimentar" (a primeira é a padrão) */
    restricoes: ["Nenhuma", "Vegetariana", "Vegana", "Sem glúten", "Sem lactose", "Alergia (descrever abaixo)"],
    /* Máximo de acompanhantes por convite. Se aumentar, mude também
       MAX_ACOMPANHANTES no Code.gs do Apps Script.
       Campo "Vai levar criança?": a primeira opção é a padrão. */
    max_acompanhantes: 1,
    criancas: ["Não", "Sim"],
    nota: "Ao enviar, sua resposta fica visível apenas para os noivos.",
  },

  /* ===== COMO CHEGAR ===== */
  viagem: {
    rotulo: "Campinas · SP",
    titulo: "Como chegar e onde ficar",
    subtitulo: "Joaquim Egídio é um distrito charmoso de Campinas, com casarões, bares e restaurantes, a cerca de 100 km de São Paulo.",
    blocos: [
      { titulo: "De avião", itens: [
        "<b>Viracopos (VCP)</b>, em Campinas: cerca de 40 km, uns 45 minutos de carro.",
        "Viracopos tem voos diretos de várias capitais, como Goiânia: é o caminho mais fácil para quem vem do Centro-Oeste.",
        "<b>Guarulhos (GRU)</b> ou <b>Congonhas (CGH)</b>: cerca de 110 km, de 1h30 a 2h, conforme o trânsito.",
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
    rotulo: "Com carinho",
    titulo: "Lista de presentes",
    subtitulo: "Sua presença é o nosso maior presente. Se quiser nos presentear, montamos cotas da nossa lua de mel em Okinawa, no Japão, e de coisas legais para a casa nova. O valor vai por Pix, e você pode marcar o presente para que ele não se repita.",
    pix: "laurafaellima@gmail.com",
    nota_fotos: "",
    /* id: identificador único, sem espaços nem acentos. NÃO mude o id de um
           presente que alguém já marcou (a marcação na planilha usa o id).
       valor: em reais, só o número. 0 = valor livre (pode ser dado várias vezes).
       icone: desenho usado quando não há foto. Opções: bus, dinner, camera,
              rice, knife, matcha, cutlery, lantern, micro, pot, pan, thermos, ring
       foto (opcional): arquivo em img/, sem ".jpg". Fotos 4:3 ficam melhor.
       credito e credito_link: autoria e licença da foto, quando pedidas.
       link (opcional): página do produto, aparece como "Ver produto". */
    lista: [
      { id: "okinawa-passeio", nome: "Passeio em Okinawa",        descricao: "Um dia de passeio a dois na lua de mel.",               valor: 350,  icone: "bus",
        foto: "presentes/okinawa-passeio", credito: "Foto: Kugel · CC BY-SA 4.0", credito_link: "https://commons.wikimedia.org/wiki/File:Kouri_Bridge_202006.jpg" },
      { id: "okinawa-jantar",  nome: "Jantar em Okinawa",         descricao: "Um jantar especial para dois na lua de mel.",           valor: 200,  icone: "dinner",
        foto: "presentes/okinawa-jantar", credito: "Foto: Yuet Man Lee · CC BY-SA 4.0", credito_link: "https://commons.wikimedia.org/wiki/File:Okinawan_cuisine_set.jpg" },
      { id: "okinawa-churaumi", nome: "Aquário Churaumi",        descricao: "Ingressos para ver os tubarões-baleia no aquário de Okinawa.", valor: 150,  icone: "bus",
        foto: "presentes/okinawa-churaumi", credito: "Foto: pelican · CC BY-SA 2.0", credito_link: "https://commons.wikimedia.org/wiki/File:Whale_Shark_-_Churaumi_aquarium,_Okinawa,_Japan.jpg" },
      { id: "okinawa-snorkel", nome: "Snorkel nos corais",       descricao: "Uma manhã de snorkel entre os corais e os peixes de Okinawa.", valor: 550,  icone: "bus",
        foto: "presentes/okinawa-snorkel", credito: "Foto: keiyac · CC BY-SA 2.0", credito_link: "https://commons.wikimedia.org/wiki/File:Coral_reef_life_near_Akajima_19.jpg" },
      { id: "okinawa-kerama", nome: "Um dia nas Ilhas Kerama",   descricao: "Barco até Zamami e a praia Furuzamami, de água azul-turquesa.", valor: 900,  icone: "bus",
        foto: "presentes/okinawa-kerama", credito: "Foto: Hashi photo · CC BY 3.0", credito_link: "https://commons.wikimedia.org/wiki/File:Furuzamami_beach_Okinawa_Zamami.jpg" },
      { id: "camera",          nome: "Câmera instax mini Evo",    descricao: "Fotografa em digital e imprime na hora, em filme instantâneo, as fotos da lua de mel.", valor: 1900, icone: "camera",
        foto: "presentes/camera", link: "https://loja.fujifilm.com.br/products/camera-e-impressora-para-smartphone-fujifilm-instax-mini-evo-black" },
      { id: "arroz",           nome: "Panela de arroz Zojirushi", descricao: "Pressão e indução, feita no Japão, na versão de 220 V. O arroz perfeito todo dia.",  valor: 2900,  icone: "rice",
        foto: "presentes/arroz", link: "https://wafuu.com/products/zojirushi-pressure-ih-rice-cooker-nwyqh10-5-cup-se-plug-made-in-japan-220230v" },
      { id: "nakiri",          nome: "Faca Nakiri Masakage Koishi",      descricao: "Aço Aogami Super, forjada à mão em Echizen, no Japão.",                      valor: 1400, icone: "knife",
        foto: "presentes/nakiri", link: "https://knifewear.com/products/masakage-koishi-as-nakiri-165mm" },
      { id: "matcha",          nome: "Kit de matcha Hasami",      descricao: "Tigela feita à mão em porcelana de Hasami, batedor e colher de bambu.", valor: 450,  icone: "matcha",
        foto: "presentes/matcha", link: "https://wafuu.com/products/world-create-aika-hasami-ware-matcha-tea-set-3pcs-yoi-approx-13-5-20-8-5cm" },
      { id: "talheres",        nome: "Talheres Sori Yanagi",     descricao: "Jogo para 4 pessoas. Desenho de 1974, em inox, até hoje sem mudanças.",          valor: 1400,  icone: "cutlery",
        foto: "presentes/talheres", link: "https://shop.tortoisegeneralstore.com/products/sori-yanagi-stainless-steel-flatware" },
      { id: "luminaria",       nome: "Luminária Akari 1A",        descricao: "Desenho de Isamu Noguchi, de papel washi e bambu, feita à mão em Gifu.",                    valor: 1100,  icone: "lantern",
        foto: "presentes/luminaria", link: "https://shop.noguchi.org/products/akari-1a" },
      { id: "microondas",      nome: "Micro-ondas BALMUDA The Range",               descricao: "Para os jantares de última hora, com o design da BALMUDA.",                      valor: 1800, icone: "micro",
        foto: "presentes/microondas", link: "https://wafuu.com/products/balmuda-the-range-oven-range-white-balmuda-the-range-k09a-wh" },
      { id: "cafeteira",       nome: "Cafeteira Philips Série 1200", descricao: "Superautomática: mói o grão na hora e tira o espresso num toque, com vaporizador para o leite.", valor: 2450, icone: "thermos",
        foto: "presentes/cafeteira", link: "https://www.philips.com.br/c-p/EP1220_12" },
      { id: "le-creuset",      nome: "Panela Le Creuset",         descricao: "A panela de ferro para a vida toda.",                   valor: 1550, icone: "pot",
        foto: "presentes/le-creuset", link: "https://store.y-yacht.co.jp/products/05100202" },
      { id: "ceramica",        nome: "Donabe Ginpo Kikka",        descricao: "Panela de barro japonesa, de tampa dupla, para arroz e cozidos no fogo.", valor: 340,  icone: "pan",
        foto: "presentes/ceramica", link: "https://wafuu.com/products/ginpo-kikka-3-cup-japanese-rice-donabe" },
      { id: "garrafa",         nome: "Garrafa térmica Zojirushi",  descricao: "Um litro, com copo. Mantém o café acima de 80 °C por 6 horas.", valor: 180,  icone: "thermos",
        foto: "presentes/garrafa", link: "https://wafuu.com/products/zojirushi-water-bottle-stainless-1-03l-black-sj-js10-ba" },
      { id: "mixer-black-decker", nome: "Processador e mixer BLACK+DECKER Freestyle 220 V", descricao: "Um 2 em 1 para preparar molhos e temperos, com uma tigela de vidro e três de cerâmica.", valor: 350,  icone: "pot",
        link: "https://eletro.blackanddecker.com.br/produto/mixf-b2/multi-processador-e-mixer-2-em-1-freestyle-220v" },
      { id: "bialetti-mukka-express", nome: "Cafeteira Bialetti Mukka Express", descricao: "A cafeteira italiana de vaquinha que prepara cappuccino direto no fogão.", valor: 550,  icone: "thermos" },
      { id: "livre",           nome: "Cota livre",                descricao: "Qualquer valor que caiba no seu coração.",              valor: 0,    icone: "ring" },
    ],
  },

  /* ===== DÚVIDAS FREQUENTES ===== */
  duvidas: {
    rotulo: "Perguntas",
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
