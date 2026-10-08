import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { ServiceArea } from "@/components/service-area";
import { EmergencyBanner } from "@/components/emergency-banner";
import { WhyChooseUs } from "@/components/why-choose-us";
import { Testimonials } from "@/components/testimonials";
import { Footer } from "@/components/footer";
import { CTASection } from "@/components/cta-section";
import { SeoHead } from "@/components/seo-head";
import { SeoContent } from "@/components/seo-content";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-secondary selection:text-primary">
      <SeoHead />
      <Navbar />
      <main>
        <Hero />
        <section className="py-16 md:py-20"><div className="container mx-auto px-4 md:px-6"><SeoContent /></div></section>
        <ServiceArea />
        <Services />
        <EmergencyBanner />
        <WhyChooseUs />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
