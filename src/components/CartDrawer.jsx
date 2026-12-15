import { useEffect, useState } from 'react';
import { X, Minus, Plus, Trash2, CheckCircle2, ArrowRight } from 'lucide-react';
import { formatINR } from '../utils/formatters';

export default function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onOrderCreated,
}) {
  const [checkoutDone, setCheckoutDone] = useState(null);

  useEffect(() => {
    if (!isOpen) {
      setCheckoutDone(null);
      return undefined;
    }
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = Math.round(subtotal * 0.1);
  const afterDiscount = subtotal - discount;
  const shipping = subtotal === 0 ? 0 : afterDiscount >= 2999 ? 0 : 199;
  const total = afterDiscount + shipping;

  const handleCheckout = () => {
    const orderId = `FG-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const summary = {
      orderId,
      total,
      discount,
      itemCount: items.reduce((acc, i) => acc + i.quantity, 0),
    };
    setCheckoutDone(summary);
    onOrderCreated(orderId);
    onClearCart();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        className="flex h-[100dvh] w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-4 sm:px-6 sm:py-5">
          <div>
            <h2 className="font-display text-base font-semibold uppercase tracking-[0.14em] text-[#111111]">
              Your Bag
            </h2>
            <p className="mt-0.5 text-[11px] text-[#6B7280]">
              End Year Sale: <span className="font-semibold text-[#FF5A1F]">10% OFF</span> applied automatically
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setCheckoutDone(null);
              onClose();
            }}
            aria-label="Close bag"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-[#F5F5F5]"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 sm:py-5">
          {checkoutDone ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#111111] text-white">
                <CheckCircle2 className="h-6 w-6 text-[#FF5A1F]" strokeWidth={1.75} />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-[#111111]">
                Order Confirmed
              </h3>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#6B7280]">
                Reference: <span className="font-semibold text-[#111111]">{checkoutDone.orderId}</span>
              </p>
              <p className="mt-3 max-w-xs text-sm text-[#6B7280]">
                You saved {formatINR(checkoutDone.discount)} with the End Year Sale. Total charged:{' '}
                <span className="font-semibold text-[#111111]">{formatINR(checkoutDone.total)}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCheckoutDone(null);
                  onClose();
                }}
                className="mt-6 rounded-full bg-[#111111] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white"
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-lg font-medium text-[#111111]">Your bag is empty</p>
              <p className="mt-1.5 max-w-[240px] text-xs leading-relaxed text-[#6B7280]">
                Explore Drop 01 silhouettes and enjoy 10% off automatically at checkout.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full border border-[#111111] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
              >
                Browse Drop 01
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-neutral-200">
              {items.map((item) => {
                const key = `${item.product.id}-${item.size}`;
                return (
                  <li key={key} className="flex gap-4 py-4">
                    <div className="h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-[#F5F5F5]">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-xs font-semibold leading-snug text-[#111111]">
                            {item.product.name}
                          </h3>
                          <p className="mt-0.5 text-[11px] uppercase tracking-wider text-[#6B7280]">
                            Size {item.size} · {item.product.colorway}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.product.id, item.size)}
                          aria-label={`Remove ${item.product.name}`}
                          className="text-[#6B7280] transition-colors hover:text-[#111111]"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-neutral-200">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.product.id, item.size, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="flex h-7 w-7 items-center justify-center text-[#111111] hover:bg-[#F5F5F5]"
                          >
                            <Minus className="h-3 w-3" strokeWidth={1.5} />
                          </button>
                          <span className="min-w-[24px] text-center text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.product.id, item.size, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="flex h-7 w-7 items-center justify-center text-[#111111] hover:bg-[#F5F5F5]"
                          >
                            <Plus className="h-3 w-3" strokeWidth={1.5} />
                          </button>
                        </div>

                        <p className="text-xs font-semibold tabular-nums text-[#111111]">
                          {formatINR(item.product.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && !checkoutDone && (
          <div className="border-t border-neutral-200 bg-[#F5F5F5]/70 px-4 py-4 sm:px-6 sm:py-5">
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-[#6B7280]">
                <span>Subtotal</span>
                <span className="font-medium tabular-nums text-[#111111]">{formatINR(subtotal)}</span>
              </div>

              <div className="flex justify-between">
                <span className="font-medium text-[#FF5A1F]">End Year Sale (10% OFF)</span>
                <span className="font-semibold tabular-nums text-[#FF5A1F]">-{formatINR(discount)}</span>
              </div>

              <div className="flex justify-between text-[#6B7280]">
                <span>Shipping (Pan-India)</span>
                <span className="font-medium tabular-nums text-[#111111]">
                  {shipping === 0 ? 'FREE' : formatINR(shipping)}
                </span>
              </div>

              <div className="flex justify-between border-t border-neutral-200 pt-2.5 text-sm font-semibold text-[#111111]">
                <span>Checkout Total</span>
                <span className="tabular-nums">{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-90"
            >
              <span>Checkout — {formatINR(total)}</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
