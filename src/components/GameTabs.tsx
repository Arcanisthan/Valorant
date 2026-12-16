"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { games } from "@/lib/games";

// Aba para trocar de jogo, fixa no topo de todas as páginas.
export function GameTabs() {
  const pathname = usePathname();
  const current = pathname.split("/")[1];

  return (
    <nav aria-label="Jogos" className="flex gap-1 overflow-x-auto">
      {games.map((game) => {
        const active = game.slug === current;
        if (!game.available) {
          return (
            <span
              key={game.slug}
              className="px-4 py-2 text-sm text-neutral-500 cursor-not-allowed"
              title="Em breve"
            >
              {game.name} <small>(em breve)</small>
            </span>
          );
        }
        return (
          <Link
            key={game.slug}
            href={`/${game.slug}`}
            aria-current={active ? "page" : undefined}
            className="px-4 py-2 text-sm font-semibold border-b-2 transition-colors"
            style={{
              borderColor: active ? game.accent : "transparent",
              color: active ? game.accent : undefined,
            }}
          >
            {game.name}
          </Link>
        );
      })}
    </nav>
  );
}
