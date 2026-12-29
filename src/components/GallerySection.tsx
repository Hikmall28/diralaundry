import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/diraData';
import { SafeImage } from './SafeImage';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section id="galeri" className="py-12 md:py-section bg-light-surface">
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-8">
        <div className="flex flex-col gap-2 max-w-xl">
          <h2 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface text-balance">
            Bukti Hasil Pengerjaan
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Foto asli hasil perawatan sepatu dan tas pelanggan Dira Laundry.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 items-stretch">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              className={`${
                item.mobileWide ? 'col-span-2 md:col-span-1' : ''
              } h-full rounded-md bg-light-surface border border-light-outline-variant overflow-hidden flex flex-col shadow-sm`}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Lihat foto lebih besar: ${item.caption}`}
                className={`group block w-full overflow-hidden bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary ${
                  item.mobileWide ? 'aspect-[16/10] md:aspect-square' : 'aspect-square'
                }`}
              >
                <SafeImage
                  src={item.src}
                  alt={item.alt}
                  fallbackLabel={item.caption}
                  className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
                />
              </button>
              <figcaption className="p-3.5 md:p-4 font-body text-body-md text-light-on-surface text-pretty">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-deep-navy/85 p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-lg bg-light-surface border border-light-outline-variant overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Tutup tampilan foto"
              className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface/95 text-light-on-surface border border-light-outline-variant shadow-sm hover:bg-light-surface-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="relative bg-light-surface-container-low aspect-[4/3] max-h-[70vh] w-full flex items-center justify-center overflow-hidden">
              <SafeImage
                src={activeItem.src}
                alt={activeItem.alt}
                fallbackLabel={activeItem.caption}
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                  )
                }
                aria-label="Foto sebelumnya"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface/95 text-light-on-surface border border-light-outline-variant shadow-sm hover:bg-light-surface-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)
                }
                aria-label="Foto berikutnya"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface/95 text-light-on-surface border border-light-outline-variant shadow-sm hover:bg-light-surface-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 flex items-center justify-between gap-4 bg-light-surface border-t border-light-outline-variant">
              <p className="font-body text-body-md text-light-on-surface">
                {activeItem.caption}
              </p>
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums whitespace-nowrap shrink-0">
                {activeIndex + 1} / {GALLERY_ITEMS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
