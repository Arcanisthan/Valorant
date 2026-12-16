import { notFound } from "next/navigation";
import { SectionNav } from "@/components/SectionNav";
import { availableGames, getGame } from "@/lib/games";

export function generateStaticParams() {
  return availableGames.map((g) => ({ game: g.slug }));
}

export default async function GameLayout(props: LayoutProps<"/[game]">) {
  const { game: slug } = await props.params;
  const game = getGame(slug);
  if (!game) notFound();
  const { slug: s, accent, sections } = game;

  return (
    <>
      <SectionNav game={{ slug: s, accent, sections }} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{props.children}</main>
    </>
  );
}
