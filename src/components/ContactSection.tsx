import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import {
  EMAIL_ADDRESS,
  GOOGLE_MAPS_URL,
  PHONE_DISPLAY,
  STOREFRONT_IMAGE_URL,
  STORE_ADDRESS,
} from '../data/diraData';
import { SafeImage } from './SafeImage';

export function ContactSection() {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PHONE_DISPLAY);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <section id="kontak" className="py-12 md:py-section bg-light-surface">
      <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface text-balance">
              Lokasi &amp; Kontak
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Kunjungi outlet kami di Jakarta Barat atau hubungi kami untuk informasi
              layanan dan pemesanan.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-4 flex items-center justify-between gap-4 transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded bg-light-surface text-light-primary flex items-center justify-center shrink-0 border border-light-outline-variant">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Buka Google Maps
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {STORE_ADDRESS}
                  </p>
                </div>
              </div>
              <ExternalLink
                className="w-5 h-5 text-light-primary shrink-0"
                aria-hidden="true"
              />
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3.5 min-w-0 flex-1">
                  <div className="w-10 h-10 rounded bg-light-surface text-light-primary flex items-center justify-center shrink-0 border border-light-outline-variant">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      WhatsApp / Telepon
                    </p>
                    <p className="font-title text-title-md text-light-on-surface tabular-nums">
                      {PHONE_DISPLAY}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Salin nomor telepon"
                  title="Salin nomor"
                  className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface text-light-on-surface-variant border border-light-outline-variant hover:text-light-primary hover:border-light-primary transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  {copiedPhone ? (
                    <Check className="w-4 h-4 text-light-primary" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-4 flex items-center gap-3.5 transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <div className="w-10 h-10 rounded bg-light-surface text-light-primary flex items-center justify-center shrink-0 border border-light-outline-variant">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    Email
                  </p>
                  <p className="font-title text-title-md text-light-on-surface break-all">
                    {EMAIL_ADDRESS}
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low shadow-sm">
            <div className="aspect-[4/3] overflow-hidden">
              <SafeImage
                src={STOREFRONT_IMAGE_URL}
                alt="Tampak depan outlet fisik Dira Laundry di Jakarta Barat"
                fallbackLabel="Outlet Dira Laundry — Jakarta Barat"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 flex items-center justify-between gap-2 bg-light-surface">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Outlet Dira Laundry — Jakarta Barat
              </span>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-sm text-light-primary hover:underline whitespace-nowrap shrink-0"
              >
                Petunjuk Arah
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
