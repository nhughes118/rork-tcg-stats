import { createFileRoute } from "@tanstack/react-router";

import { Nav } from "@/components/site/Nav";
import { EventsMock, PlayersMock, ResultsMock } from "@/components/site/mocks";
import { GameSwitch } from "@/components/site/GameSwitch";
import { PhoneHalo } from "@/components/site/sections";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/features")({
  head: (ctx) =>
    seo(ctx, {
      title: "Features — TCG Stats",
      description:
        "Real tournament results for any card, an event finder, and Championship Points leaderboards for Masters, Seniors and Juniors — across TCG, VGC and Pokémon GO.",
    }),
  component: Features,
});

function FeatureRow({
  title,
  children,
  phone,
  reverse = false,
  id,
}: {
  title: string;
  children: React.ReactNode;
  phone: React.ReactNode;
  reverse?: boolean;
  id?: string;
}) {
  return (
    <section id={id} className="relative overflow-hidden py-12 lg:py-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8">
        <div className={reverse ? "lg:order-2" : ""}>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">{title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-bodymuted sm:text-xl">{children}</p>
        </div>
        <div className={`flex justify-center lg:justify-end ${reverse ? "lg:order-1 lg:justify-start" : ""}`}>
          <PhoneHalo>{phone}</PhoneHalo>
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <div className="min-h-screen bg-cream">
      <Nav />
      <main className="pt-4">
        <FeatureRow
          title="See real results for this card"
          phone={<ResultsMock />}
        >
          Break down the top decks from each tournament that used it, with usage rates.
        </FeatureRow>

        <FeatureRow
          id="events"
          title="Find and browse events"
          phone={<EventsMock />}
          reverse
        >
          Search upcoming and past tournaments, filter by type, and see key details at a glance.
        </FeatureRow>

        <FeatureRow title="Follow the leaderboards" phone={<PlayersMock />}>
          See Championship Points for Masters, Seniors and Juniors by region.
        </FeatureRow>

        <section className="relative overflow-hidden py-12 lg:py-20">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2">
            <div className="relative flex justify-center py-6">
              <div
                aria-hidden="true"
                className="absolute bottom-[-45%] left-1/2 h-[320px] w-[520px] -translate-x-1/2 rounded-[100%] bg-peach"
              />
              <div className="relative">
                <GameSwitch size="lg" />
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Switch between TCG, VGC and GO
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-bodymuted sm:text-xl">
                Use the same powerful tools across all three formats.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
