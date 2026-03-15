import Section1 from "../components/Sections/Hero/HeroSection";
import Section2 from "../components/Sections/SolutionOverview/SolutionOverviewSection";
import Navbar from "../components/layout/Navbar";
import Section3 from "../components/Sections/CustomerJourney/CustomerJourneySection";
import Section4 from "../components/Sections/ValueProposition/ValuePropositionSection";
import Section5 from "../components/Sections/BackofficeFeatures/BackofficeFeaturesSection";
import Section6 from "../components/Sections/ScalabilityMetrics/ScalabilityMetricsSection";
import Section7 from "../components/Sections/PricingPlans/PricingPlansSection";
import Section8 from "../components/Sections/GameCatalog/GameCatalogSection";
import Section9 from "../components/Sections/SocialProofAndCta/SocialProofAndCtaSection";
import Footer from "../components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
      <Section6 />
      <Section7 />
      <Section8 />
      <Section9 />
      <Footer />
    </>
  );
}
