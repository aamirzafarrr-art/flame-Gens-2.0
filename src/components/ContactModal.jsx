import { useEffect, useState } from 'react';
import { X, Mail, MapPin } from 'lucide-react';

export default function ContactModal({ isOpen, onClose }) {
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setSent(false);
      return undefined;
    }
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Contact FLAME GENS"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative my-auto max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => {
            setSent(false);
            onClose();
          }}
          aria-label="Close contact dialog"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-[#111111] hover:bg-[#F5F5F5]"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>

        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6B7280]">
          CLIENT CONCIERGE
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-[#111111]">Contact Studio</h2>

        <div className="mt-4 space-y-2 text-xs text-[#6B7280]">
          <p className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-[#111111]" strokeWidth={1.5} />
            <span>Bandra West Flagship &amp; Concrete Archive, Mumbai 400050</span>
          </p>
          <p className="flex items-center gap-2">
            <Mail className="h-3.5 w-3.5 text-[#111111]" strokeWidth={1.5} />
            <span>concierge@flamegens.in</span>
          </p>
        </div>

        {sent ? (
          <div className="mt-6 rounded-xl bg-[#F5F5F5] p-5 text-center">
            <p className="text-sm font-semibold text-[#111111]">Message Received</p>
            <p className="mt-1 text-xs text-[#6B7280]">
              Our Mumbai studio team responds within 4 business hours.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="mt-5 space-y-3"
          >
            <input
              type="email"
              required
              placeholder="Your email"
              className="w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-sm outline-none focus:border-[#111111]"
            />
            <textarea
              rows={3}
              required
              placeholder="Sizing question, bulk order, or exchange request..."
              className="w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-sm outline-none focus:border-[#111111]"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-[#111111] py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-opacity hover:opacity-90"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
