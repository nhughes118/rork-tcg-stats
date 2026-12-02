import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function CtaButton({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/start"
      className={`inline-flex items-center gap-3 rounded-full bg-flame px-7 py-3.5 text-lg font-bold text-white shadow-[0_10px_24px_rgba(240,58,30,0.35)] transition hover:brightness-105 sm:px-9 sm:py-4 sm:text-xl ${className}`}
    >
      <span>Coming soon on iPhone</span>
      <ArrowRight className="h-5 w-5" strokeWidth={2.5} />
    </Link>
  );
}

export function FeatureCard({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <div className="rounded-3xl border border-hairline bg-cardcream p-6 shadow-[0_2px_10px_rgba(15,28,46,0.04)] sm:p-7">
      <Icon className="h-9 w-9 text-flame" strokeWidth={2.1} />
      <h3 className="mt-4 text-xl font-extrabold leading-snug text-ink sm:text-2xl">{title}</h3>
      <p className="mt-2 text-base leading-relaxed text-bodymuted sm:text-lg">{children}</p>
    </div>
  );
}

// A hero row: copy on one side, a phone mock floating on a peach halo on the other.
// `reverse` puts the phone on the left.
export function HeroSplit({
  title,
  children,
  phone,
  reverse = false,
}: {
  title: ReactNode;
  children: ReactNode;
  phone: ReactNode;
  reverse?: boolean;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 pb-14 pt-8 sm:px-6 sm:pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:pb-20 lg:pt-14">
        <div className={reverse ? "lg:order-2" : ""}>
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">{title}</h1>
          <div className="mt-5 text-xl leading-relaxed text-bodymuted sm:text-2xl">{children}</div>
          <div className="mt-8">
            <CtaButton />
          </div>
        </div>
        <div className={`relative flex justify-center lg:justify-end ${reverse ? "lg:order-1 lg:justify-start" : ""}`}>
          <PhoneHalo>{phone}</PhoneHalo>
        </div>
      </div>
    </section>
  );
}

// Peach circle bleeding off the outer edge behind a phone mock.
export function PhoneHalo({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex justify-center py-6">
      <div
        aria-hidden="true"
        className="absolute right-1/2 top-1/2 h-[420px] w-[420px] -translate-y-1/2 translate-x-[45%] rounded-full bg-peach sm:h-[520px] sm:w-[520px] lg:right-auto lg:-right-40 lg:translate-x-0"
      />
      <div className="relative">{children}</div>
    </div>
  );
}
