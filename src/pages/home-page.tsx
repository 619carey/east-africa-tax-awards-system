import { HeroSection } from "../../components/hero-section";
import { AwardsGrid } from "../../components/awards-grid";
import { Header } from "../../components/header";

export function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <AwardsGrid />
      </main>
    </div>
  );
}
