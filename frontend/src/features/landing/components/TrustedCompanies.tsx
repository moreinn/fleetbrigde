import Container from "@/components/ui/Container";

const companies = [
  "Amazon",
  "Flipkart",
  "Blue Dart",
  "Delhivery",
  "DHL",
  "FedEx",
  "Shadowfax",
  "XpressBees",
];

export default function TrustedCompanies() {
  return (
    <section className="bg-white py-20">
      <Container>
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
            Trusted by logistics professionals
          </p>

          <h2 className="mt-4 text-3xl font-bold text-slate-900">
            Companies that can use FleetBridge
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
          {companies.map((company) => (
            <div
              key={company}
              className="flex h-24 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-lg font-semibold text-slate-700 transition hover:border-blue-500 hover:bg-blue-50"
            >
              {company}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}