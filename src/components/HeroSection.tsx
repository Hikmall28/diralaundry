import { MapPin, MessageCircle, ReceiptText, Sparkles } from 'lucide-react';
import { HERO_IMAGE_URL, STORE_ADDRESS } from '../data/diraData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onOrderClick: (title: string, message: string) => void;
}

export function HeroSection({ onOrderClick }: HeroSectionProps) {
  return (
    <section className="bg-light-surface-container-low border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-page-margin py-10 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7 flex flex-col items-start gap-5">
          <span
            role="status"
            className="inline-flex items-center gap-1.5 rounded-full bg-warm-yellow text-on-warm-yellow px-3.5 py-1.5 font-label text-label-sm"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Good Suci, Good Service</span>
          </span>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Laundry Profesional untuk Pakaian yang Suci, Bersih &amp; Harum
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
            Dira Laundry hadir dengan layanan laundry kiloan, satuan premium, baju bayi,
            hingga perawatan sepatu &amp; tas di Jakarta Barat.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto pt-1">
            <button
              type="button"
              onClick={() =>
                onOrderClick(
                  'Pemesanan Layanan Laundry',
                  'Halo Dira Laundry, saya mau pesan layanan laundry.'
                )
              }
              className="inline-flex items-center justify-center gap-2 rounded border-2 border-light-primary bg-light-primary text-light-on-primary px-6 py-3.5 font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-deep-navy hover:border-deep-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Pesan via WhatsApp</span>
            </button>

            <a
              href="#harga"
              className="inline-flex items-center justify-center gap-2 rounded border-2 border-light-secondary bg-light-surface text-light-secondary px-6 py-3.5 font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
            >
              <ReceiptText className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Lihat Pricelist</span>
            </a>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="rounded-lg bg-light-surface p-2.5 border border-light-outline-variant shadow-md">
            <div className="rounded-md overflow-hidden aspect-[4/3] md:aspect-square bg-light-surface-container">
              <SafeImage
                src={HERO_IMAGE_URL}
                alt="Plang neon box bulat Dira Laundry bertuliskan Good Suci, Good Service"
                fallbackLabel="Dira Laundry — Good Suci, Good Service"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="px-2 pt-3 pb-1 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-light-on-surface-variant min-w-0">
                <MapPin className="w-4 h-4 text-teal-segar shrink-0" aria-hidden="true" />
                <span className="font-label text-label-sm truncate">{STORE_ADDRESS}</span>
              </div>
              <span className="font-label text-label-sm text-light-primary whitespace-nowrap shrink-0">
                Buka Setiap Hari
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
