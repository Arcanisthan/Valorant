import { DiscordButton } from "@/components/DiscordButton";
import { roles } from "@/data/valorant/agents";
import { criteria, highlights, scope, updatedAt } from "@/data/valorant/tierlist";
import { formatDate } from "@/lib/format";
import { TierListBoard } from "./TierListBoard";

const highlightStyle = {
  subiu: { label: "SUBIU", color: "#34d399" },
  caiu: { label: "CAIU", color: "#ff4655" },
  novidade: { label: "NOVIDADE", color: "#facc15" },
};

export function TierListPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold sm:text-4xl">Tier List de Agentes do Valorant</h1>
        <p className="text-neutral-400">
          Os agentes do mais forte ao mais fraco no ranqueado, com o motivo de cada posição.
        </p>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded bg-[#ff4655]/15 px-2 py-1 font-medium text-[#ff4655]">
            Atualizada em {formatDate(updatedAt)}
          </span>
          <span className="rounded bg-neutral-800 px-2 py-1 text-neutral-300">{scope}</span>
        </div>
      </header>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Destaques da atualização</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {highlights.map((h) => {
            const st = highlightStyle[h.kind];
            return (
              <div key={h.title} className="rounded-xl border border-neutral-800 bg-[#171717] p-4">
                <span
                  className="rounded px-1.5 py-0.5 text-[10px] font-bold"
                  style={{ color: st.color, backgroundColor: `${st.color}22` }}
                >
                  {st.label}
                </span>
                <h3 className="mt-2 font-semibold">{h.title}</h3>
                <p className="mt-1 text-sm text-neutral-400">{h.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <TierListBoard />

      <section className="grid gap-4 md:grid-cols-[2fr_1fr]">
        <div className="rounded-xl border border-neutral-800 bg-[#171717] p-5">
          <h2 className="text-lg font-semibold">Como avaliamos</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-neutral-300">
            {criteria.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-neutral-800 bg-[#171717] p-5">
          <h2 className="text-lg font-semibold">Funções</h2>
          <ul className="mt-3 space-y-1.5 text-sm">
            {roles.map((r) => (
              <li key={r.name} className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: r.color }} />
                {r.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="flex flex-col items-start justify-between gap-4 rounded-xl border border-[#5865f2]/40 bg-[#5865f2]/10 p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-semibold">Discorda da lista?</h2>
          <p className="text-sm text-neutral-400">Vote, comente e discuta com a comunidade no Discord.</p>
        </div>
        <DiscordButton />
      </section>
    </div>
  );
}
