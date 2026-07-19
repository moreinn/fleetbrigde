import { Link } from "react-router-dom";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link
            to="/"
            className="text-2xl font-bold tracking-tight text-blue-600"
          >
            FleetBridge
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <a href="#features" className="transition hover:text-blue-600">
              Features
            </a>

            <a href="#roles" className="transition hover:text-blue-600">
              Roles
            </a>

            <a href="#how-it-works" className="transition hover:text-blue-600">
              How It Works
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button className="bg-transparent text-gray-700 hover:bg-gray-100">
                Login
              </Button>
            </Link>

            <Link to="/register">
              <Button>Register</Button>
            </Link>
          </div>
        </div>
      </Container>
    </header>
  );
}