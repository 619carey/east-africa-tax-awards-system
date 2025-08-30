import { Header } from "../../components/header";
import { NominationForm } from "../../components/nomination-form";

export function NominatePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12">
        <div className="container ">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Submit a Nomination</h1>
            <p className="text-lg text-muted-foreground">
              Nominate an outstanding individual or organization for recognition
              in the East Africa Tax Awards.
            </p>
          </div>
          <NominationForm />
        </div>
      </main>
    </div>
  );
}
