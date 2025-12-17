export type RoteiroDia = {
  titulo: string;
  atividades: string[];
};

export type Destino = {
  id: string;
  nome: string;
  imagem: string;

  resumo: string;
  descricao: string;

  preco: number;
  duracaoDias: number;

  nivel: "Leve" | "Moderado" | "Intenso";
  melhorEpoca: string;

  inclusos: string[];
  naoInclusos: string[];

  destaques: string[];
  roteiro: RoteiroDia[];
};

export const destinos: Destino[] = [
  {
    id: "kyoto",
    nome: "Kyoto, Japão",
    imagem: "/assets/kyoto.jpg",
    resumo: "Tradição, templos e bairros históricos com ritmo calmo e sofisticado.",
    descricao:
      "Um roteiro focado em Kyoto clássica, com templos, jardins e ruas tradicionais. A proposta é equilibrar pontos icônicos com períodos de respiro, priorizando deslocamentos eficientes e experiências autênticas.",
    preco: 7890,
    duracaoDias: 6,
    nivel: "Moderado",
    melhorEpoca: "Março a Maio e Outubro a Novembro",
    inclusos: [
      "Roteiro otimizado por dias",
      "Sugestão de hospedagem por região",
      "Mapa de deslocamentos (metrô/ônibus) por dia",
      "Lista de cafés e restaurantes por bairro",
    ],
    naoInclusos: ["Passagens aéreas", "Hospedagem", "Ingressos", "Alimentação"],
    destaques: [
      "Fushimi Inari ao amanhecer",
      "Templos e jardins com trilhas leves",
      "Bairro de Gion no fim da tarde",
      "Arashiyama com bambuzal e mirantes",
    ],
    roteiro: [
      {
        titulo: "Dia 1: Chegada e ambientação",
        atividades: [
          "Check-in e caminhada leve na região do hotel",
          "Ponto panorâmico ou mirante próximo",
          "Jantar em izakaya local",
        ],
      },
      {
        titulo: "Dia 2: Higashiyama e templos clássicos",
        atividades: [
          "Kiyomizu-dera e ruas históricas ao redor",
          "Parada em café tradicional",
          "Passeio por lojas artesanais e feiras locais",
        ],
      },
      {
        titulo: "Dia 3: Fushimi Inari e sul de Kyoto",
        atividades: [
          "Fushimi Inari cedo para evitar lotação",
          "Almoço em área local",
          "Templo secundário e retorno com tempo livre",
        ],
      },
      {
        titulo: "Dia 4: Arashiyama e natureza",
        atividades: [
          "Bambuzal e trilhas leves",
          "Templo e jardim na região",
          "Fim de tarde com café e compras pontuais",
        ],
      },
      {
        titulo: "Dia 5: Gion e experiência cultural",
        atividades: [
          "Bairros tradicionais e fotografias no horário ideal",
          "Sugestão de cerimônia do chá (opcional)",
          "Jantar em região histórica",
        ],
      },
      {
        titulo: "Dia 6: Encerramento",
        atividades: [
          "Manhã livre para revisitar um ponto favorito",
          "Compras finais",
          "Check-out e deslocamento",
        ],
      },
    ],
  },

  {
    id: "lencois",
    nome: "Lençóis Maranhenses",
    imagem: "/assets/lencois.jpg",
    resumo: "Dunas e lagoas com paisagens surreais, pôr do sol e banhos em águas claras.",
    descricao:
      "Roteiro com foco nas lagoas mais bonitas, horários ideais para luz e calor, e deslocamentos realistas. Prioriza experiências de paisagem, banho e contemplação, com ritmo leve e dias bem distribuídos.",
    preco: 3290,
    duracaoDias: 5,
    nivel: "Leve",
    melhorEpoca: "Junho a Setembro (lagoas cheias)",
    inclusos: [
      "Roteiro por horários (manhã/tarde) com sugestões de pontos",
      "Sugestão de base (cidade) e deslocamentos",
      "Checklist de mala por estação",
      "Sugestões de fotos e horários de luz",
    ],
    naoInclusos: ["Passagens aéreas", "Hospedagem", "Passeios/4x4", "Alimentação"],
    destaques: [
      "Lagoa Azul e Lagoa Bonita em horários ideais",
      "Atins com vibe mais tranquila",
      "Pôr do sol nas dunas",
      "Dia flexível para ajustar clima/condições",
    ],
    roteiro: [
      {
        titulo: "Dia 1: Chegada e preparação",
        atividades: [
          "Check-in e compra de itens essenciais",
          "Caminhada leve no centro",
          "Noite cedo para aproveitar manhãs",
        ],
      },
      {
        titulo: "Dia 2: Lagoas clássicas",
        atividades: [
          "Passeio para Lagoa Azul",
          "Paradas para banho e fotos",
          "Fim de tarde com pôr do sol nas dunas",
        ],
      },
      {
        titulo: "Dia 3: Lagoa Bonita e variações",
        atividades: [
          "Lagoa Bonita e lagoas vizinhas",
          "Almoço simples e retorno",
          "Noite livre e descanso",
        ],
      },
      {
        titulo: "Dia 4: Atins e ritmo tranquilo",
        atividades: [
          "Deslocamento para Atins (se escolher essa base)",
          "Lagoas e caminhada leve",
          "Fim de tarde com cenário mais calmo",
        ],
      },
      {
        titulo: "Dia 5: Encerramento",
        atividades: ["Manhã livre para repetir o passeio favorito", "Check-out", "Retorno"],
      },
    ],
  },

  {
    id: "paris",
    nome: "Paris, França",
    imagem: "/assets/paris.jpg",
    resumo: "Museus, bairros charmosos e vistas icônicas com roteiro eficiente e elegante.",
    descricao:
      "Roteiro urbano que combina clássicos (Eiffel, Louvre) com bairros que fazem Paris ser Paris. Pensado para reduzir deslocamentos desnecessários e encaixar pausas gastronômicas com tempo real de visita.",
    preco: 6990,
    duracaoDias: 6,
    nivel: "Leve",
    melhorEpoca: "Abril a Junho e Setembro a Outubro",
    inclusos: [
      "Roteiro por regiões (bairros) para otimizar deslocamento",
      "Sugestões de horários e reservas recomendadas",
      "Seleção de cafés e boulangeries por área",
      "Lista de mirantes e passeios ao entardecer",
    ],
    naoInclusos: ["Passagens aéreas", "Hospedagem", "Ingressos", "Transporte local"],
    destaques: [
      "Entardecer com vista da Eiffel",
      "Louvre com rota simplificada",
      "Montmartre no horário certo",
      "Passeio à beira do Sena com paradas",
    ],
    roteiro: [
      {
        titulo: "Dia 1: Chegada e primeira caminhada",
        atividades: ["Check-in", "Passeio leve no entorno", "Jantar em brasserie"],
      },
      {
        titulo: "Dia 2: Louvre e margens do Sena",
        atividades: ["Louvre com foco em alas essenciais", "Jardins próximos", "Fim de tarde às margens do Sena"],
      },
      {
        titulo: "Dia 3: Torre Eiffel e áreas próximas",
        atividades: ["Eiffel (subida opcional)", "Caminhada por jardins e pontes", "Noite em região com boa gastronomia"],
      },
      {
        titulo: "Dia 4: Montmartre e atmosfera parisiense",
        atividades: ["Basílica e ruas de Montmartre", "Cafés e lojas locais", "Fotos no fim da tarde"],
      },
      {
        titulo: "Dia 5: Museus e bairros",
        atividades: ["Museu alternativo (à escolha)", "Bairro para compras pontuais", "Jantar com reserva recomendada"],
      },
      {
        titulo: "Dia 6: Encerramento",
        atividades: ["Manhã livre", "Compras finais", "Check-out"],
      },
    ],
  },

  {
    id: "patagonia",
    nome: "Patagônia",
    imagem: "/assets/patagonia.jpg",
    resumo: "Trilhas, mirantes e natureza intensa com planejamento realista de esforço e clima.",
    descricao:
      "Roteiro focado em paisagens e trilhas com boa logística. Inclui dias de adaptação e margem para clima. A proposta é manter segurança e energia para as caminhadas mais marcantes.",
    preco: 8590,
    duracaoDias: 7,
    nivel: "Intenso",
    melhorEpoca: "Novembro a Março",
    inclusos: [
      "Roteiro com grau de esforço por dia",
      "Sugestão de camadas de roupas e equipamentos",
      "Plano B para dias de vento/chuva",
      "Lista de trilhas por duração",
    ],
    naoInclusos: ["Passagens aéreas", "Hospedagem", "Transfers", "Ingressos/parques"],
    destaques: ["Mirantes com paisagens amplas", "Trilhas com paradas estratégicas", "Dias flexíveis para clima", "Ritmo pensado para recuperação"],
    roteiro: [
      {
        titulo: "Dia 1: Chegada e organização",
        atividades: ["Check-in", "Compra/locação de itens se necessário", "Caminhada leve para ambientação"],
      },
      {
        titulo: "Dia 2: Trilha moderada e mirantes",
        atividades: ["Trilha moderada com vistas", "Paradas para fotos e descanso", "Noite de recuperação"],
      },
      {
        titulo: "Dia 3: Dia de esforço maior",
        atividades: ["Trilha principal do roteiro (mais longa)", "Alimentação e hidratação planejadas", "Retorno e descanso"],
      },
      {
        titulo: "Dia 4: Flexível para clima",
        atividades: ["Rota curta se houver vento/chuva", "Opção de passeio panorâmico", "Ajuste de planos"],
      },
      {
        titulo: "Dia 5: Segunda trilha marcante",
        atividades: ["Trilha com diferentes paisagens", "Mirantes", "Tempo livre no fim do dia"],
      },
      {
        titulo: "Dia 6: Lago/geleiras ou passeio alternativo",
        atividades: ["Passeio alternativo de paisagem", "Paradas em pontos estratégicos", "Jantar de encerramento"],
      },
      {
        titulo: "Dia 7: Encerramento",
        atividades: ["Manhã livre", "Check-out", "Retorno"],
      },
    ],
  },

  {
    id: "santorini",
    nome: "Santorini, Grécia",
    imagem: "/assets/santorini.jpg",
    resumo: "Vilas brancas, mar azul profundo e pôr do sol icônico no Egeu.",
    descricao:
      "Roteiro focado em vilas históricas, mirantes naturais e experiências gastronômicas, com ritmo leve e tempo para contemplação.",
    preco: 7490,
    duracaoDias: 5,
    nivel: "Leve",
    melhorEpoca: "Maio a Junho e Setembro",
    inclusos: ["Roteiro por vilas", "Sugestões de restaurantes com vista", "Melhores horários para fotos"],
    naoInclusos: ["Passagens aéreas", "Hospedagem", "Transfers"],
    destaques: ["Pôr do sol em Oia", "Vilas de Fira e Imerovigli", "Passeio de barco no entorno da caldeira"],
    roteiro: [
      { titulo: "Dia 1: Chegada e ambientação", atividades: ["Check-in", "Caminhada leve pela vila", "Jantar com vista para o mar"] },
      { titulo: "Dia 2: Oia e mirantes", atividades: ["Passeio por Oia", "Mirantes naturais", "Pôr do sol no horário ideal"] },
      { titulo: "Dia 3: Fira e gastronomia", atividades: ["Centro histórico", "Museus ou tempo livre", "Restaurante típico grego"] },
      { titulo: "Dia 4: Passeio marítimo", atividades: ["Barco pela caldeira", "Paradas para banho", "Tarde livre"] },
      { titulo: "Dia 5: Encerramento", atividades: ["Manhã livre", "Check-out"] },
    ],
  },

  {
    id: "reykjavik",
    nome: "Reykjavik, Islândia",
    imagem: "/assets/reykjavik.jpg",
    resumo: "Paisagens geladas, aurora boreal e natureza em estado bruto.",
    descricao:
      "Roteiro focado em fenômenos naturais, com noites dedicadas à observação da aurora e dias equilibrados para descanso.",
    preco: 8990,
    duracaoDias: 6,
    nivel: "Moderado",
    melhorEpoca: "Outubro a Março",
    inclusos: ["Roteiro flexível para clima", "Sugestão de pontos para aurora", "Checklist térmico"],
    naoInclusos: ["Passagens aéreas", "Hospedagem", "Tours pagos"],
    destaques: ["Aurora boreal", "Blue Lagoon", "Paisagens vulcânicas"],
    roteiro: [
      { titulo: "Dia 1: Chegada", atividades: ["Check-in", "Caminhada leve pela cidade"] },
      { titulo: "Dia 2: Golden Circle", atividades: ["Geysers", "Cachoeiras", "Parques naturais"] },
      { titulo: "Dia 3: Blue Lagoon", atividades: ["Banho termal", "Relaxamento", "Noite para aurora"] },
      { titulo: "Dia 4: Costa sul", atividades: ["Praias de areia preta", "Cachoeiras", "Paisagens abertas"] },
      { titulo: "Dia 5: Dia flexível", atividades: ["Ajustes conforme clima", "Cafés locais", "Aurora"] },
      { titulo: "Dia 6: Retorno", atividades: ["Manhã livre", "Check-out"] },
    ],
  },

  {
    id: "phi-phi",
    nome: "Ilhas Phi Phi, Tailândia",
    imagem: "/assets/destination4.jpg",
    resumo: "Águas cristalinas, falésias e praias tropicais.",
    descricao:
      "Roteiro voltado para descanso, mar e passeios de barco, com dias leves e horários estratégicos.",
    preco: 4690,
    duracaoDias: 4,
    nivel: "Leve",
    melhorEpoca: "Novembro a Abril",
    inclusos: ["Roteiro de praias", "Sugestões de passeios de barco"],
    naoInclusos: ["Passagens aéreas", "Hospedagem", "Passeios"],
    destaques: ["Maya Bay", "Snorkeling", "Praias isoladas"],
    roteiro: [
      { titulo: "Dia 1: Chegada", atividades: ["Chegada", "Praia próxima"] },
      { titulo: "Dia 2: Mar e snorkel", atividades: ["Passeio de barco", "Snorkeling"] },
      { titulo: "Dia 3: Descanso", atividades: ["Praia livre", "Pôr do sol"] },
      { titulo: "Dia 4: Retorno", atividades: ["Retorno"] },
    ],
  },

  {
    id: "bali",
    nome: "Bali, Indonésia",
    imagem: "/assets/destination11.jpg",
    resumo: "Templos, arrozais e praias em equilíbrio espiritual e natural.",
    descricao:
      "Roteiro que combina cultura, natureza e relaxamento, com ritmo moderado.",
    preco: 5890,
    duracaoDias: 6,
    nivel: "Leve",
    melhorEpoca: "Abril a Outubro",
    inclusos: ["Roteiro cultural", "Sugestões de templos"],
    naoInclusos: ["Passagens", "Hospedagem"],
    destaques: ["Templos balineses", "Arrozais", "Praias tranquilas"],
    roteiro: [
      { titulo: "Dia 1: Chegada", atividades: ["Chegada", "Descanso"] },
      { titulo: "Dia 2: Cultura", atividades: ["Templos", "Vilarejos"] },
      { titulo: "Dia 3: Natureza", atividades: ["Natureza", "Cachoeiras"] },
      { titulo: "Dia 4: Praia", atividades: ["Praia"] },
      { titulo: "Dia 5: Livre", atividades: ["Livre"] },
      { titulo: "Dia 6: Retorno", atividades: ["Retorno"] },
    ],
  },

  {
    id: "hallstatt",
    nome: "Hallstatt, Áustria",
    imagem: "/assets/destination19.jpg",
    resumo: "Vilarejo alpino com lago, montanhas e arquitetura clássica.",
    descricao:
      "Roteiro curto, focado em paisagem, fotografia e caminhadas leves.",
    preco: 4290,
    duracaoDias: 3,
    nivel: "Leve",
    melhorEpoca: "Maio a Setembro",
    inclusos: ["Roteiro fotográfico"],
    naoInclusos: ["Passagens", "Hospedagem"],
    destaques: ["Lago", "Centro histórico"],
    roteiro: [
      { titulo: "Dia 1: Chegada", atividades: ["Chegada", "Centro histórico"] },
      { titulo: "Dia 2: Mirantes", atividades: ["Mirantes", "Passeios leves"] },
      { titulo: "Dia 3: Retorno", atividades: ["Retorno"] },
    ],
  },

  {
    id: "amalfi",
    nome: "Costa Amalfitana, Itália",
    imagem: "/assets/destination20.jpg",
    resumo: "Cidades costeiras, gastronomia e paisagens mediterrâneas.",
    descricao:
      "Roteiro focado em vilas costeiras, passeios de barco e experiências gastronômicas.",
    preco: 6990,
    duracaoDias: 5,
    nivel: "Leve",
    melhorEpoca: "Maio a Junho e Setembro",
    inclusos: ["Roteiro por vilas"],
    naoInclusos: ["Passagens", "Hospedagem"],
    destaques: ["Positano", "Amalfi", "Passeio de barco"],
    roteiro: [
      { titulo: "Dia 1: Chegada", atividades: ["Chegada", "Positano"] },
      { titulo: "Dia 2: Amalfi", atividades: ["Amalfi"] },
      { titulo: "Dia 3: Mar", atividades: ["Passeio marítimo"] },
      { titulo: "Dia 4: Livre", atividades: ["Livre"] },
      { titulo: "Dia 5: Retorno", atividades: ["Retorno"] },
    ],
  },
];
