import { CalendarDays, ChevronLeft, ChevronRight, Share, Settings, SlidersHorizontal, Search } from "lucide-react";

import { Ball } from "@/components/site/Ball";
import { Phone, ScreenHeader, TabBar } from "@/components/site/Phone";

// Blurred tournament-hall suggestion behind the scan viewfinder.
function CameraBackdrop() {
  return (
    <div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(120% 80% at 20% 15%, #8a6a52 0%, transparent 55%)," +
          "radial-gradient(100% 70% at 85% 30%, #4a4f63 0%, transparent 60%)," +
          "radial-gradient(120% 90% at 60% 100%, #2e3140 0%, transparent 70%)," +
          "linear-gradient(160deg, #6d5a4d 0%, #3a3f52 55%, #23262f 100%)",
      }}
    />
  );
}

// Scan tab: red header, camera viewfinder with corner brackets, gold card, red scan line.
export function ScanMock() {
  return (
    <Phone>
      <div className="flex h-full flex-col">
        <ScreenHeader title="Scan" right={<Settings className="h-5 w-5" />} />
        <div className="relative flex-1 overflow-hidden">
          <CameraBackdrop />
          {/* gold card + brackets + scan line */}
          <div className="absolute left-1/2 top-1/2 h-[46%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-lg border-[5px] border-[#d9a92c] bg-white/25" />
          <div className="absolute left-[10%] top-[16%] h-8 w-8 border-l-4 border-t-4 border-white/90" />
          <div className="absolute right-[10%] top-[16%] h-8 w-8 border-r-4 border-t-4 border-white/90" />
          <div className="absolute bottom-[38%] left-[10%] h-8 w-8 border-b-4 border-l-4 border-white/90" />
          <div className="absolute bottom-[38%] right-[10%] h-8 w-8 border-b-4 border-r-4 border-white/90" />
          <div className="absolute left-[6%] right-[6%] top-[38%] h-[3px] rounded-full bg-flame shadow-[0_0_12px_#f03a1e]" />
        </div>
        <TabBar active="Scan" />
      </div>
    </Phone>
  );
}

// Results tab: an event and the top decks that played the card, with usage rates.
const RESULT_ROWS = [
  { deck: "Gardevoir ex", usage: "18.6%" },
  { deck: "Charizard ex", usage: "12.1%" },
  { deck: "Dragapult ex", usage: "7.8%" },
];

export function ResultsMock() {
  return (
    <Phone>
      <div className="flex h-full flex-col bg-cream">
        <ScreenHeader title="Results" left={<ChevronLeft className="h-5 w-5" />} right={<Share className="h-5 w-5" />} />
        <div className="flex-1 px-4 pt-4">
          <p className="text-[15px] font-extrabold text-ink">Regional Championship – Lille</p>
          <p className="mt-0.5 text-xs text-bodymuted">Feb 17, 2025 · 512 players</p>
          <div className="mt-3 space-y-2.5">
            {RESULT_ROWS.map((r) => (
              <div key={r.deck} className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 shadow-sm">
                <Ball className="h-6 w-6 shrink-0" />
                <span className="min-w-0 flex-1 truncate text-[13px] font-bold text-ink">{r.deck}</span>
                <span className="text-[13px] font-extrabold text-ink">{r.usage}</span>
                <ChevronRight className="h-4 w-4 text-bodymuted" />
              </div>
            ))}
          </div>
        </div>
        <div className="pb-3" />
      </div>
    </Phone>
  );
}

// Events tab: search, type filter pills, one upcoming event row.
export function EventsMock() {
  const pills = ["All", "Regionals", "Internationals", "Special"];
  return (
    <Phone>
      <div className="flex h-full flex-col bg-cream">
        <ScreenHeader title="Events" right={<SlidersHorizontal className="h-5 w-5" />} />
        <div className="flex-1 px-4 pt-3">
          <div className="flex items-center gap-2 rounded-full bg-white px-3.5 py-2 shadow-sm">
            <Search className="h-4 w-4 text-bodymuted" />
            <span className="text-[13px] text-bodymuted">Search events</span>
          </div>
          <div className="mt-3 flex gap-1.5">
            {pills.map((p, i) => (
              <span
                key={p}
                className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold ${
                  i === 0 ? "bg-flame text-white" : "bg-white text-ink shadow-sm"
                }`}
              >
                {p}
              </span>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2.5 rounded-xl bg-white px-3 py-3 shadow-sm">
            <CalendarDays className="h-5 w-5 shrink-0 text-flame" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-bold text-ink">Regional Championship – Orlando</p>
              <p className="text-[11px] text-bodymuted">Mar 22–23, 2025 · 897 players</p>
            </div>
            <ChevronRight className="h-4 w-4 text-bodymuted" />
          </div>
        </div>
      </div>
    </Phone>
  );
}

// Players tab: leaderboard with division picker, region pills and ranked rows.
const LEADERBOARD = [
  { rank: "1", name: "kaiyotcg", cp: "1,250", badge: "bg-[#e8b84a] text-ink" },
  { rank: "2", name: "PokeNate", cp: "1,180", badge: "bg-[#d7dbe0] text-ink" },
  { rank: "3", name: "LumiTCG", cp: "1,070", badge: "bg-[#c27c4a] text-white" },
  { rank: "4", name: "Ritsu", cp: "1,030", badge: "bg-cream text-ink" },
];

export function PlayersMock() {
  return (
    <Phone>
      <div className="flex h-full flex-col bg-cream">
        <ScreenHeader title="Players" right={<Settings className="h-5 w-5" />} />
        <div className="flex-1 overflow-hidden px-4 pt-3">
          <div className="flex items-center gap-2 rounded-full bg-white px-3.5 py-2 shadow-sm">
            <Search className="h-4 w-4 text-bodymuted" />
            <span className="text-[13px] text-bodymuted">Search players</span>
          </div>
          <div className="mt-3 flex gap-1 rounded-full bg-white p-1 shadow-sm">
            {["Masters", "Seniors", "Juniors"].map((d, i) => (
              <span
                key={d}
                className={`flex-1 rounded-full py-1.5 text-center text-[12px] font-bold ${
                  i === 0 ? "bg-flame text-white" : "text-ink"
                }`}
              >
                {d}
              </span>
            ))}
          </div>
          <div className="mt-2.5 flex gap-1.5">
            {["Global", "US & Canada", "Europe", "Latin America"].map((r, i) => (
              <span
                key={r}
                className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                  i === 0 ? "bg-[#fde3dd] text-flame" : "bg-white text-ink shadow-sm"
                }`}
              >
                {r}
              </span>
            ))}
          </div>
          <div className="mt-3 flex items-center px-1 text-[11px] font-semibold text-bodymuted">
            <span className="w-8">#</span>
            <span className="flex-1">Player</span>
            <span>CP</span>
            <span className="w-4" />
          </div>
          <div className="mt-1.5 space-y-1.5">
            {LEADERBOARD.map((p) => (
              <div key={p.name} className="flex items-center gap-2 rounded-xl bg-white px-2.5 py-2 shadow-sm">
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-extrabold ${p.badge}`}>
                  {p.rank}
                </span>
                <Ball className="h-6 w-6 shrink-0" />
                <span className="min-w-0 flex-1 truncate text-[13px] font-bold text-ink">{p.name}</span>
                <span className="text-[13px] font-extrabold text-ink">{p.cp}</span>
                <ChevronRight className="h-4 w-4 text-bodymuted" />
              </div>
            ))}
          </div>
        </div>
        <TabBar active="Players" />
      </div>
    </Phone>
  );
}
