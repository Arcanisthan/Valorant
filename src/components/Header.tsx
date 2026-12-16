import Link from "next/link";
import { DiscordButton } from "./DiscordButton";
import { GameTabs } from "./GameTabs";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-neutral-800 bg-[#0a0a0a]/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-4">
        <Link href="/" className="whitespace-nowrap text-lg font-bold tracking-tight">
          Tier<span className="text-[#ff4655]">Hub</span>
        </Link>
        <GameTabs />
        <div className="ml-auto hidden sm:block">
          <DiscordButton />
        </div>
      </div>
    </header>
  );
}
