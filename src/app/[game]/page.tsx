import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { availableGames, getGame } from "@/lib/games";

export function generateStaticParams() {
  return availableGames.map((g) => ({ game: g.slug }));
}

export async function generateMetadata(props: PageProps<"/[game]">): Promise<Metadata> {
  const { game: slug } = await props.params;
  return { title: getGame(slug)?.name };
}

export default async function GamePage(props: PageProps<"/[game]">) {
  const { game: slug } = await props.params;
  const game = getGame(slug);
  if (!game) notFound();

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold" style={{ color: game.accent }}>
          {game.name}
        </h1>
        <p className="text-neutral-400 mt-2">{game.tagline}</p>
      </section>
      <section className="grid gap-4 sm:grid-cols-2">
        {game.sections.map((section) => (
          <Link
            key={section.slug}
            href={`/${game.slug}/${section.slug}`}
            className="rounded-xl border border-neutral-800 bg-neutral-900 p-5 hover:border-neutral-600 transition-colors"
          >
            <h2 className="text-lg font-semibold">{section.name}</h2>
            <p className="text-sm text-neutral-400 mt-1">{section.description}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
