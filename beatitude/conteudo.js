/* ─────────────────────────────────────────────────────────────
   CONTEÚDO DO SITE. É o único ficheiro a mudar para acrescentar projetos.

   Para acrescentar um projeto:
   1. Ponha as fotografias em  media/g/   (JPG, cerca de 1500 px no lado maior)
      e os vídeos em           media/v/   (MP4, até 25 MB cada).
   2. Copie o MODELO abaixo para dentro da lista PROJETOS e preencha.
   A ordem não importa: o site arruma por ano, do mais recente para o mais antigo.

   MODELO
   {
     id: "nome-curto",                 // sem espaços nem acentos; é o endereço: #nome-curto
     titulo: "Nome do projeto",
     ano: 2026,
     grupo: "criacao",                 // "criacao", "danca" ou "fotografia"
     tipo: { pt: "Performance", en: "Performance" },
     com: "Companhia ou artista",      // opcional
     onde: { pt: "Lisboa, maio de 2026", en: "Lisbon, May 2026" },   // opcional
     pode: { pt: "um eco", en: "an echo" },   // completa a frase "A dança pode ser…" (versão E1)
     cor: "#2f5d8a",                   // uma cor tirada das fotografias
     texto: { pt: "…", en: "…" },      // use \n para mudar de parágrafo
     ficha: [ [{ pt: "Criação", en: "Created by" }, "Beatriz Pereira"] ],
     media: [ "foto-1", "foto-2",      // nome do ficheiro sem .jpg; a primeira é a capa
              { video: "filme", capa: "foto-1" } ]   // media/v/filme.mp4
   },

   Só id, titulo, ano e grupo são obrigatórios.
   Se faltar uma das línguas, aparece a outra.
   ───────────────────────────────────────────────────────────── */

const PESSOA = {
  nome: "Beatriz Pereira",
  marca: "Beatitude",
  email: "beatriz.rocha.pereira@gmail.com",
  instagram: "beaa.titudes",
  retrato: "retrato-1",
  retrato2: "retrato-2",
  criacao: {
    pt: "O meu trabalho é uma procura constante para encontrar a melhor forma de interpretar as ideias que tenho sobre mim e o mundo em que vivo.",
    en: "My work is a constant search to find the best way to interpret the ideas I have about myself and the world I live in."
  },
  danca: {
    pt: "O meu trabalho criativo tem-se tornado cada vez mais multidisciplinar. Acredito que as outras áreas artísticas, tanto as artes performativas como as artes plásticas, trazem maior profundidade ao estado puro da dança.",
    en: "My creative work has become increasingly multidisciplinary. I believe that other art forms, either performative or plastic, provide a bigger depth to the pure state of dance."
  },
  arquivo: {
    pt: "Um arquivo completo de todos os projetos em que estive envolvida.",
    en: "A complete archive of all the projects I have been involved in."
  },
  /* Fotografia que aparece na entrada, e a de cada linha do menu quando se passa por ela. */
  entrada: { inicio: "equinox-3", sobre: "retrato-1", criacao: "solstitium-1", danca: "macico-5", arquivo: "arquivo-8", contacto: "retrato-2" },
  bio: {
    pt: "Beatriz Pereira iniciou o seu percurso na dança por pura diversão, passando por estilos como danças urbanas, jazz, dança contemporânea e clássica, antes de se licenciar pela ESD. Durante um Erasmus na HAMU, descobriu a paixão pela composição e criação, o que influenciou profundamente o seu trajeto artístico.\nDesde 2022, trabalha como freelancer, colaborando como intérprete e co-criadora em projetos de artistas nacionais e internacionais. No seu percurso destaca o encontro com Fátima Piedade, Sylvia Rijmer, Rob Hayden, Sónia Baptista, Hervé Palito e Clara Marchana.\nEntre 2023 e 2024, realizou uma formação na Performact e embarcou numa residência artística através de uma bolsa de apoio à criação da RAMA. Foi durante esta que pôde explorar a interdisciplinaridade da dança aliada a outros materiais como o têxtil e o barro, colaborando com artistas que não são, originalmente, do universo da dança ou do movimento.\nAssim, o seu trajeto tem-lhe permitido desenvolver projetos da sua própria autoria onde explora o corpo através da dança e de outras vertentes artísticas. Beatriz dedica-se a investigar o corpo e o movimento, expandindo os limites da dança através de colaborações com artistas de diferentes vertentes artísticas: moda, cerâmica, música, beatbox, fotografia.\nO seu trabalho reflete uma busca constante por novas respostas sobre o que é e o que pode ser a dança e as suas possibilidades enquanto arte multidisciplinar.",
    en: "Beatriz Pereira began her journey in dance purely for fun, exploring styles such as urban dance, jazz, contemporary and classical dance, before graduating from ESD. During an Erasmus exchange at HAMU, she discovered a passion for composition and creation, which profoundly influenced her artistic path.\nSince 2022, she has been working as a freelancer, collaborating as a performer and co-creator on projects with both national and international artists. Key encounters in her career include working with Fátima Piedade, Sylvia Rijmer, Rob Hayden, Sónia Baptista, Hervé Palito, and Clara Marchana.\nBetween 2023 and 2024, she undertook training at Performact and participated in an artistic residency supported by a creation grant from RAMA. It was during this residency that she was able to explore the interdisciplinarity of dance combined with other materials such as textiles and clay, collaborating with artists from outside the world of dance or movement.\nHer path has thus allowed her to develop self-authored projects in which she explores the body through dance and other artistic dimensions. Beatriz is dedicated to researching the body and movement, expanding the boundaries of dance through collaborations with artists from various disciplines: fashion, ceramics, music, beatbox, photography.\nHer work reflects a continuous search for new answers to what dance is and what it can be, as well as its potential as a multidisciplinary art form."
  }
};

const F = {
  criacao: { pt: "Criação", en: "Created by" }, coreografia: { pt: "Coreografia", en: "Choreography" },
  designer: { pt: "Designer", en: "Designer" }, direcao: { pt: "Direção criativa", en: "Creative direction" },
  producao: { pt: "Produção", en: "Production" }, som: { pt: "Som e música ao vivo", en: "Sound and live music" },
  musica: { pt: "Música", en: "Music" }, interpretes: { pt: "Intérpretes", en: "Performers" },
  fotografia: { pt: "Fotografia", en: "Photography" }, video: { pt: "Vídeo", en: "Video" }
};

const PROJETOS = [
  {
    id: "solstitium", titulo: "SOLSTITIUM", ano: 2025, grupo: "criacao",
    tipo: { pt: "Performance e desfile de moda", en: "Performance art fashion show" },
    pode: { pt: "o sol", en: "the sun" }, cor: "#e2a01b",
    texto: {
      pt: "SOLSTITIUM é uma homenagem à energia solar como força primordial da vida.\nCada gesto, som e presença no palco torna-se uma extensão dessa energia vital, uma força que desperta, transforma e renasce. Ao invocar os elementos da natureza no seu auge, a performance propõe uma profunda reconexão com o mundo natural e convida o público a refletir sobre o distanciamento da humanidade da Terra.\nMais do que um espetáculo, é um convite sensorial e simbólico para recordar a origem, o ritmo e a energia que nos sustenta.",
      en: "SOLSTITIUM is a tribute to solar energy as the primordial force of life.\nEvery gesture, sound and presence on stage becomes an extension of that vital energy, a force that awakens, transforms and is reborn. By invoking the elements of nature at their peak, the performance proposes a deep reconnection with the natural world and invites the audience to reflect on humanity's distance from the Earth.\nMore than a show, it is a sensory and symbolic invitation to remember the origin, the rhythm and the energy that sustain us."
    },
    ficha: [[F.coreografia, "Beatriz Pereira"], [F.designer, "Manel Baer"], [F.direcao, "Tatjana Jourdain, Marco Gomes, Manel Baer"], [F.producao, "Manel Baer, Tatjana Jourdain, Marco Gomes, Rafaela Barreiro"], [F.som, "Merai"]],
    media: ["solstitium-1", { video: "solstitium", curto: "solstitium-curto", capa: "solstitium-video" }, "solstitium-4", "solstitium-2", "solstitium-3", "solstitium-5", "solstitium-8", "solstitium-6", "solstitium-7"]
  },
  {
    id: "equinox", titulo: "EQUINOX", ano: 2025, grupo: "criacao",
    tipo: { pt: "Performance e desfile de moda", en: "Performance art fashion show" },
    pode: { pt: "um vestido", en: "a dress" }, cor: "#d8481c",
    texto: {
      pt: "Desfile de moda independente, um evento imersivo onde a moda, a arte e a natureza se entrelaçam para criar uma experiência de moda invulgar.\nEste evento vai para além da passarela convencional, apresentando uma mistura de performances ao vivo, instalações artísticas e uma mostra de coleções passadas e futuras. EQUINOX combina tecidos biológicos e têxteis renovados, uma coleção inovadora e sustentável, profundamente ligada aos ritmos da vida.\nUma celebração da mudança, da evolução e do eterno ciclo da natureza.",
      en: "An independent fashion show, an immersive event where fashion, art and nature intertwine to create an unusual fashion experience.\nIt goes beyond the conventional catwalk, bringing together live performances, art installations and a showing of past and future collections. EQUINOX combines organic fabrics and renewed textiles in an innovative, sustainable collection, deeply connected to the rhythms of life.\nA celebration of change, of evolution and of the eternal cycle of nature."
    },
    ficha: [[F.coreografia, "Beatriz Pereira"], [F.designer, "Manel Baer"], [F.direcao, "Tatjana Jourdain, Marco Gomes, Manel Baer"], [F.producao, "Manel Baer, Tatjana Jourdain, Marco Gomes, Rafaela Barreiro, Jennifer Berlin"], [F.som, "Farwarmth"]],
    media: ["equinox-1", "equinox-3", "equinox-4", "equinox-2"]
  },
  {
    id: "volta-completa", titulo: "Volta Completa", ano: 2025, grupo: "criacao",
    tipo: { pt: "Concerto performativo", en: "Concert performance" },
    pode: { pt: "um concerto", en: "a concert" }, cor: "#0e5a3c",
    texto: {
      pt: "Não é só um concerto, é a história do ciclo de vida humana.\nA multiplicidade que existe na própria Vida.\nAs canções da Merai num formato performativo.",
      en: "It is not just a concert, it is the story of the human life cycle.\nThe multiplicity that exists in Life itself.\nMerai's songs in a performative format."
    },
    ficha: [[F.coreografia, "Beatriz Pereira"], [F.musica, "Merai"], [{ pt: "Flauta", en: "Flute" }, "Vicente Silvestre"], [{ pt: "Violoncelo", en: "Cello" }, "Mariana Neves"]],
    media: ["volta-completa-1", "volta-completa-3", "volta-completa-2", "volta-completa-4"]
  },
  {
    id: "ainda-nada", titulo: "Ainda nada?", ano: 2025, grupo: "criacao",
    tipo: { pt: "Performance", en: "Performance" },
    pode: { pt: "nada, ainda", en: "nothing, yet" }, cor: "#d9d9d6", texto: "", ficha: [], media: []
  },
  {
    id: "the-future-is-dry", titulo: "The Future is Dry", ano: 2024, grupo: "criacao",
    tipo: { pt: "Performance multidisciplinar", en: "Multidisciplinary performance" },
    onde: { pt: "RAMA, Maceira", en: "RAMA, Maceira" },
    pode: { pt: "água", en: "water" }, cor: "#24456f",
    texto: {
      pt: "THE FUTURE IS DRY é um filme e uma performance site specific de dança, criados no âmbito da residência RAMA, residências artísticas na Maceira, Portugal.\nAborda a previsão alarmante de que, até 2050, um terço da população mundial enfrentará uma escassez extrema de água, uma realidade que muitas pessoas já estão a viver.\nÉ um projeto de instalação visual de dança que visa sensibilizar para a escassez de água e para as questões ambientais.",
      en: "THE FUTURE IS DRY is a film and a site-specific dance performance, created during a residency at RAMA, artistic residencies in Maceira, Portugal.\nIt addresses the alarming forecast that by 2050 a third of the world's population will face extreme water scarcity, a reality many people are already living.\nIt is a visual dance installation that aims to raise awareness of water scarcity and environmental issues."
    },
    ficha: [[{ pt: "Realizadora e videógrafa", en: "Director and videographer" }, "Runa Marie Dubrow"], [F.musica, "Rachel Desbois"], [F.interpretes, "Beatriz Pereira, Paula Gibert Roset, Natalie Ko, Sam Yuen"]],
    media: ["future-is-dry-1"]
  },
  {
    id: "amor-a-tempo", titulo: "Amor a Tempo", ano: 2024, grupo: "criacao",
    tipo: { pt: "Performance multidisciplinar", en: "Multidisciplinary performance" },
    pode: { pt: "um amor", en: "a love" }, cor: "#7c2f1d",
    texto: {
      pt: "Inspirada em memórias.\nAmores passados, amores presentes e expectativas de amores futuros.\nO amor intemporal.\nAmores alternativos, em realidades alternativas.\nRealidades auto-contidas separadas que com a nossa coabitam.\nOs lugares onde o amor existe.",
      en: "Inspired by memories.\nPast loves, present loves and expectations of future loves.\nTimeless love.\nAlternative loves, in alternative realities.\nSeparate, self-contained realities that live alongside our own.\nThe places where love exists."
    },
    ficha: [[F.criacao, "Beatriz Pereira e Merai"], [F.coreografia, "Beatriz Pereira"], [{ pt: "Som", en: "Sound" }, "Merai"]],
    media: ["amor-a-tempo-1"]
  },
  {
    id: "cultura-de-cogumelos", titulo: "Cultura de Cogumelos", ano: 2024, grupo: "criacao",
    tipo: { pt: "Performance", en: "Performance" },
    pode: { pt: "um cogumelo", en: "a mushroom" }, cor: "#c9c5bd",
    texto: {
      pt: "Não é uma dissertação sobre o fim mas sobre caminhos e escolhas.\nFungos de geração espontânea, incapazes de produzir o seu próprio alimento, dependentes de outros seres vivos para existir. Vida e morte.\nViagem egoísta, sem vergonha e deslumbrante.\nO poder e a inconsciência, o preço da falta de empatia.\nÉ sobre ser incapaz de parar.",
      en: "It is not a dissertation on the end, but on paths and choices.\nFungi of spontaneous generation, unable to produce their own food, dependent on other living beings to exist. Life and death.\nA selfish, shameless and dazzling journey.\nPower and unawareness, the price of a lack of empathy.\nIt is about being unable to stop."
    },
    ficha: [[F.criacao, "Beatriz Pereira"]],
    media: ["cogumelos-1"]
  },
  {
    id: "the-fucking-colonizers", titulo: "The Fucking Colonizers", ano: 2022, grupo: "criacao",
    tipo: { pt: "Performance", en: "Performance" },
    pode: { pt: "uma batalha", en: "a battle" }, cor: "#8d1f3c",
    texto: {
      pt: "Uma ode aos mais poderosos impérios que dividiram o mundo em dois. Uma luta entre os dois povos que colonizaram o mundo numa batalha sobre qual deles foi o melhor a ser pior.",
      en: "An ode to the most powerful empires, which split the world in two. A fight between the two peoples who colonised the world, in a battle over which of them was best at being worst."
    },
    ficha: [[F.criacao, { pt: "Coletivo informal Los Ibéricos", en: "Los Ibéricos, an informal collective" }], [F.interpretes, "Amélia Caldas, Alonso Rosón, Beatriz Pereira, Perla del Rocío, Renée Fischtel"]],
    media: ["colonizers-1"]
  },
  {
    id: "parte-para-destapar", titulo: "Parte para desTapar", ano: 2021, grupo: "criacao",
    tipo: { pt: "Performance", en: "Performance" },
    pode: { pt: "tirar o casaco", en: "taking off the coat" }, cor: "#a8601f",
    texto: {
      pt: "Pois, mas não vou usar biquíni, não cobre a barriga. Mas não vou tirar o casaco, nem está assim tanto calor. Que vergonha acenar com esta “asa” debaixo do braço a abanar. É que eu só uso roupa larga porque é mais confortável. Nem penses vou tirar as meias ao pé de ti. Mas quem me dera ter mamas como as dela…\nUm dueto, onde se exploram as inseguranças do corpo e o caminho para a sua aceitação.",
      en: "Right, but I'm not wearing a bikini, it doesn't cover my belly. But I'm not taking my coat off, it isn't even that hot. How embarrassing to wave with this “wing” flapping under my arm. I only wear baggy clothes because they're more comfortable. No way am I taking my socks off near you. But I wish I had breasts like hers…\nA duet exploring the body's insecurities and the path to accepting it."
    },
    ficha: [[F.criacao, "Beatriz Pereira"], [{ pt: "Interpretação", en: "Performed by" }, "Amélia Caldas e Beatriz Pereira"]],
    media: ["destapar-1", "destapar-2"]
  },

  /* ── Dança: trabalho como intérprete ── */
  {
    id: "a-hierarquia-do-medo", titulo: "A Hierarquia do Medo!", ano: 2024, grupo: "danca",
    com: "NO é Artes Performativas",
    onde: { pt: "Teatro das Figuras, Faro, setembro de 2024", en: "Teatro das Figuras, Faro, September 2024" },
    pode: { pt: "um ritual", en: "a ritual" }, cor: "#b3423a",
    texto: {
      pt: "A Hierarquia do Medo! é uma performance coreográfica queer, ritualística e imersiva, resultante de um ano de investigação em torno de pessoas sobreviventes de estados prolongados de violência. Esta é, portanto, uma ode a seres humanos que inspiram pela sua resiliência e força, mesmo sendo pouco visíveis ao olho nu desta que é a nossa sociedade contemporânea.",
      en: "A Hierarquia do Medo! (The Hierarchy of Fear!) is a queer, ritualistic and immersive choreographic performance, the result of a year of research with people who have survived prolonged states of violence. It is therefore an ode to human beings who inspire through their resilience and strength, even while barely visible to the naked eye of our contemporary society."
    },
    ficha: [[F.criacao, "Noé"], [{ pt: "Interpretação e colaboração", en: "Performed and developed with" }, "Amélia Amil, AURORA, Beatriz Pereira, Inês Gonçalves, João Pataco, Junis Becherer, Luana Fernandes, REZMORAH, Noé Quintela"], [{ pt: "Luzes", en: "Lighting" }, "Inês Mateus"], [F.fotografia, "Pedro Marcelino Custódio"]],
    media: ["hierarquia-1", "hierarquia-2"]
  },
  {
    id: "me-as-you", titulo: "Me as You", ano: 2024, grupo: "danca",
    com: "Ben Mucznik",
    onde: { pt: "Festival Multiplicidades, Santa Cruz, junho de 2024", en: "Festival Multiplicidades, Santa Cruz, June 2024" },
    pode: { pt: "nós", en: "us" }, cor: "#3f7fae",
    texto: {
      pt: "Damos por nós a fundir-nos, a transformar-nos e a mover-nos como um só. Ao ligarmo-nos uns aos outros conseguimos sentir-nos a um nível íntimo, permitindo a transformação e a ligação, sem continuar a evitar conflitos.\nVejo-me a mim em “Nós”?",
      en: "We find ourselves merging, becoming and moving as one. By connecting to each other we are able to sense ourselves on an intimate level, allowing transformation and connection, no longer avoiding conflicts.\nDo I see myself in “We”?"
    },
    ficha: [[{ pt: "Cocriação e interpretação", en: "Co-creators and performers" }, "Beatriz Pereira, Bharath Yadav, Garance Bergeonneau, Leoni Eibes, Lisa Portier, Luz Eizaguirre, Magdaléna Havlínová, Vilma Kärkkäinen"]],
    media: ["me-as-you-1"]
  },
  {
    id: "macico", titulo: "MACIÇO", ano: 2023, grupo: "danca",
    com: "CORPO Companhia de Dança",
    onde: { pt: "Alcanena, março de 2023; Teatro José Lúcio da Silva, Leiria, maio de 2023", en: "Alcanena, March 2023; Teatro José Lúcio da Silva, Leiria, May 2023" },
    pode: { pt: "barro", en: "clay" }, cor: "#a14a24",
    texto: {
      pt: "Estórias em corpo vivo esculpidas por gentes.\nSantuário do tempo geológico. Chão comum que nos sustenta, reinventando-se a cada momento. Mutável, impermanente e imprevisível. Um regresso a casa. MACIÇO propõe uma reflexão sobre corpos que resgatam uma humanidade una com a natureza, que carregam em si as memórias e a dualidade ora dura, ora frágil. Um diálogo interdisciplinar entre a Dança, o Barro e o Vídeo, que trazem a palco uma viagem sensorial, um olhar contemporâneo sobre a ruralidade e as estórias da serra, onde encontrámos um Maciço para nos depararmos com o facto que habitamos nele tanto quanto ele habita em nós.",
      en: "Stories in living bodies, sculpted by people.\nA sanctuary of geological time. The common ground that sustains us, reinventing itself at every moment. Mutable, impermanent and unpredictable. A return home. MACIÇO reflects on bodies that recover a humanity at one with nature, carrying memories and a duality that is now hard, now fragile. An interdisciplinary dialogue between Dance, Clay and Video that brings to the stage a sensory journey, a contemporary look at rural life and the stories of the hills, where we found a Massif only to realise that we inhabit it as much as it inhabits us."
    },
    ficha: [[F.criacao, "Rute Vitorino"], [{ pt: "Cocriação e interpretação, ceramistas", en: "Co-creators and performers, ceramicists" }, "Ana Lousada, Carlos Neto"], [{ pt: "Cocriação e interpretação, bailarinos", en: "Co-creators and performers, dancers" }, "Beatriz Pereira, Clara Marchana, Júlio Benfica, Patrícia Roda, Rute Vitorino"], [F.video, "Rafael Almeida"]],
    media: ["macico-1", "macico-2", "macico-5", "macico-4", "macico-6", "macico-3"]
  },
  {
    id: "da-lhes-baile", titulo: "Dá-lhes Baile!", ano: 2023, grupo: "danca",
    com: "Reportório Conce Nunes",
    onde: { pt: "CCB, julho de 2023", en: "CCB, July 2023" },
    pode: { pt: "um baile", en: "a ball" }, cor: "#1c3fa8",
    texto: { pt: "Viagem pelos 40 anos de carreira da artista Conce Nunes.", en: "A journey through the 40-year career of the artist Conce Nunes." },
    ficha: [[F.criacao, "Conce Nunes"], [F.interpretes, "Anne Buntmann, Beatriz Pereira, Caterina Scarpello, Eric Meireles, Lilli Schulz, Matgorzata Suś, Rogério Santana, Rui Neto"], [{ pt: "Assistência de produção", en: "Production assistant" }, "Camila Ariza"], [F.fotografia, "Sara Camilo"]],
    media: ["baile-1", { video: "baile", curto: "baile-curto", capa: "baile-video" }]
  },
  {
    id: "o-baile-do-fauno", titulo: "O Baile do Fauno ou Para Onde Podemos Fugir Ainda", ano: 2023, grupo: "danca",
    com: "Reportório Conce Nunes",
    onde: { pt: "Lisboa, junho e julho de 2023", en: "Lisbon, June and July 2023" },
    pode: { pt: "uma fuga", en: "an escape" }, cor: "#2b46d6", media: ["fauno-1"]
  },
  {
    id: "tunel-do-tempo", titulo: "Túnel do Tempo", ano: 2023, grupo: "danca",
    com: "Gonçalo Lobato e Frédéric Coupet",
    onde: { pt: "Festival Novas Invasões, Torres Vedras, agosto e setembro de 2023", en: "Festival Novas Invasões, Torres Vedras, August and September 2023" },
    pode: { pt: "um túnel", en: "a tunnel" }, cor: "#4b3a63", media: []
  },
  {
    id: "verbo-mentir", titulo: "VERBO MENTIR", ano: 2023, grupo: "danca",
    com: "Bruno Duarte e Luís Malaquias, com a Academia de Dança Arabesque",
    onde: { pt: "Teatro Municipal de Ourém, julho de 2023", en: "Teatro Municipal de Ourém, July 2023" },
    pode: { pt: "uma mentira", en: "a lie" }, cor: "#c73b52", media: []
  },
  {
    id: "cassandra", titulo: "CASSANDRA", ano: 2022, grupo: "danca",
    com: "Formiga Atómica e Estúdios Vítor Córdon",
    onde: { pt: "Teatro Thalia, junho de 2022", en: "Teatro Thalia, June 2022" },
    pode: { pt: "um aviso", en: "a warning" }, cor: "#6d1f8a",
    media: ["cassandra-1", "cassandra-3", "cassandra-2"]
  },

  /* ── Fotografia ── */
  {
    id: "isto-e-tudo-futebol", titulo: "Isto é Tudo Futebol", ano: 2025, grupo: "fotografia",
    com: "Carolina Mendonça", insta: "therealporcelana",
    pode: { pt: "futebol", en: "football" }, cor: "#3a78b8",
    media: ["futebol-2", "futebol-1", "futebol-4", "futebol-3", "futebol-7", "futebol-5", "futebol-6", "futebol-9", "futebol-8", "futebol-10", "futebol-11"]
  },
  {
    id: "carolina-mendonca", titulo: "Carolina Mendonça", ano: 2024, grupo: "fotografia",
    insta: "therealporcelana",
    pode: { pt: "um lençol ao vento", en: "a sheet in the wind" }, cor: "#1d1d1f",
    media: ["carolina-2", "carolina-1", "carolina-6", "carolina-4", "carolina-3", "carolina-5"]
  },
  {
    id: "hugo-david", titulo: "Hugo David", ano: 2024, grupo: "fotografia",
    insta: "capitaogoma",
    pode: { pt: "uma serra", en: "a mountain" }, cor: "#e08f6b",
    media: ["hugo-1", "hugo-2", "hugo-3", "hugo-6", "hugo-4", "hugo-5", "hugo-8", "hugo-7", "hugo-10", "hugo-9"]
  },
  {
    id: "victorya-silva", titulo: "Victorya Silva", ano: 2023, grupo: "fotografia",
    pode: { pt: "um retrato", en: "a portrait" }, cor: "#b2202a",
    media: ["victorya-1", "victorya-4", "victorya-2", "victorya-3", "victorya-5", "victorya-6"]
  }
];

/* Fotografias do arquivo que ainda não têm projeto atribuído. */
const ARQUIVO = ["arquivo-1", "arquivo-2", "arquivo-3", "arquivo-4", "arquivo-5", "arquivo-6", "arquivo-7", "arquivo-8", "arquivo-9", "arquivo-10", "arquivo-11"];
