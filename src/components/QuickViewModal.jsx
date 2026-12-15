import { useEffect, useState } from 'react';
import { X, ShieldCheck, Truck } from 'lucide-react';
import { getProductSizes } from '../data/catalog';
import { formatINR } from '../utils/formatters';

export default function QuickViewModal({ product, initialSize = 'M', onClose, onAddToCart }) {
  const sizes = getProductSizes(product);
  const resolvedInitialSize = sizes.includes(initialSize) ? initialSize : sizes[0];
  const [selectedSize, setSelectedSize] = useState(resolvedInitialSize);

  useEffect(() => {
    if (!product) return;
    const productSizes = getProductSizes(product);
    setSelectedSize(productSizes.includes(initialSize) ? initialSize : productSizes[0]);
  }, [product, initialSize]);

  useEffect(() => {
    if (!product) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [product, onClose]);

  if (!product) return null;

  const salePrice = Math.round(product.price * 0.9);
  const isOneSize = sizes.length === 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Product details for ${product.name}`}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 backdrop-blur-sm md:items-center md:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl md:grid md:max-h-[88dvh] md:grid-cols-2 md:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product view"
          className="absolute right-3.5 top-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#111111] shadow-md backdrop-blur-sm transition-colors hover:bg-[#111111] hover:text-white"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>

        {/* Scrollable body on mobile; split grid columns on desktop */}
        <div className="flex-1 overflow-y-auto overscroll-contain md:contents">
          {/* Studio Product Image */}
          <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#F5F5F5] sm:aspect-[16/10] md:aspect-auto md:h-full md:min-h-[480px]">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover object-center transition-transform duration-500 md:hover:scale-105"
            />
            {product.tag && (
              <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#111111] shadow-sm">
                {product.tag}
              </span>
            )}
          </div>

          {/* Product Specifications & Actions */}
          <div className="flex flex-col justify-between p-5 sm:p-7 md:overflow-y-auto md:p-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B7280]">
                {product.category} · {product.colorway}
              </p>
              <h2 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-[#111111] sm:mt-2 sm:text-2xl">
                {product.name}
              </h2>

              <div className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5 sm:mt-4">
                <span className="text-lg font-semibold tabular-nums text-[#111111] sm:text-xl">
                  {formatINR(product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-xs tabular-nums text-[#6B7280] line-through sm:text-sm">
                    {formatINR(product.compareAtPrice)}
                  </span>
                )}
                <span className="rounded-full bg-[#FF5A1F]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#FF5A1F]">
                  {formatINR(salePrice)} at checkout (10% OFF)
                </span>
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-[#6B7280] sm:mt-4">
                {product.description}
              </p>

              {/* Technical Specs */}
              <dl className="mt-4 space-y-2 border-y border-neutral-200 py-3.5 text-xs sm:mt-5 sm:py-4">
                <div className="flex items-start justify-between gap-4">
                  <dt className="shrink-0 uppercase tracking-[0.12em] text-[#6B7280]">Textile</dt>
                  <dd className="text-right font-medium text-[#111111]">{product.fabric}</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="shrink-0 uppercase tracking-[0.12em] text-[#6B7280]">Fit Profile</dt>
                  <dd className="text-right font-medium text-[#111111]">{product.fit}</dd>
                </div>
              </dl>

              {/* Size Selector */}
              <div className="mt-4 sm:mt-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111111]">
                    {isOneSize ? 'Size' : 'Select Size'}
                  </span>
                  <span className="text-[11px] text-[#6B7280]">
                    {isOneSize ? 'Universal Sizing' : 'True to Drop Fit'}
                  </span>
                </div>

                {isOneSize ? (
                  <div className="mt-2.5 inline-flex h-10 items-center rounded-lg border border-[#111111] bg-[#111111] px-4 text-xs font-semibold uppercase tracking-widest text-white">
                    One Size
                  </div>
                ) : (
                  <div className="mt-2.5 grid grid-cols-4 gap-2">
                    {sizes.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          aria-pressed={active}
                          className={`h-10 rounded-lg border text-xs font-semibold uppercase tracking-widest transition-colors ${
                            active
                              ? 'border-[#111111] bg-[#111111] text-white'
                              : 'border-neutral-200 bg-white text-[#111111] hover:border-[#111111]'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-[11px] text-[#6B7280] md:hidden">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                  Free shipping above ₹2,999
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                  7-Day Exchange
                </span>
              </div>
            </div>

            {/* Desktop Action Area */}
            <div className="mt-6 hidden space-y-3 md:block">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, selectedSize, 1);
                  onClose();
                }}
                className="w-full rounded-full bg-[#111111] py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-90"
              >
                Add to Bag — {formatINR(product.price)}
              </button>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6B7280]">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                  Free Pan-India shipping above ₹2,999
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                  7-Day Exchange
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Mobile Action Bar so Add to Bag is never clipped off-screen */}
        <div className="shrink-0 border-t border-neutral-200 bg-white px-5 py-3.5 md:hidden">
          <button
            type="button"
            onClick={() => {
              onAddToCart(product, selectedSize, 1);
              onClose();
            }}
            className="w-full rounded-full bg-[#111111] py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-opacity active:opacity-85"
          >
            Add to Bag — {formatINR(product.price)}
          </button>
        </div>
      </div>
    </div>
  );
}
