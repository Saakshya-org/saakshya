import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import RolesSection from "@/components/home/RolesSection";
import WorkflowSection from "@/components/home/WorkflowSection";
import FeatureSection from "@/components/home/FeatureSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <RolesSection />
      <WorkflowSection />
      <FeatureSection />
      <Footer />
    </>
  );
}
