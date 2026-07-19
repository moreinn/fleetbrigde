import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Features from "../components/Features";
import UserRoles from "../components/UserRoles";
import HowItWorks from "../components/HowItWorks";
import TrustedCompanies from "../components/TrustedCompanies";
import Footer from "../components/Footer";

export default function LandingPage() {
  return (
    <>
      <Navbar />

      <Hero />

      <Stats />

      <section id="features">
        <Features />
      </section>

      <section id="roles">
        <UserRoles />
      </section>

      <section id="how-it-works">
        <HowItWorks />
      </section>

      <TrustedCompanies />

      <Footer />
    </>
  );
}