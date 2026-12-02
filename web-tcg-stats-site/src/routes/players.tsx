import { createFileRoute } from "@tanstack/react-router";
import { Layers, Search, Trophy } from "lucide-react";

import { Nav } from "@/components/site/Nav";
import { PlayersMock } from "@/components/site/mocks";
import { FeatureCard, HeroSplit } from "@/components/site/sections";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/players")({
  head: (ctx) =>
    seo(ctx, {
      title: "Players — TCG Stats",
      description:
        "See the Championship Points leaderboard by division and region. Search any player, filter by Masters, Seniors or Juniors, and switch between TCG, VGC and Pokémon GO.",
    }),
  component: Players,
});

function Players() {
  return (
    <div className="min-h-screen bg-cream">
      <Nav />
      <main>
        <HeroSplit
          title={
            <>
              Who is leading
              <br />
              the season
            </>
          }
          phone={<PlayersMock />}
        >
          <p>See the Championship Points leaderboard by division and region.</p>
        </HeroSplit>

        <section aria-label="Player features" className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 lg:pb-24">
          <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
            <FeatureCard icon={Search} title="Search any player">
              Find players instantly by name and go to their profile.
            </FeatureCard>
            <FeatureCard icon={Trophy} title="Filter by division and region">
              View Championship Points by Masters, Seniors or Juniors, and filter by Global, US &amp; Canada, Europe or
              Latin America.
            </FeatureCard>
            <FeatureCard icon={Layers} title="Switch between TCG, VGC and GO">
              Explore leaderboards across all three competitive formats in one app.
            </FeatureCard>
          </div>
        </section>
      </main>
    </div>
  );
}
