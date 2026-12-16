import type { Role } from "@/data/valorant/agents";
import { roleColor } from "@/data/valorant/agents";

export function RoleBadge({ role }: { role: Role }) {
  const color = roleColor(role);
  return (
    <span
      className="rounded px-1.5 py-0.5 text-[10px] font-medium"
      style={{ color, backgroundColor: `${color}22` }}
    >
      {role}
    </span>
  );
}
