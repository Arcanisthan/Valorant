"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Game } from "@/lib/games";

// Sub-menu com as seções do jogo atual (Visão geral, Tier List...).
export function SectionNav({ game }: { game: Pick<Game, "slug" | "accent" | "sections"> }) {
  const pathname = usePathname();
  const items = [{ href: `/${game.slug}`, name: "Visão geral" }].concat(
    game.sections.map((s) => ({ href: `/${game.slug}/${s.slug}`, name: s.name })),
  );

  return (
    <div className="border-b border-neutral-800 bg-[#0f1115]">
      <nav aria-label="Seções" className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4">
        {items.map((item) => {
          const active =
            item.href === `/${game.slug}` ? pathname === item.href : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`whitespace-nowrap border-b-2 px-3 py-3 text-sm transition-colors ${
                active ? "font-semibold text-white" : "border-transparent text-neutral-400 hover:text-neutral-200"
              }`}
              style={active ? { borderColor: game.accent } : undefined}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
