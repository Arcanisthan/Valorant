// Lista local dos agentes. Será trocada por dados da valorant-api.com
// (com imagens oficiais) no passo 2 do plano.

export type Role = "Duelista" | "Iniciador" | "Controlador" | "Sentinela";

export const roles: { name: Role; color: string }[] = [
  { name: "Duelista", color: "#ff4655" },
  { name: "Iniciador", color: "#34d399" },
  { name: "Controlador", color: "#a78bfa" },
  { name: "Sentinela", color: "#facc15" },
];

export function roleColor(role: Role): string {
  return roles.find((r) => r.name === role)?.color ?? "#a3a3a3";
}

export type Agent = { slug: string; name: string; role: Role };

const list: [string, Role][] = [
  ["Astra", "Controlador"],
  ["Breach", "Iniciador"],
  ["Brimstone", "Controlador"],
  ["Chamber", "Sentinela"],
  ["Clove", "Controlador"],
  ["Cypher", "Sentinela"],
  ["Deadlock", "Sentinela"],
  ["Fade", "Iniciador"],
  ["Gekko", "Iniciador"],
  ["Harbor", "Controlador"],
  ["Iso", "Duelista"],
  ["Jett", "Duelista"],
  ["KAY/O", "Iniciador"],
  ["Killjoy", "Sentinela"],
  ["Neon", "Duelista"],
  ["Omen", "Controlador"],
  ["Phoenix", "Duelista"],
  ["Raze", "Duelista"],
  ["Reyna", "Duelista"],
  ["Sage", "Sentinela"],
  ["Skye", "Iniciador"],
  ["Sova", "Iniciador"],
  ["Tejo", "Iniciador"],
  ["Viper", "Controlador"],
  ["Vyse", "Sentinela"],
  ["Waylay", "Duelista"],
  ["Yoru", "Duelista"],
];

export function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export const agents: Agent[] = list.map(([name, role]) => ({
  slug: slugify(name),
  name,
  role,
}));

export function getAgent(slug: string): Agent | undefined {
  return agents.find((a) => a.slug === slug);
}
