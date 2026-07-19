import { ArrowRight, ShieldCheck, Truck } from "lucide-react";
import { Link } from "react-router-dom";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white">
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />

      <Container>
        <div className="grid min-h-[88vh] items-center gap-16 py-20 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300">
              🚛 India's Smart Logistics Marketplace
            </span>

            <h1 className="mt-6 text-5xl font-extrabold leading-tight md:text-7xl">
              Connect
              <span className="text-blue-500"> Companies</span>,
              <br />
              <span className="text-cyan-400">Fleet Owners</span> &
              <br />
              Drivers.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Hire verified drivers, find transport vehicles, post logistics
              requirements, and manage contracts from one platform.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/register">
                <Button className="h-12 px-8">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>

              <Link to="/login">
                <Button className="h-12 border border-slate-700 bg-transparent px-8 text-white hover:bg-white/10">
                  Login
                </Button>
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-8">
              <div>
                <h3 className="text-3xl font-bold">10K+</h3>
                <p className="text-slate-400">Verified Drivers</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">1500+</h3>
                <p className="text-slate-400">Fleet Owners</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">500+</h3>
                <p className="text-slate-400">Companies</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur">
              <div className="rounded-2xl bg-slate-900 p-6">
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold">
                      Mumbai → Pune
                    </h3>

                    <p className="text-slate-400">
                      Urgent Vehicle Required
                    </p>
                  </div>

                  <Truck className="h-10 w-10 text-blue-400" />
                </div>

                <div className="space-y-5">
                  <div className="flex items-center justify-between rounded-xl bg-slate-800 p-4">
                    <span>Vehicle</span>
                    <span className="font-semibold">
                      32ft Container
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-slate-800 p-4">
                    <span>Budget</span>
                    <span className="font-semibold text-green-400">
                      ₹42,000
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-slate-800 p-4">
                    <span>Status</span>

                    <span className="flex items-center gap-2 text-green-400">
                      <ShieldCheck className="h-5 w-5" />
                      Verified
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-5 text-slate-900 shadow-xl">
              <p className="text-sm text-slate-500">
                Active Contracts
              </p>

              <h2 className="mt-1 text-4xl font-bold">
                2,543
              </h2>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}