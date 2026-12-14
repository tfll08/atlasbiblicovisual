import { VolumeGalleryItem, ComplementaryGuideItem, FaqItem } from '../types';

export const VOLUME_GALLERY_DATA: VolumeGalleryItem[] = [
  {
    id: 'vol-1',
    volumeNumber: 1,
    title: 'O Mundo da Bíblia',
    description: 'Conheça as cidades, regiões, rios e montanhas que serviram de cenário para os relatos bíblicos.',
    accentColor: '#1B4958',
    pages: [
      {
        id: 'vol1-map',
        src: '/images/volumes/vol-1-map.webp',
        fallbackSrc: 'https://i.imgur.com/xszeYxL.png',
        alt: 'Mapa do Volume 1 - O Mundo da Bíblia',
        title: 'O Mundo da Bíblia — Visão Geográfica e Regiões',
        contentSummary: 'Mapa ilustrado reunindo as principais regiões, mares, rios e cidades que formam o cenário geográfico das Escrituras.',
        biblicalContext: 'Abrange desde o Crescente Fértil e a Mesopotâmia até Canaã, o Egito e o Mediterrâneo ao longo dos acontecimentos bíblicos.',
        howToUse: 'Consulte no início da leitura de livros históricos e proféticos para localizar rapidamente cada território citado no texto.'
      },
      {
        id: 'vol1-preview-2',
        src: '/images/marquee/preview-2.webp',
        fallbackSrc: 'https://i.imgur.com/t0qnGer.jpeg',
        alt: 'Página 03 do Atlas - O Mundo Bíblico em uma Visão Geral',
        title: 'O Mundo Bíblico em uma Visão — Canaã Entre os Impérios',
        contentSummary: 'Visão geográfica panorâmica mostrando a terra de Canaã como ponte estratégica entre o Mar Mediterrâneo, o Egito (Rio Nilo), a Síria, o Mar Vermelho e a Mesopotâmia (Rios Tigre e Eufrates).',
        biblicalContext: 'O cenário territorial do Antigo Testamento — a rota de Abraão (Gn 12), a terra prometida aos patriarcas (Gn 15:18) e a extensão do reino sob Salomão (1Rs 4:21).',
        howToUse: 'Mapa de cabeceira ideal para situar montanhas, mares e impérios vizinhos sempre que iniciar uma leitura bíblica.'
      },
      {
        id: 'vol1-preview-7',
        src: '/images/marquee/preview-7.webp',
        fallbackSrc: 'https://i.imgur.com/akSXN1x.jpeg',
        alt: 'Página 10 do Atlas - Jerusalém, a Cidade Decisiva',
        title: 'Jerusalém — A Cidade no Centro de Acontecimentos Decisivos',
        contentSummary: 'Reconstrução visual e topográfica de Jerusalém nas colinas de Judá, evidenciando o Monte do Templo, as muralhas, o Monte das Oliveiras e os acessos para Belém, Betânia e Jericó.',
        biblicalContext: 'Da conquista por Davi (2Sm 5-6) ao Templo de Salomão (1Rs 8), reconstrução dos muros com Neemias (Ne 2) e acontecimentos decisivos dos Evangelhos.',
        howToUse: 'Ajuda a compreender os relevos, os vales do Cedrom e de Hinom e a proximidade entre Jerusalém e os vilarejos ao redor.'
      },
      {
        id: 'vol1-preview-8',
        src: '/images/marquee/preview-8.webp',
        fallbackSrc: 'https://i.imgur.com/ufC1u8q.jpeg',
        alt: 'Página 31 do Atlas - Império Persa e o Retorno dos Exilados',
        title: 'Império Persa — O Retorno dos Exilados e a Reconstrução de Jerusalém',
        contentSummary: 'Extensão territorial do Império Persa do Golfo Pérsico à Ásia Menor e Egito, com o trajeto do Decreto de Ciro (539 a.C.), Susa, Persépolis e a província de Judá.',
        biblicalContext: 'Contexto de 2 Crônicas 36, Esdras, Neemias, Ester e Daniel no retorno a Jerusalém após o cativeiro na Babilônia.',
        howToUse: 'Perfeito para esclarecer os livros de Esdras, Neemias e Ester e localizar as províncias persas.'
      },
      {
        id: 'vol1-preview-9',
        src: '/images/marquee/preview-9.webp',
        fallbackSrc: 'https://i.imgur.com/A3abYP3.jpeg',
        alt: 'Página 34 do Atlas - Os Grandes Impérios da Bíblia',
        title: 'Os Grandes Impérios da Bíblia — Linha Cronológica Comparativa',
        contentSummary: 'Quadro cronológico e comparativo com mapas territoriais dos 5 impérios que influenciaram as Escrituras: Assíria, Babilônia, Pérsia, Grécia e Roma.',
        biblicalContext: 'Contextualiza a queda de Samaria (2Rs 17), o exílio (2Rs 25), as profecias de Daniel e o mundo romano no Novo Testamento.',
        howToUse: 'Guia de síntese histórica para situar rapidamente em qual império cada profeta ou acontecimento ocorreu.'
      },
      {
        id: 'vol1-preview-10',
        src: '/images/marquee/preview-10.webp',
        fallbackSrc: 'https://i.imgur.com/GjLk1yN.jpeg',
        alt: 'Página 36 do Atlas - Linha do Tempo Bíblica da Criação à Igreja Primitiva',
        title: 'Linha do Tempo Bíblica — Da Criação à Igreja Primitiva',
        contentSummary: 'Infográfico sequencial ilustrado com as 12 eras bíblicas: Criação, Patriarcas, Êxodo, Conquista, Juízes, Reino Unido, Reino Dividido, Exílio, Retorno, Segundo Templo, Jesus e Igreja Primitiva.',
        biblicalContext: 'O arco narrativo completo das Escrituras Sagradas, integrando livros históricos, poéticos, proféticos e cartas.',
        howToUse: 'Indicado para localizar rapidamente em que momento da história bíblica está a passagem que você está lendo.'
      }
    ]
  },
  {
    id: 'vol-2',
    volumeNumber: 2,
    title: 'Os Patriarcas',
    description: 'Acompanhe as jornadas de Abraão, Isaque, Jacó e José pelos caminhos da Terra Prometida e do Egito.',
    accentColor: '#8C4827',
    pages: [
      {
        id: 'vol2-map',
        src: '/images/volumes/vol-2-map.webp',
        fallbackSrc: 'https://i.imgur.com/jBpMsM3.png',
        alt: 'Mapa do Volume 2 - Jornadas dos Patriarcas',
        title: 'As Jornadas dos Patriarcas — De Ur a Canaã e ao Egito',
        contentSummary: 'Trajetos detalhados de Abraão saindo de Ur dos Caldeus até Harã e Canaã, além das movimentações de Isaque, Jacó e José até o Egito.',
        biblicalContext: 'Relatos de Gênesis 11 a 50, destacando cidades como Berseba, Hebrom, Betel, Siquém e a região de Gósen.',
        howToUse: 'Acompanhe enquanto lê o livro de Gênesis para visualizar as distâncias percorridas pelas famílias dos patriarcas.'
      },
      {
        id: 'vol2-page-1',
        src: 'https://i.imgur.com/zlX0JJf.png',
        fallbackSrc: '/images/volumes/vol-2-map.webp',
        alt: 'Página por dentro do Volume 2 - Os Patriarcas',
        title: 'Os Patriarcas — Rotas, Altares e Promessas',
        contentSummary: 'Página visual ilustrada conectando os lugares onde Abraão, Isaque e Jacó armaram suas tendas, cavaram poços e ergueram altares.',
        biblicalContext: 'Mostra a geografia das alianças em Gênesis e a ligação entre as cidades de Canaã e o Egito.',
        howToUse: 'Use em devocionais, estudos em grupo e preparação de aulas sobre fé e peregrinação.'
      },
      {
        id: 'vol2-page-2',
        src: 'https://i.imgur.com/kK9to3m.png',
        fallbackSrc: '/images/volumes/vol-2-cover.webp',
        alt: 'Página por dentro do Volume 2 - Caminhos e Regiões Patriarcais',
        title: 'Do Neguebe ao Egito — Caminhos e Regiões dos Patriarcas',
        contentSummary: 'Visualização clara das rotas pelo sul de Canaã e pela fronteira egípcia durante os períodos de fome e deslocamento das tribos.',
        biblicalContext: 'Ilustra a descida de Abraão ao Egito (Gn 12), os passos de Jacó até Padã-Arã e a trajetória de José (Gn 37–50).',
        howToUse: 'Consulte ao estudar a história de José e a chegada da família de Jacó à terra de Gósen.'
      },
      {
        id: 'vol2-preview-5',
        src: '/images/marquee/preview-5.webp',
        fallbackSrc: 'https://i.imgur.com/wk0hUnc.jpeg',
        alt: 'Página 07 do Atlas - Desertos e Caminhos nas Escrituras',
        title: 'Desertos e Caminhos — Quando o Caminho Passa Pelo Deserto',
        contentSummary: 'Mapeamento dos desertos de Sur, Parã, Neguebe e Sinai, conectando o Delta do Nilo a Canaã e destacando rotas de caravanas e poços de água.',
        biblicalContext: 'Os trajetos de Abraão pelo Neguebe (Gn 12-13), a jornada de Agar e Ismael (Gn 21) e o caminho entre Canaã e o Egito.',
        howToUse: 'Ajuda a compreender os desafios reais das viagens pelo deserto e o papel dos poços nas narrativas patriarcais.'
      }
    ]
  },
  {
    id: 'vol-3',
    volumeNumber: 3,
    title: 'Os Caminhos de Jesus',
    description: 'Explore as cidades, vilarejos e regiões por onde Jesus passou durante o seu ministério nos Evangelhos.',
    accentColor: '#B08830',
    pages: [
      {
        id: 'vol3-map',
        src: '/images/volumes/vol-3-map.webp',
        fallbackSrc: 'https://i.imgur.com/MfLDu9A.png',
        alt: 'Mapa do Volume 3 - Os Caminhos de Jesus',
        title: 'Os Caminhos de Jesus — Galileia, Samaria e Judeia',
        contentSummary: 'Visão completa das regiões e cidades dos Evangelhos, conectando Nazaré, Cafarnaum, o Mar da Galileia, Samaria, Jericó e Jerusalém.',
        biblicalContext: 'Relatos de Mateus, Marcos, Lucas e João ao longo do ministério terreno de Jesus.',
        howToUse: 'Abra junto aos Evangelhos para acompanhar cada deslocamento entre a Galileia e a Judeia.'
      },
      {
        id: 'vol3-preview-11',
        src: '/images/marquee/preview-11.webp',
        fallbackSrc: 'https://i.imgur.com/b9rPMWF.jpeg',
        alt: 'Página 01 do Volume 3 - Do Nascimento ao Início do Ministério',
        title: 'Os Caminhos de Jesus — Do Nascimento ao Início do Ministério',
        contentSummary: 'Mapa sequencial numerado dos primeiros passos de Jesus: Belém, Egito, Nazaré, Jerusalém, Rio Jordão e Galileia.',
        biblicalContext: 'Relatos de Mateus 2, Lucas 2 e Marcos 1, da fuga para o Egito ao batismo no Jordão e início do ministério na Galileia.',
        howToUse: 'Ideal para acompanhar os primeiros capítulos dos quatro Evangelhos em ordem visual.'
      },
      {
        id: 'vol3-preview-3',
        src: '/images/marquee/preview-3.webp',
        fallbackSrc: 'https://i.imgur.com/Fxs0fo4.jpeg',
        alt: 'Página 26 do Atlas - Jericó e o Caminho do Jordão',
        title: 'Jericó e o Caminho do Jordão — Subida para Jerusalém',
        contentSummary: 'Mapa topográfico mostrando Jericó, o Rio Jordão, o Mar Morto e o trajeto montanhoso de subida pelo deserto da Judeia até Jerusalém.',
        biblicalContext: 'Cenário do encontro de Jesus com Zaqueu (Lc 19), a cura de Bartimeu (Mc 10) e a parábola do Bom Samaritano (Lc 10).',
        howToUse: 'Consulte nos Evangelhos para perceber a distância e o desnível real da subida de Jericó até Jerusalém.'
      },
      {
        id: 'vol3-preview-4',
        src: '/images/marquee/preview-4.webp',
        fallbackSrc: 'https://i.imgur.com/nRM7kss.jpeg',
        alt: 'Página 33 do Atlas - O Caminho para Emaús',
        title: 'O Caminho para Emaús — A Aparição no Dia da Ressurreição',
        contentSummary: 'Mapeamento da rota a oeste de Jerusalém até Emaús pelas colinas e vales da Judeia.',
        biblicalContext: 'O encontro do Senhor ressurreto com dois discípulos na estrada de Emaús relatado em Lucas 24:13-35.',
        howToUse: 'Excelente apoio para estudos sobre a ressurreição e preparação de mensagens em Lucas 24.'
      },
      {
        id: 'vol3-preview-6',
        src: '/images/marquee/preview-6.webp',
        fallbackSrc: 'https://i.imgur.com/cMrOLht.jpeg',
        alt: 'Página 35 do Atlas - O Mar de Tiberíades após a Ressurreição',
        title: 'O Mar de Tiberíades Após a Ressurreição — Restauração de Pedro',
        contentSummary: 'Visão detalhada do Mar da Galileia com Cafarnaum, Genesaré, Magdala, Tiberíades e o ponto da aparição na praia.',
        biblicalContext: 'João 21:1-19, quando Jesus orienta os discípulos a lançarem a rede e restaura o chamado de Pedro às margens do lago.',
        howToUse: 'Use ao estudar o encerramento do Evangelho de João e os relatos às margens do Mar da Galileia.'
      },
      {
        id: 'vol3-page-extra',
        src: 'https://i.imgur.com/eeso4lO.png',
        fallbackSrc: '/images/volumes/vol-3-cover.webp',
        alt: 'Página por dentro do Volume 3 - Ministérios e Vilarejos da Galileia',
        title: 'Cidades e Vilarejos ao Redor do Mar da Galileia',
        contentSummary: 'Página ilustrada destacando os vilarejos e estradas que ligavam a região da Galileia durante as pregações e milagres de Jesus.',
        biblicalContext: 'Acompanha as viagens por Betsaida, Corazim, Caná e Nazaré descritas nos Evangelhos sinóticos e em João.',
        howToUse: 'Facilita visualizar como eram próximos os vilarejos onde Jesus ensinou e operou sinais.'
      }
    ]
  },
  {
    id: 'vol-4',
    volumeNumber: 4,
    title: 'As Viagens de Paulo',
    description: 'Siga as rotas missionárias de Paulo e entenda como as cidades e igrejas do Novo Testamento se conectavam.',
    accentColor: '#2B5349',
    pages: [
      {
        id: 'vol4-map',
        src: '/images/volumes/vol-4-map.webp',
        fallbackSrc: 'https://i.imgur.com/0zrUyqe.png',
        alt: 'Mapa do Volume 4 - As Viagens de Paulo',
        title: 'As Viagens Missionárias de Paulo pelo Mediterrâneo',
        contentSummary: 'Visão das rotas missionárias por Chipre, Ásia Menor, Macedônia, Grécia e Itália, ligando as igrejas do Novo Testamento.',
        biblicalContext: 'Livro de Atos dos Apóstolos (At 13–28) e o contexto geográfico das cartas paulinas.',
        howToUse: 'Consulte ao ler Atos ou as epístolas de Paulo para situar cidades como Antioquia, Éfeso, Filipos, Corinto e Tessalônica.'
      },
      {
        id: 'vol4-preview-1',
        src: '/images/marquee/preview-1.webp',
        fallbackSrc: 'https://i.imgur.com/0zrUyqe.png',
        alt: 'Página 67 do Atlas - Dois Anos em Roma e a Moradia de Paulo',
        title: 'Dois Anos em Roma — Pregando Sem Impedimento Algum (At 28:31)',
        contentSummary: 'Planta urbana de Roma no século I com o Fórum Romano, Rio Tibre e a moradia alugada onde Paulo recebia todos com liberdade.',
        biblicalContext: 'Encerramento do livro de Atos (At 28:30-31), período em que escreveu Efésios, Filipenses, Colossenses e Filemom.',
        howToUse: 'Consulte ao estudar o final de Atos e as cartas da prisão para visualizar a capital do império.'
      },
      {
        id: 'vol4-extra-1',
        src: 'https://i.imgur.com/DZLqZdP.png',
        fallbackSrc: '/images/volumes/vol-4-cover.webp',
        alt: 'Página ilustrada do Volume 4 - Conexões entre Cidades e Igrejas',
        title: 'Rotas e Conexões das Primeiras Igrejas',
        contentSummary: 'Página visual organizando as ligações terrestres e marítimas entre as comunidades cristãs do primeiro século.',
        biblicalContext: 'Ajuda a acompanhar como as cartas circulavam e como os caminhos romanos facilitaram o avanço do Evangelho.',
        howToUse: 'Apoio prático para aulas sobre Atos, missões e introdução às cartas do Novo Testamento.'
      }
    ]
  }
];

export const COMPLEMENTARY_GUIDES: ComplementaryGuideItem[] = [
  {
    id: 'guide-1',
    title: 'Guia Visual dos Personagens da Bíblia',
    description: 'Consulte personagens, relações e acontecimentos principais.',
    imageSrc: 'https://i.imgur.com/7N1c0Yc.png',
    fallbackSrc: '/images/bonus-1.webp',
    originalPrice: '$4'
  },
  {
    id: 'guide-2',
    title: 'Linha do Tempo Bíblica Visual',
    description: 'Veja a sequência dos acontecimentos e períodos históricos.',
    imageSrc: 'https://i.imgur.com/lyiBzji.png',
    fallbackSrc: '/images/bonus-2.webp',
    originalPrice: '$6'
  },
  {
    id: 'guide-3',
    title: 'Guia Visual dos Profetas Bíblicos',
    description: 'Descubra quem foram os profetas e o contexto de suas mensagens.',
    imageSrc: 'https://i.imgur.com/bBX4ZGx.png',
    fallbackSrc: '/images/bonus-3.webp',
    originalPrice: '$4'
  },
  {
    id: 'guide-4',
    title: 'Reinos, Reis e Conflitos da Bíblia',
    description: 'Entenda a relação entre governantes, reinos e disputas.',
    imageSrc: 'https://i.imgur.com/u7vVWiQ.png',
    fallbackSrc: '/images/bonus-4.webp',
    originalPrice: '$6'
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'O Atlas é físico ou digital? O que está incluído?',
    answer: 'O Atlas é 100% digital (nenhum material físico é enviado). Você recebe acesso aos 4 volumes do Atlas Bíblico Visual, com mais de 300 páginas visuais, além dos 4 guias visuais complementares e do Quiz Bíblico Visual.'
  },
  {
    id: 'faq-2',
    question: 'Como acesso pelo celular, tablet ou computador? Preciso instalar algum aplicativo?',
    answer: 'Não precisa instalar nada. Você acessa diretamente pelo navegador do celular, tablet ou computador e, se preferir, pode adicionar um atalho à tela inicial do celular para abrir como um aplicativo.'
  },
  {
    id: 'faq-3',
    question: 'Posso baixar para consultar offline e imprimir em A4?',
    answer: 'Sim. Todos os arquivos ficam disponíveis em PDF para baixar, consultar mesmo sem internet e imprimir em formato A4 para uso pessoal.'
  },
  {
    id: 'faq-4',
    question: 'Como recebo o acesso após a compra? E se o e-mail não chegar?',
    answer: 'Assim que o pagamento for confirmado, você recebe por e-mail as instruções para entrar na área de membros. Caso não encontre, verifique as pastas de spam e promoções ou entre em contato pelo e-mail suporte@projetoreino.com ou pelo WhatsApp de suporte.'
  },
  {
    id: 'faq-5',
    question: 'Os mapas são interativos ou em 3D?',
    answer: 'Os materiais são páginas visuais ilustradas organizadas em PDF, e não mapas 3D navegáveis. Você pode abrir, ampliar os detalhes e consultar com praticidade durante leituras, aulas e pregações.'
  },
  {
    id: 'faq-6',
    question: 'Preciso ter conhecimento avançado da Bíblia ou seguir alguma denominação?',
    answer: 'Não. O conteúdo é visual, simples e não denominacional, feito tanto para quem está começando a ler a Bíblia quanto para quem já estuda, ensina ou prega em qualquer denominação cristã.'
  },
  {
    id: 'faq-7',
    question: 'O pagamento é único e tenho garantia?',
    answer: 'Sim. O pagamento é único, sem mensalidades, com acesso vitalício e garantia incondicional de 7 dias para conhecer o Atlas e solicitar reembolso caso não atenda ao que procura.'
  }
];
