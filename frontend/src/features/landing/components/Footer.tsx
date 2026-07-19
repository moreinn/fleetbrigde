import { Mail } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-300">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-4">
          <div>
            <h2 className="text-2xl font-bold text-white">
              FleetBridge
            </h2>

            <p className="mt-4 leading-7">
              India's smart logistics marketplace connecting
              companies, fleet owners and verified drivers.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">
              Company
            </h3>

            <ul className="space-y-3">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">
              Resources
            </h3>

            <ul className="space-y-3">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Support</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">
              Contact
            </h3>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Mail size={18} />
                support@fleetbridge.in
              </div>

              <div className="mt-6 flex gap-4 text-sm text-slate-400">
              <span>🌐</span>
              <span>📞</span>
              <span>in</span>
             </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} FleetBridge. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}