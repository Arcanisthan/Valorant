import Link from "next/link";
import { AgentAvatar } from "@/components/AgentAvatar";
import { DiscordButton } from "@/components/DiscordButton";
import { getAgent } from "@/data/valorant/agents";
import { tiers, updatedAt } from "@/data/valorant/tierlist";
import { formatDate } from "@/lib/format";
import { games, getGame } from "@/lib/games";

export default function Home() {
  const valorant = getGame("valorant")!;
  const top = tiers
    .flatMap((t) => t.entries.map((e) => ({ tier: t, agent: getAgent(e.agent) })))
    .filter((e) => e.agent)
    .slice(0, 3);

  return (
    <main className="flex-1">
      <section className="border-b border-neutral-800 bg-gradient-to-r from-[#ff4655]/15 via-transparent to-transparent">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[3fr_2fr] md:items-center">
          <div className="space-y-5">
            <span className="rounded bg-[#ff4655]/15 px-2 py-1 text-xs font-medium text-[#ff4655]">
              Feito pela comunidade
            </span>
            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
              Tier lists, dicas e guias dos seus jogos favoritos
            </h1>
            <p className="text-neutral-400">
              Descubra os melhores personagens de cada patch, aprenda os mapas e monte composições com a
              ajuda de outros jogadores.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/valorant/tier-list"
                className="rounded-md bg-[#ff4655] px-4 py-2 text-sm font-semibold text-white hover:bg-[#e63e4c]"
              >
                Ver tier list do Valorant
              </Link>
              <DiscordButton />
            </div>
          </div>
          <div className="rounded-xl border border-neutral-800 bg-[#171717] p-4">
            <div className="mb-3 flex items-center gap-2 text-sm">
              <span className="font-semibold">Top do patch · Valorant</span>
              <span className="text-xs text-neutral-500">{formatDate(updatedAt)}</span>
            </div>
            <ol className="space-y-2">
              {top.map(({ tier, agent }, i) => (
                <li key={agent!.slug} className="flex items-center gap-3 rounded-lg bg-[#1f1f23] p-2.5">
                  <span className="w-6 text-sm text-neutral-500">#{i + 1}</span>
                  <AgentAvatar agent={agent!} size={36} />
                  <div className="flex-1">
                    <div className="text-sm font-semibold">{agent!.name}</div>
                    <div className="text-xs text-neutral-500">{agent!.role}</div>
                  </div>
                  <span
                    className="rounded px-1.5 py-0.5 text-xs font-bold"
                    style={{ color: tier.color, backgroundColor: `${tier.color}22` }}
                  >
                    {tier.label}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-12">
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-bold">Escolha um jogo</h2>
            <p className="text-sm text-neutral-400">Cada jogo tem sua tier list, guias e composições.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {games.map((game) => {
              const body = (
                <>
                  <div className="flex items-center gap-3">
                    <span className="h-9 w-9 rounded-lg" style={{ backgroundColor: game.accent, opacity: game.available ? 1 : 0.35 }} />
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                        game.available ? "bg-emerald-400/15 text-emerald-400" : "bg-neutral-800 text-neutral-400"
                      }`}
                    >
                      {game.available ? "Disponível" : "Em breve"}
                    </span>
                  </div>
                  <h3
                    className="mt-6 text-lg font-semibold"
                    style={game.available ? { color: game.accent } : undefined}
                  >
                    {game.name}
                  </h3>
                  <p className="mt-1 text-sm text-neutral-400">{game.tagline}</p>
                </>
              );
              return game.available ? (
                <Link
                  key={game.slug}
                  href={`/${game.slug}`}
                  className="rounded-xl border p-5 transition-colors hover:brightness-125"
                  style={{ borderColor: `${game.accent}88`, backgroundColor: `${game.accent}14` }}
                >
                  {body}
                </Link>
              ) : (
                <div key={game.slug} className="rounded-xl border border-dashed border-neutral-800 p-5 text-neutral-400">
                  {body}
                </div>
              );
            })}
            <div className="rounded-xl border border-dashed border-neutral-800 p-5 text-neutral-400">
              <span className="block h-9 w-9 rounded-lg bg-neutral-800" />
              <h3 className="mt-6 text-lg font-semibold">Sugerir jogo</h3>
              <p className="mt-1 text-sm">Diga no Discord qual jogo deve vir a seguir.</p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-bold">Valorant</h2>
            <p className="text-sm text-neutral-400">Tudo o que você precisa para subir de elo.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {valorant.sections.map((s) => (
              <Link
                key={s.slug}
                href={`/valorant/${s.slug}`}
                className="flex flex-col rounded-xl border border-neutral-800 bg-[#171717] p-5 transition-colors hover:border-neutral-600"
              >
                <h3 className="font-semibold">{s.name}</h3>
                <p className="mt-1 flex-1 text-sm text-neutral-400">{s.description}</p>
                <span className="mt-4 text-sm font-semibold text-[#ff4655]">Abrir →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-xl bg-gradient-to-br from-[#5865f2]/40 to-[#5865f2]/10 p-6">
          <h2 className="text-xl font-bold">Jogue com a comunidade</h2>
          <p className="mt-2 max-w-xl text-sm text-neutral-300">
            Ache time para ranqueada, vote na próxima tier list e tire dúvidas com outros jogadores.
          </p>
          <DiscordButton className="mt-5" />
        </section>
      </div>
    </main>
  );
}
