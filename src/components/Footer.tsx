export function Footer() {
  return (
    <footer className="bg-light-secondary text-light-on-secondary py-8 pb-24 md:pb-8">
      <div className="max-w-6xl mx-auto px-page-margin md:pr-40 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <div className="flex items-center gap-2">
          <span className="font-headline text-title-md">Dira Laundry</span>
          <span className="font-body text-body-md text-ice-mint">
            — Good Suci, Good Service
          </span>
        </div>
        <p className="font-body text-body-md text-ice-mint">
          © 2026 Dira Laundry. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
