import Link from "next/link";
import { games } from "@/lib/games";

export default function Home() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold">Escolha um jogo</h1>
        <p className="text-neutral-400 mt-2">
          Tier lists, dicas e composições feitas pela comunidade.
        </p>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {games.map((game) =>
          game.available ? (
            <Link
              key={game.slug}
              href={`/${game.slug}`}
              className="rounded-xl border border-neutral-800 bg-neutral-900 p-5 hover:border-neutral-600 transition-colors"
            >
              <h2 className="text-xl font-semibold" style={{ color: game.accent }}>
                {game.name}
              </h2>
              <p className="text-sm text-neutral-400 mt-1">{game.tagline}</p>
            </Link>
          ) : (
            <div
              key={game.slug}
              className="rounded-xl border border-dashed border-neutral-800 p-5 text-neutral-500"
            >
              <h2 className="text-xl font-semibold">{game.name}</h2>
              <p className="text-sm mt-1">Em breve</p>
            </div>
          ),
        )}
        <div className="rounded-xl border border-dashed border-neutral-800 p-5 text-neutral-500">
          <h2 className="text-xl font-semibold">Mais jogos</h2>
          <p className="text-sm mt-1">Em breve</p>
        </div>
      </section>
    </div>
  );
}
