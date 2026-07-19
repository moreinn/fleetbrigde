import {
  Building2,
  Truck,
  UserCheck,
  MapPinned,
} from "lucide-react";

import Container from "@/components/ui/Container";

const stats = [
  {
    icon: Building2,
    value: "500+",
    title: "Verified Companies",
    description: "Trusted businesses hiring fleets every day.",
  },
  {
    icon: Truck,
    value: "1,500+",
    title: "Fleet Owners",
    description: "Vehicles ready for transport across India.",
  },
  {
    icon: UserCheck,
    value: "10,000+",
    title: "Verified Drivers",
    description: "Professional commercial drivers available.",
  },
  {
    icon: MapPinned,
    value: "120+",
    title: "Cities Connected",
    description: "Growing logistics network nationwide.",
  },
];

export default function Stats() {
  return (
    <section className="bg-slate-950 py-24">
      <Container>
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-slate-800 bg-slate-900/70 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-900/30"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-400 transition group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={32} />
                </div>

                <h2 className="text-4xl font-bold text-white">
                  {item.value}
                </h2>

                <h3 className="mt-3 text-xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}