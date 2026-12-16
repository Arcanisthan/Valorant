"use client";

import { useState } from "react";
import { AgentAvatar } from "@/components/AgentAvatar";
import { RoleBadge } from "@/components/RoleBadge";
import { getAgent, roles, type Role } from "@/data/valorant/agents";
import { tiers } from "@/data/valorant/tierlist";

// Tabela de tiers com filtro por função.
export function TierListBoard() {
  const [filter, setFilter] = useState<Role | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-neutral-400">Função:</span>
        {[null, ...roles.map((r) => r.name)].map((name) => {
          const active = filter === name;
          return (
            <button
              key={name ?? "todas"}
              type="button"
              onClick={() => setFilter(name)}
              aria-pressed={active}
              className={`rounded-full border px-3 py-1 transition-colors ${
                active
                  ? "border-[#ff4655] bg-[#ff4655]/15 text-[#ff4655]"
                  : "border-neutral-700 text-neutral-300 hover:border-neutral-500"
              }`}
            >
              {name ?? "Todas"}
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-xl border border-neutral-800">
        {tiers.map((tier) => {
          const entries = tier.entries
            .map((e) => ({ ...e, info: getAgent(e.agent) }))
            .filter((e) => e.info && (!filter || e.info.role === filter));
          return (
            <div key={tier.label} className="flex border-b border-neutral-800 last:border-b-0">
              <div
                className="flex w-24 shrink-0 flex-col items-center justify-center gap-1 border-l-4 p-2 text-center sm:w-32"
                style={{ borderColor: tier.color, backgroundColor: `${tier.color}1a` }}
              >
                <span className="text-2xl font-extrabold" style={{ color: tier.color }}>
                  {tier.label}
                </span>
                <span className="text-[11px] leading-tight text-neutral-400">{tier.description}</span>
              </div>
              <div className="grid flex-1 gap-2 bg-[#0f1115] p-3 sm:grid-cols-2 lg:grid-cols-4">
                {entries.length === 0 && (
                  <p className="p-2 text-sm text-neutral-600">Nenhum agente desta função.</p>
                )}
                {entries.map(({ agent, reason, info }) => (
                  <div
                    key={agent}
                    className="flex gap-3 rounded-lg border border-neutral-800 bg-[#171717] p-2.5"
                  >
                    <AgentAvatar agent={info!} />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-sm font-semibold">{info!.name}</span>
                        <RoleBadge role={info!.role} />
                      </div>
                      <p className="mt-1 text-xs leading-snug text-neutral-400">{reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
