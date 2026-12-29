const STEPS = [
  {
    number: '1',
    title: 'Chat WhatsApp & Pilih Layanan',
    description:
      'Konsultasikan jenis cucian (Kiloan, Satuan, Sepatu & Tas) dan pilih durasi 1 atau 3 hari.',
  },
  {
    number: '2',
    title: 'Antar ke Outlet / Konfirmasi Jadwal',
    description:
      'Antar langsung ke Jl. Haji Jaani No. 42 atau konfirmasi jadwal pengantaran via WhatsApp.',
  },
  {
    number: '3',
    title: 'Selesai Tepat Waktu',
    description:
      'Cucian selesai sesuai jadwal—bersih, suci, rapi, dan harum sepanjang hari.',
  },
];

export function HowToOrderSection() {
  return (
    <section className="py-12 md:py-section bg-light-surface-container border-y border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-8">
        <div className="flex flex-col gap-2 max-w-xl">
          <h2 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface text-balance">
            Cara Pemesanan
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Tiga langkah praktis untuk pakaian, sepatu, dan tas yang kembali bersih.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="h-full rounded-md bg-light-surface p-5 border border-light-outline-variant flex items-start gap-4"
            >
              <span
                role="status"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-lg tabular-nums shrink-0"
              >
                {step.number}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-light-on-surface">
                  {step.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
