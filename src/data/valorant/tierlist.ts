// Tier list do Valorant. Edite este arquivo para atualizar a lista:
// mude a data, mova agentes entre tiers e escreva o motivo de cada um.
// ATENÇÃO: as posições abaixo são um EXEMPLO do protótipo, ainda não
// revisadas.

export type TierEntry = { agent: string; reason: string };

export type Tier = {
  label: string;
  color: string;
  description: string;
  entries: TierEntry[];
};

export type Highlight = {
  kind: "subiu" | "caiu" | "novidade";
  title: string;
  text: string;
};

export const updatedAt = "2026-12-16";
export const scope = "Ranqueado · todos os elos";

export const highlights: Highlight[] = [
  { kind: "subiu", title: "Sova B → SS", text: "Flecha de reconhecimento voltou a ser a melhor fonte de informação do jogo." },
  { kind: "caiu", title: "Reyna A → C", text: "Sem utilitário para o time, perde espaço nas composições atuais." },
  { kind: "novidade", title: "Waylay entrou na lista", text: "Primeira avaliação após o lançamento: forte para entradas rápidas." },
];

export const tiers: Tier[] = [
  {
    label: "SSS",
    color: "#ff4655",
    description: "O melhor do patch",
    entries: [
      { agent: "omen", reason: "Smokes longas e teleporte abrem jogadas em qualquer mapa." },
      { agent: "jett", reason: "Entrada rápida e Operator forte em qualquer mapa." },
      { agent: "sova", reason: "Drone e flecha dão informação segura para o time." },
    ],
  },
  {
    label: "SS",
    color: "#ff7a45",
    description: "Escolha forte em quase todo mapa",
    entries: [
      { agent: "viper", reason: "Paredes tóxicas controlam bombs grandes sozinha." },
      { agent: "fade", reason: "Revela inimigos e prepara a entrada do time." },
      { agent: "raze", reason: "Dano em área e mobilidade para limpar cantos." },
      { agent: "killjoy", reason: "Torreta e Nanoenxame seguram o bomb sozinha." },
    ],
  },
  {
    label: "S",
    color: "#facc15",
    description: "Ótimo, depende do mapa",
    entries: [
      { agent: "clove", reason: "Pode usar smokes mesmo depois de morrer." },
      { agent: "kay-o", reason: "Supressão desliga habilidades no retake." },
      { agent: "cypher", reason: "Informação constante com câmera e fios." },
      { agent: "neon", reason: "Velocidade para pegar o time de surpresa." },
      { agent: "tejo", reason: "Mísseis guiados limpam posições sem risco." },
    ],
  },
  {
    label: "A",
    color: "#34d399",
    description: "Bom, com time certo",
    entries: [
      { agent: "astra", reason: "Muito controle, mas exige coordenação." },
      { agent: "breach", reason: "Atordoa através das paredes." },
      { agent: "vyse", reason: "Armadilhas fortes contra entradas rápidas." },
      { agent: "yoru", reason: "Engana o inimigo com clones e teleporte." },
      { agent: "gekko", reason: "Planta e desarma a spike com segurança." },
      { agent: "sage", reason: "Cura e ressurreição salvam rounds." },
    ],
  },
  {
    label: "B",
    color: "#60a5fa",
    description: "Situacional",
    entries: [
      { agent: "brimstone", reason: "Smokes simples e fortes para iniciantes." },
      { agent: "skye", reason: "Cura e flash, mas sem destaque." },
      { agent: "chamber", reason: "Bom com Operator, fraco no controle de área." },
      { agent: "iso", reason: "Ganha duelos, mas abre pouco espaço." },
      { agent: "waylay", reason: "Entradas rápidas, ainda sendo testada." },
      { agent: "deadlock", reason: "Barreira útil, pouco impacto no resto." },
    ],
  },
  {
    label: "C",
    color: "#9ca3af",
    description: "Evite no ranqueado",
    entries: [
      { agent: "harbor", reason: "Paredes curtas perdem para outros controladores." },
      { agent: "phoenix", reason: "Flash e cura própria, mas pouco impacto." },
      { agent: "reyna", reason: "Sem utilitário para o time." },
    ],
  },
];

export const criteria = [
  "Impacto no round: quanto o agente muda o resultado sozinho.",
  "Flexibilidade: em quantos mapas e composições ele funciona.",
  "Facilidade: quanto rende para jogadores de elos baixos e médios.",
  "Dados do patch: taxa de escolha e vitória no ranqueado e no competitivo.",
];
