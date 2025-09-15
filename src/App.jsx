import "./App.css";
import CompanyLogo from "./components/CompanyLogo";
import FeatureSection from "./components/FeatureSection";
import Hero from "./components/Hero";
import MonitorSection from "./components/MonitorSection";
import Navbar from "./components/Navbar";
import PricingSection from "./components/PricingSection";
import PurposeSection from "./components/PurposeSection";
import ScheduleSection from "./components/ScheduleSection";
import ServicesSection from "./components/ServicesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import NewsletterSection from "./components/NewsletterSection";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <main className="relative min-h-screen overflow-x-hidden">
        <div className="absolute -top-28 -left-28 -z-10 h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-indigo-500/20 to-pink-500/20 blur-[80px]"></div>
        <div className="overflow-hidden">
          <Navbar />
          <Hero />
          <CompanyLogo />
          <PurposeSection />
          <FeatureSection />
          <ScheduleSection />
          <MonitorSection />
          <PricingSection />
          <ServicesSection />
          <TestimonialsSection />
          <NewsletterSection />
          <Footer />
        </div>
      </main>
    </>
  );
}

export default App;
