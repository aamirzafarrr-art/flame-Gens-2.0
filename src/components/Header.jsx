import { useEffect, useState } from 'react';
import { Search, User, ShoppingBag, ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { MEGA_MENU_GROUPS } from '../data/catalog';

export default function Header({
  cartCount,
  activeCategory,
  onSelectCategory,
  onNavigateHome,
  onNavigateAllProducts,
  onOpenSearch,
  onOpenAccount,
  onOpenCart,
  onOpenTracking,
  onOpenContact,
}) {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCatsOpen, setMobileCatsOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [mobileMenuOpen]);

  const handleCategoryPick = (category) => {
    setMegaOpen(false);
    setMobileMenuOpen(false);
    setMobileCatsOpen(false);
    onSelectCategory(category);
  };

  return (
    <header
      className="sticky top-9 z-40 w-full border-b border-neutral-200/80 bg-white/95 backdrop-blur-md"
      onMouseLeave={() => setMegaOpen(false)}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-10">
        {/* Left: Mobile Menu Trigger + Brand Wordmark */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-[#F5F5F5] lg:hidden"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateHome();
            }}
            className="font-display text-[15px] font-bold uppercase tracking-[0.26em] text-[#111111] transition-opacity hover:opacity-75 sm:text-[17px] sm:tracking-[0.28em]"
          >
            FLAME GENS
          </button>
        </div>

        {/* Center Navigation (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 text-[11px] font-medium uppercase tracking-[0.14em] text-[#111111] lg:flex"
        >
          <button
            type="button"
            onClick={onNavigateHome}
            className="py-2 transition-colors hover:text-[#6B7280]"
          >
            Home
          </button>

          <button
            type="button"
            onClick={onNavigateAllProducts}
            className="py-2 transition-colors hover:text-[#6B7280]"
          >
            All Products
          </button>

          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
          >
            <button
              type="button"
              onClick={() => setMegaOpen((prev) => !prev)}
              aria-expanded={megaOpen}
              className="inline-flex items-center gap-1 py-2 transition-colors hover:text-[#6B7280]"
            >
              <span>Categories</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`}
                strokeWidth={1.5}
              />
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenTracking}
            className="py-2 text-[#6B7280] transition-colors hover:text-[#111111]"
          >
            Order Tracking
          </button>

          <button
            type="button"
            onClick={onOpenContact}
            className="py-2 text-[#6B7280] transition-colors hover:text-[#111111]"
          >
            Contact
          </button>
        </nav>

        {/* Right: Minimal Line Icons */}
        <div className="flex items-center gap-1 sm:gap-3">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-[#F5F5F5]"
            aria-label="Open search"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-[#F5F5F5]"
            aria-label="Open account"
          >
            <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-[#F5F5F5]"
            aria-label={`Open shopping bag (${cartCount} items)`}
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#111111] px-1 text-[10px] font-semibold leading-none text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Categories Mega-Dropdown (Desktop) */}
      {megaOpen && (
        <div className="hidden border-t border-neutral-200 bg-white shadow-xl lg:block">
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-10 py-8">
            <div className="col-span-8 grid grid-cols-3 gap-8">
              {MEGA_MENU_GROUPS.map((group) => (
                <div key={group.heading}>
                  <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6B7280]">
                    {group.heading}
                  </p>
                  <ul className="space-y-2.5">
                    {group.items.map((item) => (
                      <li key={item}>
                        <button
                          type="button"
                          onClick={() => handleCategoryPick(item)}
                          className={`group flex w-full items-center justify-between text-left text-[12px] font-medium uppercase tracking-[0.12em] transition-colors ${
                            activeCategory === item
                              ? 'text-[#FF5A1F]'
                              : 'text-[#111111] hover:text-[#6B7280]'
                          }`}
                        >
                          <span>{item}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" strokeWidth={1.5} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="col-span-4">
              <button
                type="button"
                onClick={() => handleCategoryPick('BOTTOMS')}
                className="group relative block h-52 w-full overflow-hidden rounded-xl bg-[#F5F5F5] text-left"
              >
                <img
                  src="/images/hero-bottoms.jpg"
                  alt="FLAME GENS Drop 01 Bottoms editorial"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-white/80">Drop 01 Spotlight</p>
                  <p className="mt-0.5 text-sm font-semibold tracking-wide">Architectural Bottoms →</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="max-h-[calc(100dvh-6.25rem)] overflow-y-auto border-t border-neutral-200 bg-white px-5 py-5 shadow-lg lg:hidden">
          <div className="flex flex-col space-y-1 text-[12px] font-medium uppercase tracking-[0.14em]">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateHome();
              }}
              className="py-2.5 text-left text-[#111111]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateAllProducts();
              }}
              className="py-2.5 text-left text-[#111111]"
            >
              All Products
            </button>

            <div className="border-y border-neutral-100 py-1">
              <button
                type="button"
                onClick={() => setMobileCatsOpen((prev) => !prev)}
                aria-expanded={mobileCatsOpen}
                className="flex w-full items-center justify-between py-2.5 text-left text-[#111111]"
              >
                <span>Categories</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${mobileCatsOpen ? 'rotate-180' : ''}`}
                  strokeWidth={1.5}
                />
              </button>

              {mobileCatsOpen && (
                <div className="space-y-4 pb-3 pt-1">
                  {MEGA_MENU_GROUPS.map((group) => (
                    <div key={group.heading}>
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6B7280]">
                        {group.heading}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() => handleCategoryPick(item)}
                            className={`rounded-full border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                              activeCategory === item
                                ? 'border-[#111111] bg-[#111111] text-white'
                                : 'border-neutral-200 bg-[#F5F5F5] text-[#111111]'
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTracking();
              }}
              className="py-2.5 text-left text-[#6B7280]"
            >
              Order Tracking
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="py-2.5 text-left text-[#6B7280]"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
