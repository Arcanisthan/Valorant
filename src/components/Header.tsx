import Link from "next/link";
import { GameTabs } from "./GameTabs";

export function Header() {
  return (
    <header className="border-b border-neutral-800 bg-neutral-950/90 backdrop-blur sticky top-0 z-10">
      <div className="mx-auto max-w-6xl px-4 flex items-center gap-6 h-14">
        <Link href="/" className="font-bold text-lg tracking-tight whitespace-nowrap">
          Tier<span className="text-[#ff4655]">Hub</span>
        </Link>
        <GameTabs />
      </div>
    </header>
  );
}
