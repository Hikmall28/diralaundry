import { useState } from 'react';
import { Menu, MessageCircle, Shirt, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#keunggulan', label: 'Keunggulan', mobileLabel: 'Keunggulan' },
  { href: '#harga', label: 'Harga', mobileLabel: 'Harga' },
  { href: '#galeri', label: 'Galeri', mobileLabel: 'Galeri Hasil' },
  { href: '#kontak', label: 'Kontak', mobileLabel: 'Lokasi & Kontak' },
];

interface NavbarProps {
  onOrderClick: (title: string, message: string) => void;
}

export function Navbar({ onOrderClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-page-margin h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
        >
          <div className="w-9 h-9 rounded-full bg-warm-yellow text-on-warm-yellow flex items-center justify-center shrink-0">
            <Shirt className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-light-on-surface leading-none whitespace-nowrap">
              Dira Laundry
            </span>
            <span className="hidden sm:block font-label text-label-sm text-light-primary leading-none mt-1 whitespace-nowrap">
              Good Suci, Good Service
            </span>
          </div>
        </a>

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              onOrderClick(
                'Konsultasi & Pemesanan',
                'Halo Dira Laundry, saya mau konsultasi atau pesan layanan laundry.'
              )
            }
            className="inline-flex items-center justify-center gap-1.5 rounded bg-light-primary text-light-on-primary px-3.5 py-2 font-label text-label-lg shrink-0 whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-deep-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Pesan WA</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Menu navigasi mobile"
          className="md:hidden border-t border-light-outline-variant bg-light-surface-container-low px-page-margin py-3"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded font-label text-label-lg text-light-on-surface hover:bg-light-surface transition-colors"
              >
                {link.mobileLabel}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
