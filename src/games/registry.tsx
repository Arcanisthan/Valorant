import type { ComponentType } from "react";
import { AgentsPage } from "./valorant/AgentsPage";
import { TierListPage } from "./valorant/TierListPage";

// Página própria de cada seção. Seções sem página aqui mostram
// "Em construção".
export const sectionPages: Record<string, Record<string, ComponentType>> = {
  valorant: {
    "tier-list": TierListPage,
    agentes: AgentsPage,
  },
};
