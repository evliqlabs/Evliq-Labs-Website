import Hero from "./_components/Hero";
import Marquee from "./_components/Marquee";
import Stats from "./_components/Stats";
import Services from "./_components/Services";
import Process from "./_components/Process";
import Portfolio from "./_components/Portfolio";
import Pricing from "./_components/Pricing";
import Clients from "./_components/Clients";
import Why from "./_components/Why";
import Testimonials from "./_components/Testimonials";
import CTA from "./_components/CTA";
import Footer from "./_components/Footer";

export default function LandingPage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Stats />
      <Services />
      <Process />
      <Portfolio />
      <Pricing />
      <Clients />
      <Why />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}
