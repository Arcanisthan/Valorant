"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { games } from "@/lib/games";

// Aba para trocar de jogo, fixa no topo de todas as páginas.
export function GameTabs() {
  const current = usePathname().split("/")[1];

  return (
    <nav aria-label="Jogos" className="flex items-center gap-1 overflow-x-auto">
      {games.map((game) => {
        if (!game.available) {
          return (
            <span
              key={game.slug}
              className="flex items-center gap-1.5 whitespace-nowrap px-3 py-2 text-sm text-neutral-500"
            >
              {game.name}
              <span className="rounded bg-neutral-800 px-1.5 py-0.5 text-[10px] text-neutral-400">
                em breve
              </span>
            </span>
          );
        }
        const active = game.slug === current;
        return (
          <Link
            key={game.slug}
            href={`/${game.slug}`}
            aria-current={active ? "page" : undefined}
            className="whitespace-nowrap rounded-md px-3 py-2 text-sm font-semibold transition-colors hover:bg-neutral-800"
            style={
              active
                ? { color: game.accent, backgroundColor: `${game.accent}22` }
                : { color: game.accent }
            }
          >
            {game.name}
          </Link>
        );
      })}
    </nav>
  );
}
