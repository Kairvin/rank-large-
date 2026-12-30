import { Header } from "@/components/Header";
import { HeroScene } from "@/components/HeroScene";
import { WorkShowcase } from "@/components/WorkShowcase";
import { ServicesSection } from "@/components/ServicesSection";
import { Integrations } from "@/components/Integrations";
import { WorkflowExample } from "@/components/WorkflowExample";
import { ProcessFaq } from "@/components/ProcessFaq";
import { BookingSection } from "@/components/BookingSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <HeroScene />
        <WorkShowcase />
        <ServicesSection />
        <WorkflowExample />
        <Integrations />
        <BookingSection />
        <ProcessFaq />
      </main>
      <Footer />
    </>
  );
}
