export default function Footer({ onSelectCategory, onOpenTracking, onOpenContact }) {
  return (
    <footer className="border-t border-neutral-200 bg-[#111111] text-white">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-bold uppercase tracking-[0.28em]">FLAME GENS</p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-white/65">
              High-fashion Indian streetwear rooted in brutalist concrete geometry, heavyweight brushed textiles, and technical utility. Designed in Mumbai.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:contents">
            <div className="md:col-span-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                Archive Drops
              </p>
              <ul className="mt-4 space-y-2 text-xs uppercase tracking-[0.12em] text-white/80">
                {['BACKPACKS', 'CLOGS', 'BOTTOMS', 'JACKET', 'HOODIE', 'COMPRESSION'].map((cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => onSelectCategory(cat)}
                      className="py-0.5 text-left transition-colors hover:text-[#FF5A1F]"
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                Client Services
              </p>
              <ul className="mt-4 space-y-2 text-xs uppercase tracking-[0.12em] text-white/80">
                <li>
                  <button type="button" onClick={onOpenTracking} className="py-0.5 hover:text-white">
                    Order Tracking
                  </button>
                </li>
                <li>
                  <button type="button" onClick={onOpenContact} className="py-0.5 hover:text-white">
                    Contact Studio
                  </button>
                </li>
                <li className="py-0.5 text-white/50">Free Pan-India Shipping Above ₹2,999</li>
                <li className="py-0.5 text-white/50">UPI · Cards · NetBanking · COD</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[11px] uppercase tracking-[0.14em] text-white/45 sm:mt-12 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} FLAME GENS INDIA. ALL RIGHTS RESERVED.</p>
          <p>MUMBAI · BENGALURU · NEW DELHI</p>
        </div>
      </div>
    </footer>
  );
}
