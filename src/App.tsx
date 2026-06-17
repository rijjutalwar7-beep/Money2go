import { NavBar } from './components/NavBar';
import { Hero } from './components/Hero';
import { TrustIndicators } from './components/TrustIndicators';
import { AboutUs } from './components/AboutUs';
import { IndustriesWeServe } from './components/IndustriesWeServe';
import { FundingSolutions } from './components/FundingSolutions';
import { PersonalBanking } from './components/PersonalBanking';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-grow pt-24 bg-surface-container-lowest">
        <Hero />
        <TrustIndicators />
        <AboutUs />
        <IndustriesWeServe />
        <FundingSolutions />
        <PersonalBanking />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
