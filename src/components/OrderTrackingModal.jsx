import { useEffect, useState } from 'react';
import { X, PackageCheck } from 'lucide-react';

export default function OrderTrackingModal({ isOpen, onClose, recentOrderId }) {
  const [orderInput, setOrderInput] = useState(recentOrderId || 'FG-2026-4108');
  const [tracked, setTracked] = useState(null);

  useEffect(() => {
    if (recentOrderId) setOrderInput(recentOrderId);
  }, [recentOrderId]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleTrack = (e) => {
    e.preventDefault();
    if (!orderInput.trim()) return;
    setTracked({
      id: orderInput.trim().toUpperCase(),
      status: 'In Transit — Mumbai Hub → Destination',
      eta: '2–3 Business Days via BlueDart Express',
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Order Tracking"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative my-auto max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close order tracking"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-[#111111] hover:bg-[#F5F5F5]"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>

        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6B7280]">
          DISPATCH LOGISTICS
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-[#111111]">Track Your Order</h2>
        <p className="mt-1 text-xs text-[#6B7280]">
          Enter your FLAME GENS order ID (e.g. FG-2026-4108) for live Pan-India courier status.
        </p>

        <form onSubmit={handleTrack} className="mt-5 space-y-3">
          <input
            type="text"
            required
            value={orderInput}
            onChange={(e) => setOrderInput(e.target.value)}
            placeholder="FG-2026-XXXX"
            className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm uppercase tracking-wider text-[#111111] outline-none focus:border-[#111111]"
          />
          <button
            type="submit"
            className="w-full rounded-full bg-[#111111] py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-opacity hover:opacity-90"
          >
            Check Status
          </button>
        </form>

        {tracked && (
          <div className="mt-5 rounded-xl bg-[#F5F5F5] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#111111]">
              <PackageCheck className="h-4 w-4 text-[#FF5A1F]" strokeWidth={1.75} />
              <span>{tracked.id}</span>
            </div>
            <p className="mt-2 text-xs font-medium text-[#111111]">{tracked.status}</p>
            <p className="mt-1 text-[11px] text-[#6B7280]">{tracked.eta}</p>
          </div>
        )}
      </div>
    </div>
  );
}
