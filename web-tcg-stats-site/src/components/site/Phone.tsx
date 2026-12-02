import type { ReactNode } from "react";
import {
  BarChart3,
  CalendarDays,
  Clock,
  Scan,
  Users,
} from "lucide-react";

// iPhone-style frame used for every app mock on the site.
export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative w-[264px] shrink-0 rounded-[44px] bg-[#17181c] p-[9px] shadow-[0_30px_60px_-20px_rgba(15,28,46,0.45)] sm:w-[300px] ${className}`}
    >
      <div className="relative flex h-[540px] flex-col overflow-hidden rounded-[36px] bg-white sm:h-[620px]">
        <div className="pointer-events-none absolute left-1/2 top-2 z-30 h-[18px] w-[84px] -translate-x-1/2 rounded-full bg-black/90" />
        {children}
      </div>
    </div>
  );
}

export function StatusBar() {
  return (
    <div className="relative z-20 flex items-center justify-between px-6 pt-2.5 text-[11px] font-semibold text-white">
      <span>9:41</span>
      <span className="flex items-center gap-1" aria-hidden="true">
        <svg viewBox="0 0 16 12" className="h-3 w-4 fill-current">
          <rect x="0" y="8" width="3" height="4" rx="0.5" />
          <rect x="4.5" y="5.5" width="3" height="6.5" rx="0.5" />
          <rect x="9" y="3" width="3" height="9" rx="0.5" />
          <rect x="13" y="0" width="3" height="12" rx="0.5" />
        </svg>
        <svg viewBox="0 0 16 12" className="h-3 w-4 fill-current">
          <path d="M8 10.5 5.6 8.1a3.4 3.4 0 0 1 4.8 0Zm3.6-3.6-1.4 1.4a5.6 5.6 0 0 0-7.2 0L1.6 6.9a7.8 7.8 0 0 1 12.8 0Z" />
        </svg>
        <svg viewBox="0 0 24 12" className="h-3 w-6">
          <rect x="0.5" y="0.5" width="19" height="11" rx="3" fill="none" stroke="currentColor" opacity="0.5" />
          <rect x="2.5" y="2.5" width="13" height="7" rx="1.5" fill="currentColor" />
          <path d="M21.5 4v4a2.2 2.2 0 0 0 0-4Z" fill="currentColor" opacity="0.5" />
        </svg>
      </span>
    </div>
  );
}

// Red app header inside a mock screen.
export function ScreenHeader({
  title,
  left,
  right,
}: {
  title: string;
  left?: ReactNode;
  right?: ReactNode;
}) {
  return (
    <div className="relative z-10 bg-flame px-4 pb-3">
      <StatusBar />
      <div className="mt-1 flex items-center justify-between text-white">
        <span className="w-6">{left}</span>
        <span className="text-[17px] font-bold">{title}</span>
        <span className="w-6 text-right">{right}</span>
      </div>
    </div>
  );
}

export type TabName = "Scan" | "Results" | "Events" | "Players" | "History";

const TAB_ICONS: Record<TabName, typeof Scan> = {
  Scan: Scan,
  Results: BarChart3,
  Events: CalendarDays,
  Players: Users,
  History: Clock,
};

// White floating tab bar with one active (red) tab.
export function TabBar({ active }: { active: TabName }) {
  const tabs: TabName[] = ["Scan", "Results", "Events", "Players", "History"];
  return (
    <div className="relative z-10 mx-2 mb-2 mt-auto rounded-2xl bg-white px-2 py-2 shadow-[0_8px_24px_rgba(15,28,46,0.16)]">
      <div className="flex items-start justify-between">
        {tabs.map((t) => {
          const Icon = TAB_ICONS[t];
          const isActive = t === active;
          return (
            <div key={t} className={`flex w-1/5 flex-col items-center gap-0.5 ${isActive ? "text-flame" : "text-[#6b7380]"}`}>
              <Icon className="h-5 w-5" strokeWidth={2.2} />
              <span className="text-[9px] font-semibold">{t}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
