import { Header } from "../../components/header";
import { AwardsGrid } from "../../components/awards-grid";

export function AwardsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12">
        <div className="container">
          {/* <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Award Categories</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore all award categories and their subcategories. Each
              category celebrates different aspects of excellence in East
              African tax practice.
            </p>
          </div> */}
        </div>
        <AwardsGrid />
      </main>
    </div>
  );
}
