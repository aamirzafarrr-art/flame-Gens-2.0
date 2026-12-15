import { SUB_CATEGORIES } from '../data/catalog';

export default function CategoryStrip({ activeCategory, onSelectCategory }) {
  return (
    <nav
      aria-label="Filter Products by Category"
      className="no-scrollbar -mx-4 mb-6 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mb-8 sm:px-0"
    >
      <button
        type="button"
        onClick={() => onSelectCategory('ALL')}
        className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
          activeCategory === 'ALL'
            ? 'border-[#111111] bg-[#111111] text-white'
            : 'border-neutral-200 bg-white text-[#6B7280] hover:border-[#111111] hover:text-[#111111]'
        }`}
      >
        All Drops
      </button>

      {SUB_CATEGORIES.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelectCategory(isActive ? 'ALL' : category)}
            className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
              isActive
                ? 'border-[#111111] bg-[#111111] text-white'
                : 'border-neutral-200 bg-white text-[#6B7280] hover:border-[#111111] hover:text-[#111111]'
            }`}
          >
            {category}
          </button>
        );
      })}
    </nav>
  );
}
