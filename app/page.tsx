import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/landing/HeroSection";
import TrustTicker from "@/components/landing/TrustTicker";
import ServiceBento from "@/components/landing/ServiceBento";
import ProcessTimeline from "@/components/landing/ProcessTimeline";
import FAQSection from "@/components/landing/FAQSection";
import RequestQuoteForm from "@/components/landing/RequestQuoteForm";
import ContactRail from "@/components/landing/ContactRail";

export default function Home() {
  return (
    <main className="min-h-screen bg-background font-sans antialiased text-foreground">
      <Navbar />

      <HeroSection />

      <TrustTicker />

      <ServiceBento />

      <ProcessTimeline />

      <FAQSection />

      <RequestQuoteForm />

      <Footer />

      <ContactRail />
    </main>
  );
}
