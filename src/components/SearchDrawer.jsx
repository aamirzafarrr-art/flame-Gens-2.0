import { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import { PRODUCTS, SUB_CATEGORIES, getProductSizes } from '../data/catalog';
import { formatINR } from '../utils/formatters';

export default function SearchDrawer({ isOpen, onClose, onSelectQuery, onQuickView, onSelectCategory }) {
  const [input, setInput] = useState('');

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = input.trim().toLowerCase();
  const matches = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.colorway.toLowerCase().includes(trimmed)
      ).slice(0, 6)
    : PRODUCTS.slice(0, 4);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSelectQuery(input.trim());
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search FLAME GENS"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-3 pt-4 backdrop-blur-sm sm:p-4 sm:pt-14"
      onClick={onClose}
    >
      <div
        className="flex max-h-[85dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit} className="flex shrink-0 items-center gap-3 border-b border-neutral-200 px-4 py-3.5 sm:px-5 sm:py-4">
          <Search className="h-4 w-4 shrink-0 text-[#6B7280]" strokeWidth={1.75} />
          <input
            type="text"
            autoFocus
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search parachute cargos, boxy hoodies, clogs, backpacks..."
            className="w-full bg-transparent text-sm text-[#111111] placeholder-[#6B7280] outline-none"
          />
          {input && (
            <button
              type="button"
              onClick={() => setInput('')}
              className="text-[11px] uppercase tracking-wider text-[#6B7280] hover:text-[#111111]"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#111111] hover:bg-[#F5F5F5]"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </form>

        <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6">
          <div className="mb-5">
            <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6B7280]">
              Popular Categories
            </p>
            <div className="flex flex-wrap gap-2">
              {SUB_CATEGORIES.slice(0, 8).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat);
                    onClose();
                  }}
                  className="rounded-full border border-neutral-200 bg-[#F5F5F5] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6B7280]">
            {trimmed ? `Results (${matches.length})` : 'Trending Pieces'}
          </p>

          {matches.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {matches.map((product) => {
                const sizes = getProductSizes(product);
                const defaultSize = sizes.includes('M') ? 'M' : sizes[0];
                return (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onQuickView(product, defaultSize);
                    }}
                    className="flex items-center gap-3.5 rounded-xl p-2 text-left transition-colors hover:bg-[#F5F5F5]"
                  >
                    <div className="h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-[#F5F5F5]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-[#111111]">{product.name}</p>
                      <p className="mt-0.5 text-[11px] uppercase tracking-wider text-[#6B7280]">
                        {product.category}
                      </p>
                      <p className="mt-1 text-xs font-semibold tabular-nums text-[#111111]">
                        {formatINR(product.price)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="py-6 text-center text-sm text-[#6B7280]">
              No matching garments found for &ldquo;{input}&rdquo;.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
