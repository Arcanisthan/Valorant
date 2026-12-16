import { AgentAvatar } from "@/components/AgentAvatar";
import { RoleBadge } from "@/components/RoleBadge";
import { agents, roles } from "@/data/valorant/agents";

export function AgentsPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold">Agentes do Valorant</h1>
        <p className="mt-2 text-neutral-400">
          Todos os agentes por função. A página de cada um, com habilidades e dicas, chega no próximo passo.
        </p>
      </header>
      {roles.map((role) => (
        <section key={role.name} className="space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: role.color }} />
            {role.name}
          </h2>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {agents
              .filter((a) => a.role === role.name)
              .map((a) => (
                <div key={a.slug} className="flex items-center gap-3 rounded-lg border border-neutral-800 bg-[#171717] p-2.5">
                  <AgentAvatar agent={a} size={40} />
                  <div>
                    <div className="text-sm font-semibold">{a.name}</div>
                    <RoleBadge role={a.role} />
                  </div>
                </div>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
