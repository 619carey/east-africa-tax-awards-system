import { Button } from "@heroui/react";
import { Link } from "react-router-dom";

export function HeroSection() {
  return (
    <section className="relative py-20 lg:py-32 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-balance">
            Celebrating Excellence in
            <span className="text-primary"> East African Tax</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Recognizing outstanding professionals, innovative practices, and
            transformative contributions to tax administration across East
            Africa.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              as={Link}
              to="/awards"
              className="border-1 p-4 rounded-full border-black"
            >
              Explore Awards
            </Button>
            <Button
              size="lg"
              variant="bordered"
              as={Link}
              to="/nominate"
              className="border-1 p-4 rounded-full border-black"
            >
              Submit Nomination
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
