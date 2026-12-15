import { BENTO_CATEGORIES } from '../data/catalog';

export default function CategoryBento({ onSelectCategory, onViewAll }) {
  const tallCard = BENTO_CATEGORIES.find((item) => item.layout === 'tall');
  const stackedCards = BENTO_CATEGORIES.filter((item) => item.layout === 'stacked');

  return (
    <section
      aria-labelledby="shop-by-category-heading"
      className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 sm:py-16 lg:px-10"
    >
      {/* Section Header */}
      <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6B7280]">
            Curated Essentials
          </p>
          <h2
            id="shop-by-category-heading"
            className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#111111] sm:text-3xl"
          >
            Shop by category
          </h2>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="shrink-0 rounded-full border border-[#111111]/20 bg-white px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white sm:px-5"
        >
          View all
        </button>
      </div>

      {/* Asymmetric Bento Grid: 1+2 compact on mobile, 2-col asymmetric on desktop */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:gap-6">
        {/* Left Tall Card: Backpacks */}
        {tallCard && (
          <button
            type="button"
            onClick={() => onSelectCategory(tallCard.category)}
            className="group relative h-[260px] w-full overflow-hidden rounded-2xl bg-[#F5F5F5] text-left sm:h-[340px] md:h-[600px]"
          >
            <img
              src={tallCard.image}
              alt={tallCard.alt}
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white sm:bottom-8 sm:left-8">
              <span className="inline-block text-[10px] font-medium uppercase tracking-[0.18em] text-white/75">
                {tallCard.subtitle}
              </span>
              <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-white sm:text-3xl">
                {tallCard.label}
              </h3>
            </div>
          </button>
        )}

        {/* Right Stacked Column: Clogs + Jackets */}
        <div className="grid grid-cols-2 gap-3 md:h-[600px] md:grid-cols-1 md:grid-rows-2 md:gap-4 lg:gap-6">
          {stackedCards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelectCategory(card.category)}
              className="group relative h-[190px] w-full overflow-hidden rounded-2xl bg-[#F5F5F5] text-left sm:h-[250px] md:h-full"
            >
              <img
                src={card.image}
                alt={card.alt}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white sm:bottom-6 sm:left-7">
                <span className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-white/75 sm:inline-block">
                  {card.subtitle}
                </span>
                <h3 className="mt-0.5 font-display text-lg font-semibold tracking-tight text-white sm:text-2xl">
                  {card.label}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
