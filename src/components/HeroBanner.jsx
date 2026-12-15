export default function HeroBanner({ onShopBottoms, onExploreDrop }) {
  return (
    <section
      aria-label="Featured Drop 01"
      className="relative w-full overflow-hidden bg-[#111111]"
    >
      <div className="group relative h-[62vh] min-h-[420px] max-h-[760px] w-full overflow-hidden sm:h-[74vh] sm:min-h-[500px]">
        <img
          src="/images/hero-bottoms.jpg"
          alt="FLAME GENS Drop 01 wide-leg streetwear bottoms in raw concrete studio lighting"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />

        {/* Subtle architectural studio lighting gradient scrim */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Centered Bottom Editorial Copy + CTAs */}
        <div className="absolute inset-x-0 bottom-8 flex flex-col items-center px-4 text-center sm:bottom-14">
          <span className="mb-3 text-[10px] font-medium uppercase tracking-[0.24em] text-white/75">
            Drop 01 // Concrete Archive
          </span>
          <h1 className="font-display text-3xl font-semibold uppercase tracking-[0.06em] text-white sm:text-5xl lg:text-6xl">
            ARCHITECTURAL FORM
          </h1>
          <p className="mt-2 max-w-md text-xs leading-relaxed tracking-wide text-white/80 sm:text-sm">
            Engineered silhouettes crafted in heavyweight technical textiles for Indian streets.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onShopBottoms}
              className="rounded-full bg-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111111] transition-all duration-300 hover:bg-[#F5F5F5] hover:shadow-lg sm:px-7"
            >
              SHOP BOTTOMS
            </button>
            <button
              type="button"
              onClick={onExploreDrop}
              className="rounded-full border border-white/60 bg-black/30 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white hover:text-[#111111] sm:px-7"
            >
              EXPLORE DROP 01
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
