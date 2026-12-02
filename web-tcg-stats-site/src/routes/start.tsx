import { createFileRoute } from "@tanstack/react-router";

import { Nav } from "@/components/site/Nav";
import { SignupForm } from "@/components/site/SignupForm";
import { CtaButton } from "@/components/site/sections";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/start")({
  head: (ctx) =>
    seo(ctx, {
      title: "Know the meta — TCG Stats",
      description:
        "Walk into your next Pokémon event prepared. TCG Stats is coming soon on iPhone — sign up to hear when it launches.",
    }),
  component: Start,
});

// The tournament photo in a circle, with a thin peach crescent on its left —
// absolutely placed on desktop, stacked under the copy on phones.
function TournamentPhoto({ inline = false }: { inline?: boolean }) {
  if (inline) {
    return (
      <div className="relative mx-auto mt-10 h-[300px] w-[300px]">
        <div aria-hidden="true" className="absolute inset-0 translate-x-3 rounded-full bg-peach" />
        <img
          src="/images/tournament-hall.jpg"
          alt="Two players mid-match at a Pokémon tournament hall"
          className="relative h-full w-full rounded-full object-cover"
        />
      </div>
    );
  }
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute -right-24 top-[1.5rem] z-0 hidden h-[836px] w-[836px] rounded-full bg-peach lg:block"
      />
      <div className="absolute -right-16 top-[3rem] z-0 hidden h-[820px] w-[820px] overflow-hidden rounded-full lg:block">
        <img
          src="/images/tournament-hall.jpg"
          alt="Two players mid-match at a Pokémon tournament hall"
          className="h-full w-full object-cover"
        />
      </div>
    </>
  );
}

function Start() {
  return (
    <div className="min-h-screen bg-cream">
      <Nav />
      <main className="relative overflow-hidden">
        <TournamentPhoto />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-24 pt-10 sm:px-6 sm:pt-16 lg:pt-24">
          <div className="max-w-xl">
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Know the meta before you sit down
            </h1>
            <p className="mt-5 text-xl leading-relaxed text-bodymuted sm:text-2xl">Walk into your next event prepared.</p>
            <div className="mt-8">
              <CtaButton />
            </div>
            <div className="mt-6">
              <SignupForm />
            </div>
            <div className="lg:hidden">
              <TournamentPhoto inline />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
