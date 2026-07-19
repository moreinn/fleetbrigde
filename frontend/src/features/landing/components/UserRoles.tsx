import Container from "@/components/ui/Container";

const roles = [
  {
    title: "Companies",
    description:
      "Post transportation requirements and hire verified fleet owners or drivers.",
  },
  {
    title: "Fleet Owners",
    description:
      "List your vehicles, receive contracts, and grow your business.",
  },
  {
    title: "Drivers",
    description:
      "Find verified driving opportunities with trusted companies.",
  },
];

export default function UserRoles() {
  return (
    <section className="bg-slate-900 py-24 text-white">
      <Container>
        <div className="text-center">
          <h2 className="text-4xl font-bold">
            Built for Everyone in Logistics
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Whether you're hiring, managing a fleet, or looking for driving
            opportunities, FleetBridge brings everyone together.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {roles.map((role) => (
            <div
              key={role.title}
              className="rounded-2xl border border-slate-700 bg-slate-800 p-8 transition hover:border-blue-500"
            >
              <h3 className="text-2xl font-semibold">{role.title}</h3>

              <p className="mt-4 leading-7 text-slate-300">
                {role.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}