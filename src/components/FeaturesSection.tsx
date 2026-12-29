import { Flower2, PackageCheck, ShieldCheck, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const FEATURES: FeatureItem[] = [
  {
    id: 'suci-higienis',
    title: 'Suci & Higienis',
    description: 'Penanganan bersih, aman untuk pakaian sehari-hari & baju bayi.',
    icon: ShieldCheck,
  },
  {
    id: 'fleksibel',
    title: 'Fleksibel 1 & 3 Hari',
    description:
      'Tersedia paket kilat 1 hari maupun reguler 3 hari sesuai kebutuhan Anda.',
    icon: Zap,
  },
  {
    id: 'wangi-tahan-lama',
    title: 'Wangi Tahan Lama',
    description: 'Pewangi pilihan yang lembut, segar, dan harum sepanjang hari.',
    icon: Flower2,
  },
  {
    id: 'packing-rapi',
    title: 'Packing Rapi & Aman',
    description: 'Sepatu dikemas dengan pouch khusus & silica gel anti-lembap.',
    icon: PackageCheck,
  },
];

export function FeaturesSection() {
  return (
    <section id="keunggulan" className="py-12 md:py-section bg-light-surface">
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-8">
        <div className="flex flex-col gap-2 max-w-xl">
          <h2 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface text-balance">
            Kenapa Memilih Dira Laundry?
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Perawatan pakaian harian hingga item spesial ditangani rapi, higienis, dan
            tepat waktu.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {FEATURES.map(({ id, title, description, icon: Icon }) => (
            <article
              key={id}
              className="h-full rounded-md bg-light-surface border border-light-outline-variant p-5 flex flex-col gap-3 shadow-sm"
            >
              <header className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-title text-title-md text-light-on-surface">
                  {title}
                </h3>
              </header>
              <div>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
