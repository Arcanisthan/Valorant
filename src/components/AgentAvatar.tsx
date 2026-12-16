import type { Agent } from "@/data/valorant/agents";
import { roleColor } from "@/data/valorant/agents";

// Avatar provisório com as iniciais e a cor da função. No passo 2 ele
// passa a mostrar o retrato oficial do agente.
export function AgentAvatar({ agent, size = 44 }: { agent: Agent; size?: number }) {
  const color = roleColor(agent.role);
  const initials = agent.name.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase();
  return (
    <div
      aria-hidden
      className="flex shrink-0 items-center justify-center rounded-md font-bold text-white"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.32,
        background: `linear-gradient(135deg, ${color}, ${color}88)`,
      }}
    >
      {initials}
    </div>
  );
}
