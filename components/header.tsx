import { Button } from "@heroui/react"
import { Link } from "react-router-dom"

export function Header() {
  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">EA</span>
          </div>
          <span className="font-bold text-xl">East Africa Tax Awards</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-6">
          <Link to="/awards" className="text-sm font-medium hover:text-primary transition-colors">
            Awards
          </Link>
          <Link to="/nominate" className="text-sm font-medium hover:text-primary transition-colors">
            Nominations
          </Link>
          {/* <Link to="/admin" className="text-sm font-medium hover:text-primary transition-colors">
            Admin
          </Link> */}
        </nav>

        <Button
            as={Link}
            to="/nominate"
            className="bg-primary text-white px-6 py-3 rounded-2xl"
          >
            Submit Nomination
          </Button>
      </div>
    </header>
  )
}

