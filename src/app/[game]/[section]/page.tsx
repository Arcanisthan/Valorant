import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { availableGames, getGame, getSection } from "@/lib/games";

export function generateStaticParams() {
  return availableGames.flatMap((g) =>
    g.sections.map((s) => ({ game: g.slug, section: s.slug })),
  );
}

export async function generateMetadata(
  props: PageProps<"/[game]/[section]">,
): Promise<Metadata> {
  const { game: gameSlug, section: sectionSlug } = await props.params;
  const game = getGame(gameSlug);
  const section = game && getSection(game, sectionSlug);
  return { title: section && game ? `${section.name} de ${game.name}` : undefined };
}

export default async function SectionPage(props: PageProps<"/[game]/[section]">) {
  const { game: gameSlug, section: sectionSlug } = await props.params;
  const game = getGame(gameSlug);
  if (!game) notFound();
  const section = getSection(game, sectionSlug);
  if (!section) notFound();

  return (
    <div className="space-y-6">
      <nav className="text-sm text-neutral-500">
        <Link href={`/${game.slug}`} className="hover:text-neutral-300">
          {game.name}
        </Link>{" "}
        / {section.name}
      </nav>
      <h1 className="text-3xl font-bold">{section.name}</h1>
      <p className="text-neutral-400">{section.description}</p>
      <div className="rounded-xl border border-dashed border-neutral-800 p-8 text-center text-neutral-500">
        Em construção. Esta página chega nos próximos passos do plano.
      </div>
    </div>
  );
}
