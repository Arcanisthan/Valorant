// Registro dos jogos do site. Para adicionar um jogo novo, basta
// incluir um item nesta lista: a aba de jogos, a página inicial e
// as rotas /<jogo>/<seção> usam ela.

export type Section = {
  slug: string;
  name: string;
  description: string;
};

export type Game = {
  slug: string;
  name: string;
  tagline: string;
  /** Cor de destaque do jogo (abas, títulos, ícones). */
  accent: string;
  /** false = aparece como "Em breve" e ainda não tem páginas. */
  available: boolean;
  sections: Section[];
};

export const games: Game[] = [
  {
    slug: "valorant",
    name: "Valorant",
    tagline: "Tier list de agentes, dicas por mapa e composições.",
    accent: "#ff4655",
    available: true,
    sections: [
      {
        slug: "tier-list",
        name: "Tier List",
        description: "Os agentes do mais forte ao mais fraco, com o motivo de cada posição.",
      },
      {
        slug: "agentes",
        name: "Agentes",
        description: "Habilidades, função e dicas de cada agente.",
      },
      {
        slug: "mapas",
        name: "Mapas",
        description: "Dicas por mapa: callouts, utilitários e posições.",
      },
      {
        slug: "composicoes",
        name: "Composições",
        description: "Times recomendados para cada mapa.",
      },
    ],
  },
  {
    slug: "league-of-legends",
    name: "League of Legends",
    tagline: "Campeões por rota e builds.",
    accent: "#c8aa6e",
    available: false,
    sections: [],
  },
  {
    slug: "honkai-star-rail",
    name: "Honkai: Star Rail",
    tagline: "Personagens, times e relíquias.",
    accent: "#5b8fb9",
    available: false,
    sections: [],
  },
];

export const availableGames = games.filter((g) => g.available);

export function getGame(slug: string): Game | undefined {
  return availableGames.find((g) => g.slug === slug);
}

export function getSection(game: Game, slug: string): Section | undefined {
  return game.sections.find((s) => s.slug === slug);
}
