import { SeoGeoHead } from './components/SeoGeoHead';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HistoryAndImpact } from './components/HistoryAndImpact';
import { EventsSection } from './components/EventsSection';
import { InteractiveVenueMap } from './components/InteractiveVenueMap';
import { AttendeeGuide } from './components/AttendeeGuide';
import { QuickAnswersAeo } from './components/QuickAnswersAeo';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <SeoGeoHead />

      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#0A4D8C] focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-white"
      >
        Ir para o conteúdo principal
      </a>

      <Header />

      <main id="conteudo-principal">
        <Hero />
        <HistoryAndImpact />
        <EventsSection />
        <InteractiveVenueMap />
        <AttendeeGuide />
        <QuickAnswersAeo />
      </main>

      <Footer />
    </div>
  );
}
