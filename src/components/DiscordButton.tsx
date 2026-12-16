import { DISCORD_URL } from "@/lib/config";

export function DiscordButton({ className = "" }: { className?: string }) {
  const base = `inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-semibold text-white ${className}`;
  if (!DISCORD_URL) {
    return (
      <span className={`${base} cursor-not-allowed bg-[#5865f2]/50`} title="O Discord ainda não foi criado">
        Discord em breve
      </span>
    );
  }
  return (
    <a href={DISCORD_URL} target="_blank" rel="noreferrer" className={`${base} bg-[#5865f2] hover:bg-[#4752c4]`}>
      Entrar no Discord
    </a>
  );
}
