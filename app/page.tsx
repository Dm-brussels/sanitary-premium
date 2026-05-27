import { Header } from "@/components/shell/Header";
import { Footer } from "@/components/shell/Footer";
import { MobileStickyBar } from "@/components/shell/MobileStickyBar";
import { QuoteModal } from "@/components/quote/QuoteModal";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Services } from "@/components/sections/Services";
import { Emergency } from "@/components/sections/Emergency";
import { WhyUs } from "@/components/sections/WhyUs";
import { Process } from "@/components/sections/Process";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Reviews } from "@/components/sections/Reviews";
import { Zones } from "@/components/sections/Zones";
import { Guarantees } from "@/components/sections/Guarantees";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

export default function Home() {
  return (
    <>
      <Header />
      <main className="relative overflow-hidden">
        <Hero />
        <TrustBar />
        <Services />
        <Emergency />
        <WhyUs />
        <Process />
        <BeforeAfter />
        <Reviews />
        <Zones />
        <Guarantees />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileStickyBar />
      <QuoteModal />
    </>
  );
}
