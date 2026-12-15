import { Eye, Plus } from 'lucide-react';
import { getProductSizes } from '../data/catalog';
import { formatINR } from '../utils/formatters';

export default function ProductCard({ product, onAddToCart, onQuickView }) {
  const sizes = getProductSizes(product);
  const defaultSize = sizes.includes('M') ? 'M' : sizes[0];

  return (
    <article className="group flex flex-col">
      {/* Studio Photography Container */}
      <div
        onClick={() => onQuickView(product, defaultSize)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onQuickView(product, defaultSize);
          }
        }}
        className="relative aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-xl bg-[#F5F5F5]"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Editorial Tag */}
        {product.tag && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#111111] backdrop-blur-sm sm:left-3 sm:top-3 sm:py-1 sm:text-[10px]">
            {product.tag}
          </span>
        )}

        {/* Desktop Hover Quick-Add / Quick View Bar (hidden on touch/mobile to keep grid clean) */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 hidden items-center justify-between gap-1.5 opacity-0 transition-opacity duration-200 group-hover:pointer-events-auto group-hover:opacity-100 md:flex">
          {sizes.length === 1 ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product, sizes[0], 1);
              }}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-white/95 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#111111] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#111111] hover:text-white"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Quick Add</span>
            </button>
          ) : (
            <div className="flex flex-1 items-center justify-between gap-1 rounded-full bg-white/95 p-1 shadow-sm backdrop-blur-sm">
              {sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart(product, size, 1);
                  }}
                  aria-label={`Quick add ${product.name} size ${size}`}
                  className="flex-1 rounded-full py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
                >
                  {size}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product, defaultSize);
            }}
            aria-label={`Quick view ${product.name}`}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/95 text-[#111111] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#111111] hover:text-white"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {/* Product Meta */}
      <div className="mt-2.5 flex flex-1 flex-col gap-0.5 sm:mt-3">
        <div className="flex items-start justify-between gap-2">
          <h3
            onClick={() => onQuickView(product, defaultSize)}
            className="line-clamp-2 cursor-pointer text-xs font-medium leading-snug text-[#111111] transition-colors hover:text-[#6B7280] sm:text-[13px]"
          >
            {product.name}
          </h3>
          <div className="shrink-0 text-right">
            <p className="text-xs font-semibold tabular-nums text-[#111111] sm:text-[13px]">
              {formatINR(product.price)}
            </p>
            {product.compareAtPrice && (
              <p className="text-[10px] tabular-nums text-[#6B7280] line-through sm:text-[11px]">
                {formatINR(product.compareAtPrice)}
              </p>
            )}
          </div>
        </div>

        <p className="truncate text-[10px] uppercase tracking-[0.08em] text-[#6B7280] sm:text-[11px]">
          {product.colorway}
        </p>
      </div>
    </article>
  );
}
