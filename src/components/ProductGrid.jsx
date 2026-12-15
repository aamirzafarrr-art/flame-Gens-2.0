import CategoryStrip from './CategoryStrip';
import ProductCard from './ProductCard';

export default function ProductGrid({
  products,
  activeCategory,
  searchQuery,
  sortBy,
  onSelectCategory,
  onSortChange,
  onResetFilters,
  onAddToCart,
  onQuickView,
}) {
  const headingLabel = searchQuery
    ? `Search: "${searchQuery}"`
    : activeCategory === 'ALL'
      ? 'Drop 01 — All Releases'
      : activeCategory;

  return (
    <section
      id="catalog"
      aria-labelledby="catalog-heading"
      className="mx-auto max-w-[1440px] border-t border-neutral-200/80 px-4 py-10 sm:px-8 sm:py-16 lg:px-10"
    >
      {/* Toolbar */}
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4 sm:mb-6">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6B7280]">
            FLAME GENS ARCHIVE · {products.length} {products.length === 1 ? 'ITEM' : 'ITEMS'}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <h2
              id="catalog-heading"
              className="font-display text-2xl font-semibold tracking-tight text-[#111111] sm:text-3xl"
            >
              {headingLabel}
            </h2>
            {(activeCategory !== 'ALL' || searchQuery) && (
              <button
                type="button"
                onClick={onResetFilters}
                className="rounded-full bg-[#F5F5F5] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
              >
                Clear ×
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <label htmlFor="sort-select" className="text-[11px] uppercase tracking-[0.14em] text-[#6B7280]">
            Sort
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-[#111111] outline-none transition-colors focus:border-[#111111] sm:px-4 sm:py-2"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Category Filter Pills directly above catalog grid */}
      <CategoryStrip
        activeCategory={activeCategory}
        onSelectCategory={onSelectCategory}
      />

      {/* 2-Column Mobile / 4-Column Desktop Product Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-3.5 gap-y-7 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl bg-[#F5F5F5] px-6 py-16 text-center">
          <p className="font-display text-lg font-semibold text-[#111111]">No pieces match your filter</p>
          <p className="mt-1 text-sm text-[#6B7280]">
            Reset filters to view all Drop 01 silhouettes.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 rounded-full bg-[#111111] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-opacity hover:opacity-85"
          >
            View All Products
          </button>
        </div>
      )}
    </section>
  );
}
