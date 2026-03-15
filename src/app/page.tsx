import HeroSection from "../components/Sections/Hero/HeroSection";
import SolutionOverviewSection from "../components/Sections/SolutionOverview/SolutionOverviewSection";
import Navbar from "../components/layout/Navbar";
import CustomerJourneySection from "../components/Sections/CustomerJourney/CustomerJourneySection";
import ValuePropositionSection from "../components/Sections/ValueProposition/ValuePropositionSection";
import BackofficeFeaturesSection from "../components/Sections/BackofficeFeatures/BackofficeFeaturesSection";
import ScalabilityMetricsSection from "../components/Sections/ScalabilityMetrics/ScalabilityMetricsSection";
import PricingPlansSection from "../components/Sections/PricingPlans/PricingPlansSection";
import GameCatalogSection from "../components/Sections/GameCatalog/GameCatalogSection";
import SocialProofAndCtaSection from "../components/Sections/SocialProofAndCta/SocialProofAndCtaSection";
import Footer from "../components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <SolutionOverviewSection />
      <CustomerJourneySection />
      <ValuePropositionSection />
      <BackofficeFeaturesSection />
      <ScalabilityMetricsSection />
      <PricingPlansSection />
      <GameCatalogSection />
      <SocialProofAndCtaSection />
      <Footer />
    </>
  );
}
