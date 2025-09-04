import { Button } from "@heroui/react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center justify-between w-full md:w-auto">
          <Link to="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">
                EA
              </span>
            </div>
            <span className="font-bold text-xl hidden sm:inline-block">
              East Africa Tax Awards
            </span>
            <span className="font-bold text-xl sm:hidden">EA Tax Awards</span>
          </Link>

          <Button
            variant="light"
            className="md:hidden p-2"
            onPress={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>

        <nav className="hidden md:flex items-center space-x-6">
          <Link
            to="/awards"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            Awards
          </Link>
          <Link
            to="/nominate"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            Nominations
          </Link>
          <Link
            to="/admin"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            Admin
          </Link>
        </nav>

        <Button
          as={Link}
          to="/nominate"
          className="hidden md:flex bg-primary text-white px-6 py-3 rounded-2xl"
        >
          Submit Nomination
        </Button>

        {isMobileMenuOpen && (
          <div className="absolute top-16 left-0 right-0 bg-background border-b shadow-lg md:hidden z-50">
            <div className="container py-4 flex flex-col space-y-4">
              <Link
                to="/awards"
                className="text-sm font-medium hover:text-primary transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Awards
              </Link>
              <Link
                to="/nominate"
                className="text-sm font-medium hover:text-primary transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Nominations
              </Link>
              <Link
                to="/admin"
                className="text-sm font-medium hover:text-primary transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Admin
              </Link>
              <Button
                as={Link}
                to="/nominate"
                className="bg-primary text-white px-6 py-3 rounded-2xl mt-4"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Submit Nomination
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
