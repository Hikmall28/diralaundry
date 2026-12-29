import { useEffect, useState } from 'react';
import { Check, Copy, Info, MessageCircle, X } from 'lucide-react';

export interface OrderDraft {
  title: string;
  message: string;
}

interface OrderDraftModalProps {
  draft: OrderDraft | null;
  onClose: () => void;
}

export function OrderDraftModal({ draft, onClose }: OrderDraftModalProps) {
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (draft) {
      setMessage(draft.message);
      setCopied(false);
    }
  }, [draft]);

  useEffect(() => {
    if (!draft) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [draft, onClose]);

  if (!draft) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-draft-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-deep-navy/70 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-lg bg-light-surface border border-light-outline-variant shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-light-outline-variant flex items-center justify-between gap-4 bg-light-surface-container-low">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="order-draft-modal-title"
                className="font-headline text-title-lg text-light-on-surface truncate"
              >
                Draft Pesan WhatsApp
              </h2>
              <p className="font-label text-label-sm text-light-primary truncate">
                {draft.title}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface text-light-on-surface-variant border border-light-outline-variant hover:text-light-on-surface hover:bg-light-surface-container transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-4">
          <div className="rounded bg-light-surface-container-low border border-light-outline-variant p-3.5 flex items-start gap-3">
            <Info
              className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Tautan ke nomor WhatsApp belum dihubungkan untuk sementara waktu. Anda
              dapat menyiapkan atau menyalin draft pesan pesanan di bawah ini.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="wa-draft-message"
              className="font-label text-label-sm text-light-on-surface-variant"
            >
              Isi Pesan Pesanan
            </label>
            <textarea
              id="wa-draft-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded border border-light-outline-variant bg-light-surface p-3 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
            />
          </div>
        </div>

        <div className="px-5 py-4 bg-light-surface-container-low border-t border-light-outline-variant flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded border border-light-outline-variant bg-light-surface font-label text-label-lg text-light-on-surface hover:bg-light-surface-container transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-deep-navy transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Pesan Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Salin Pesan</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
