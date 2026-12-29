import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { HowToOrderSection } from './components/HowToOrderSection';
import { Navbar } from './components/Navbar';
import { OrderDraftModal } from './components/OrderDraftModal';
import type { OrderDraft } from './components/OrderDraftModal';
import { PricelistSection } from './components/PricelistSection';

export default function App() {
  const [orderDraft, setOrderDraft] = useState<OrderDraft | null>(null);

  const handleOrderClick = (title: string, message: string) => {
    setOrderDraft({ title, message });
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Navbar onOrderClick={handleOrderClick} />

      <main id="top" className="flex-1">
        <HeroSection onOrderClick={handleOrderClick} />
        <FeaturesSection />
        <PricelistSection onOrderClick={handleOrderClick} />
        <GallerySection />
        <HowToOrderSection />
        <ContactSection />
      </main>

      <Footer />

      <button
        type="button"
        onClick={() =>
          handleOrderClick(
            'Chat Dira Laundry',
            'Halo Dira Laundry, saya mau pesan layanan laundry.'
          )
        }
        aria-label="Chat WhatsApp Dira Laundry"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-light-primary text-light-on-primary px-4 py-3 shadow-lg border-2 border-light-surface transition-transform duration-state-change ease-state-change hover:scale-105 hover:bg-deep-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="font-label text-label-lg whitespace-nowrap">Chat WA</span>
      </button>

      <OrderDraftModal draft={orderDraft} onClose={() => setOrderDraft(null)} />
    </div>
  );
}
