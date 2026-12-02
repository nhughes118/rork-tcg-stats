import { useState } from "react";

const GAMES = ["TCG", "VGC", "GO"] as const;

export type Game = (typeof GAMES)[number];

// The TCG / VGC / GO segmented pill from the app's Players screen, shown in the
// site's navigation and on the Features page.
export function GameSwitch({ size = "sm" }: { size?: "sm" | "lg" }) {
  const [game, setGame] = useState<Game>("TCG");
  const btn =
    size === "lg"
      ? "rounded-full px-7 py-3 text-xl font-bold transition-colors"
      : "rounded-full px-3.5 py-1.5 text-sm font-bold transition-colors";
  return (
    <div className={`flex items-center gap-1 rounded-full bg-pillbg ${size === "lg" ? "p-2" : "p-1"}`} role="group" aria-label="Game format">
      {GAMES.map((g) => (
        <button
          key={g}
          type="button"
          aria-pressed={game === g}
          onClick={() => setGame(g)}
          className={`${btn} ${game === g ? "bg-flame text-white shadow-sm" : "text-ink hover:text-flame"}`}
        >
          {g}
        </button>
      ))}
    </div>
  );
}
