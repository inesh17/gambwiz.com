import { useState, useCallback } from "react";
import { LoadingScreen } from "./components/LoadingScreen";
import { Hero } from "./components/Hero";
import { FeaturedDrops } from "./components/FeaturedDrops";
import { CommunityPerks } from "./components/CommunityPerks";
import { LiveHighlights } from "./components/LiveHighlights";
import { Stats } from "./components/Stats";
import { Footer } from "./components/Footer";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const onLoadComplete = useCallback(() => setIsLoading(false), []);

  return (
    <>
      {isLoading && <LoadingScreen onComplete={onLoadComplete} />}
      <main
        className={
          isLoading ? "pointer-events-none fixed h-0 w-full overflow-hidden opacity-0" : ""
        }
        aria-hidden={isLoading}
      >
        <Hero animate={!isLoading} />
        <FeaturedDrops />
        <CommunityPerks />
        <LiveHighlights />
        <Stats />
        <Footer />
      </main>
    </>
  );
}
