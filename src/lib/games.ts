// Registro dos jogos do site. Para adicionar um jogo novo, basta
// incluir um item nesta lista: as abas, rotas e menus usam ela.

export type Section = {
  slug: string;
  name: string;
  description: string;
};

export type Game = {
  slug: string;
  name: string;
  tagline: string;
  /** Cor de destaque do jogo (usada nas abas e títulos). */
  accent: string;
  /** false = aparece como "Em breve" e não tem páginas ainda. */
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
];

export const availableGames = games.filter((g) => g.available);

export function getGame(slug: string): Game | undefined {
  return availableGames.find((g) => g.slug === slug);
}

export function getSection(game: Game, slug: string): Section | undefined {
  return game.sections.find((s) => s.slug === slug);
}
