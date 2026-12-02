import { createFileRoute } from "@tanstack/react-router";
import { Crown, Scan, Trophy } from "lucide-react";

import { Nav } from "@/components/site/Nav";
import { ScanMock } from "@/components/site/mocks";
import { FeatureCard, HeroSplit } from "@/components/site/sections";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: (ctx) => seo(ctx, {
    title: "TCG Stats — Scan a card, see where it wins",
    description:
      "Scan a Pokémon card to see the tournament decks that play it, browse events, and follow the Championship Points leaderboard in TCG, VGC and Pokémon GO.",
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-cream">
      <Nav />
      <main>
        <HeroSplit
          title={
            <>
              Scan a card,
              <br />
              see where it wins
            </>
          }
          phone={<ScanMock />}
        >
          <p>See the tournament decks that play a card.</p>
        </HeroSplit>

        <section aria-label="Highlights" className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 lg:pb-24">
          <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
            <FeatureCard icon={Scan} title="Scan any card">
              Point your camera and instantly see the tournament results.
            </FeatureCard>
            <FeatureCard icon={Trophy} title="Top tournament decks">
              Discover the decks that are winning with this card.
            </FeatureCard>
            <FeatureCard icon={Crown} title="Championship Points leaderboard">
              See the top players by division and region.
            </FeatureCard>
          </div>
        </section>
      </main>
    </div>
  );
}
