import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Calculator, Footprints, MessageCircle, Minus, Plus, X } from 'lucide-react';
import {
  PRICELIST_DATA,
  buildServiceOrderMessage,
  formatRupiah,
} from '../data/diraData';
import type { DurationFilter } from '../data/diraData';

const TABS: { id: DurationFilter; label: string }[] = [
  { id: 'semua', label: 'Semua Layanan' },
  { id: 'reguler', label: 'Reguler (3 Hari)' },
  { id: 'kilat', label: 'Kilat (1 Hari)' },
];

interface PricelistSectionProps {
  onOrderClick: (title: string, message: string) => void;
}

export function PricelistSection({ onOrderClick }: PricelistSectionProps) {
  const [filter, setFilter] = useState<DurationFilter>('semua');
  const [showEstimator, setShowEstimator] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState(PRICELIST_DATA[0].id);
  const [estDuration, setEstDuration] = useState<'reguler' | 'kilat'>('reguler');
  const [estQty, setEstQty] = useState(PRICELIST_DATA[0].minQty);

  const selectedService =
    PRICELIST_DATA.find((item) => item.id === selectedServiceId) ?? PRICELIST_DATA[0];

  const effectiveQty = Math.max(estQty, selectedService.minQty);
  const unitPrice =
    estDuration === 'kilat' ? selectedService.kilatPrice : selectedService.regulerPrice;
  const estimatedTotal = effectiveQty * unitPrice;
  const durationLabel = estDuration === 'kilat' ? 'Kilat 1 Hari' : 'Reguler 3 Hari';

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    const next = PRICELIST_DATA.find((item) => item.id === serviceId);
    if (next) {
      setEstQty((prev) => Math.max(prev, next.minQty));
    }
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = TABS[(index + 1) % TABS.length];
      setFilter(next.id);
      document.getElementById(`tab-${next.id}`)?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = TABS[(index - 1 + TABS.length) % TABS.length];
      setFilter(prev.id);
      document.getElementById(`tab-${prev.id}`)?.focus();
    }
  };

  const waDurationForTable =
    filter === 'kilat'
      ? 'Kilat 1 Hari'
      : filter === 'reguler'
        ? 'Reguler 3 Hari'
        : 'Reguler 3 Hari / Kilat 1 Hari';

  return (
    <section
      id="harga"
      className="py-12 md:py-section bg-light-surface-container-low border-y border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-xl">
            <h2 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface text-balance">
              Daftar Harga Resmi
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Pilih durasi pengerjaan yang paling pas, lalu klik Pesan untuk langsung
              terhubung ke WhatsApp.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full md:w-auto">
            <div className="overflow-x-auto">
              <div
                role="tablist"
                aria-label="Filter durasi layanan"
                className="inline-flex items-center gap-1 p-1.5 rounded-full bg-light-surface border border-light-outline-variant"
              >
                {TABS.map((tab, idx) => {
                  const isSelected = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      id={`tab-${tab.id}`}
                      type="button"
                      aria-selected={isSelected}
                      aria-controls="pricelist-container"
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => {
                        setFilter(tab.id);
                        if (tab.id !== 'semua') {
                          setEstDuration(tab.id);
                        }
                      }}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`px-3.5 py-2 rounded-full font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                        isSelected
                          ? 'bg-light-primary text-light-on-primary'
                          : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowEstimator((prev) => !prev)}
              aria-expanded={showEstimator}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface px-4 py-2.5 font-label text-label-lg text-light-on-surface whitespace-nowrap shrink-0 hover:bg-light-surface-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              {showEstimator ? (
                <X className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
              ) : (
                <Calculator
                  className="w-4 h-4 text-light-primary shrink-0"
                  aria-hidden="true"
                />
              )}
              <span>Estimasi Biaya</span>
            </button>
          </div>
        </div>

        {/* Interactive Quick Estimator Panel */}
        {showEstimator && (
          <div className="rounded-md bg-light-surface border border-light-outline-variant p-5 md:p-6 shadow-sm flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-title text-title-md md:text-title-lg text-light-on-surface">
                  Kalkulator Estimasi Biaya
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Hitung perkiraan biaya sesuai layanan, durasi, dan berat/jumlah cucian.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-4 flex flex-col gap-1.5">
                <label
                  htmlFor="estimator-service"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  Pilih Layanan
                </label>
                <select
                  id="estimator-service"
                  value={selectedServiceId}
                  onChange={(e) => handleSelectService(e.target.value)}
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                >
                  {PRICELIST_DATA.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.nama} (Min. {item.minimal})
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3 flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Durasi Pengerjaan
                </span>
                <div className="grid grid-cols-2 gap-1 p-1 rounded bg-light-surface-container-low border border-light-outline-variant">
                  <button
                    type="button"
                    onClick={() => setEstDuration('reguler')}
                    className={`px-3 py-1.5 rounded font-label text-label-sm whitespace-nowrap transition-colors ${
                      estDuration === 'reguler'
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    3 Hari
                  </button>
                  <button
                    type="button"
                    onClick={() => setEstDuration('kilat')}
                    className={`px-3 py-1.5 rounded font-label text-label-sm whitespace-nowrap transition-colors ${
                      estDuration === 'kilat'
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    1 Hari
                  </button>
                </div>
              </div>

              <div className="md:col-span-2 flex flex-col gap-1.5">
                <label
                  htmlFor="estimator-qty"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  Jumlah ({selectedService.unit})
                </label>
                <div className="flex items-center rounded border border-light-outline-variant bg-light-surface-container-low overflow-hidden">
                  <button
                    type="button"
                    onClick={() =>
                      setEstQty((q) => Math.max(selectedService.minQty, q - 1))
                    }
                    aria-label="Kurangi jumlah"
                    className="w-10 h-10 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors shrink-0"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <input
                    id="estimator-qty"
                    type="number"
                    min={selectedService.minQty}
                    value={effectiveQty}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      setEstQty(
                        Number.isNaN(val)
                          ? selectedService.minQty
                          : Math.max(selectedService.minQty, val)
                      );
                    }}
                    className="w-full text-center bg-transparent font-title text-title-md text-light-on-surface tabular-nums focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setEstQty((q) => q + 1)}
                    aria-label="Tambah jumlah"
                    className="w-10 h-10 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors shrink-0"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="md:col-span-3 flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between gap-2 pt-2 md:pt-0">
                <div className="md:text-right">
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    Perkiraan Total
                  </p>
                  <p className="font-headline text-headline-md text-light-primary tabular-nums">
                    {formatRupiah(estimatedTotal)}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-4 border-t border-light-outline-variant">
              <p className="font-body text-body-md text-light-on-surface-variant">
                {selectedService.nama} · {durationLabel} ·{' '}
                <span className="tabular-nums">
                  {effectiveQty} {selectedService.unit} × {formatRupiah(unitPrice)}
                </span>
              </p>
              <button
                type="button"
                onClick={() =>
                  onOrderClick(
                    `${selectedService.nama} (${durationLabel})`,
                    `Halo Dira Laundry, saya mau pesan ${selectedService.nama} (${durationLabel}), perkiraan ${effectiveQty} ${selectedService.unit} (estimasi ${formatRupiah(estimatedTotal)}).`
                  )
                }
                className="inline-flex items-center justify-center gap-2 rounded bg-light-primary text-light-on-primary px-5 py-2.5 font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-deep-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Kirim Estimasi ke WA</span>
              </button>
            </div>
          </div>
        )}

        {/* Pricelist Content */}
        <div
          id="pricelist-container"
          role="tabpanel"
          aria-labelledby={`tab-${filter}`}
          tabIndex={0}
        >
          {/* Mobile Cards View */}
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {PRICELIST_DATA.map((item) => (
              <article
                key={item.id}
                className="rounded-md bg-light-surface border border-light-outline-variant p-4 flex flex-col gap-3 shadow-sm"
              >
                <header className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {item.nama}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                      Minimal: {item.minimal}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOrderClick(
                        `${item.nama} (${waDurationForTable})`,
                        buildServiceOrderMessage(item.nama, waDurationForTable)
                      )
                    }
                    className="inline-flex items-center justify-center gap-1 rounded bg-light-primary text-light-on-primary px-3.5 py-2 font-label text-label-lg shrink-0 whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-deep-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <span>Pesan</span>
                  </button>
                </header>

                {filter === 'semua' ? (
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-light-outline-variant">
                    <div className="rounded bg-light-surface-container-low p-2.5">
                      <p className="font-label text-label-sm text-light-on-surface-variant">
                        Reguler (3 Hari)
                      </p>
                      <p className="font-title text-title-md text-light-on-surface tabular-nums">
                        {item.reguler}
                      </p>
                    </div>
                    <div className="rounded bg-light-primary-container p-2.5">
                      <p className="font-label text-label-sm text-light-on-primary-container">
                        Kilat (1 Hari)
                      </p>
                      <p className="font-title text-title-md text-light-on-primary-container tabular-nums">
                        {item.kilat}
                      </p>
                    </div>
                  </div>
                ) : filter === 'reguler' ? (
                  <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Reguler (3 Hari)
                    </span>
                    <span className="font-title text-title-lg text-light-primary tabular-nums">
                      {item.reguler}
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Kilat (1 Hari)
                    </span>
                    <span className="font-title text-title-lg text-light-primary tabular-nums">
                      {item.kilat}
                    </span>
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block rounded-md bg-light-surface border border-light-outline-variant overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-light-secondary text-light-on-secondary">
                  <th className="px-6 py-4 font-label text-label-lg">Layanan</th>
                  <th className="px-6 py-4 font-label text-label-lg">Minimal Order</th>
                  {filter !== 'kilat' && (
                    <th className="px-6 py-4 font-label text-label-lg">
                      Reguler (3 Hari)
                    </th>
                  )}
                  {filter !== 'reguler' && (
                    <th className="px-6 py-4 font-label text-label-lg">
                      Kilat (1 Hari)
                    </th>
                  )}
                  <th className="px-6 py-4 font-label text-label-lg text-right">
                    Pesan
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {PRICELIST_DATA.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
                  >
                    <td className="px-6 py-4 font-title text-title-md text-light-on-surface">
                      {item.nama}
                    </td>
                    <td className="px-6 py-4 font-body text-body-md text-light-on-surface-variant tabular-nums">
                      {item.minimal}
                    </td>
                    {filter !== 'kilat' && (
                      <td className="px-6 py-4 font-title text-title-md text-light-on-surface tabular-nums">
                        {item.reguler}
                      </td>
                    )}
                    {filter !== 'reguler' && (
                      <td className="px-6 py-4 font-title text-title-md text-light-primary tabular-nums">
                        {item.kilat}
                      </td>
                    )}
                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          onOrderClick(
                            `${item.nama} (${waDurationForTable})`,
                            buildServiceOrderMessage(item.nama, waDurationForTable)
                          )
                        }
                        className="inline-flex items-center justify-center gap-1.5 rounded bg-light-primary text-light-on-primary px-4 py-2 font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-deep-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                      >
                        <span>Pesan</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Callout Cuci Sepatu & Tas */}
        <div className="rounded-md bg-light-surface border border-light-outline-variant p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded bg-warm-yellow text-on-warm-yellow flex items-center justify-center shrink-0">
              <Footprints className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-title-md md:text-title-lg text-light-on-surface">
                Cuci &amp; Perawatan Sepatu &amp; Tas
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Deep clean aman untuk bahan kanvas, kulit, maupun mesh—dilengkapi pouch
                pelindung &amp; silica gel anti-lembap.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              onOrderClick(
                'Cuci & Perawatan Sepatu & Tas',
                'Halo Dira Laundry, saya mau tanya harga untuk layanan Cuci & Perawatan Sepatu & Tas.'
              )
            }
            className="inline-flex items-center justify-center gap-2 rounded bg-light-secondary text-light-on-secondary px-5 py-3 font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Tanya Harga via WA</span>
          </button>
        </div>
      </div>
    </section>
  );
}
