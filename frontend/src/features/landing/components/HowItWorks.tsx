import Container from "@/components/ui/Container";

const steps = [
  {
    number: "01",
    title: "Post a Requirement",
    description:
      "Companies post their vehicle or driver requirements in minutes.",
  },
  {
    number: "02",
    title: "Get Verified Matches",
    description:
      "Fleet owners and drivers apply to relevant opportunities instantly.",
  },
  {
    number: "03",
    title: "Connect & Complete",
    description:
      "Finalize the deal and manage contracts through FleetBridge.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-slate-50">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900">
            How FleetBridge Works
          </h2>

          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Three simple steps to connect companies, fleet owners and drivers.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl bg-white border border-slate-200 p-8 shadow-sm"
            >
              <div className="text-5xl font-bold text-blue-600">
                {step.number}
              </div>

              <h3 className="mt-6 text-xl font-semibold">
                {step.title}
              </h3>

              <p className="mt-3 text-slate-600 leading-7">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}