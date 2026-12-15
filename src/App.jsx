import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import AnnouncementBar from './components/AnnouncementBar';
import HeroBanner from './components/HeroBanner';
import CategoryBento from './components/CategoryBento';
import ProductGrid from './components/ProductGrid';
import QuickViewModal from './components/QuickViewModal';
import CartDrawer from './components/CartDrawer';
import SearchDrawer from './components/SearchDrawer';
import AccountModal from './components/AccountModal';
import OrderTrackingModal from './components/OrderTrackingModal';
import ContactModal from './components/ContactModal';
import Footer from './components/Footer';
import { PRODUCTS, getProductSizes } from './data/catalog';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const [cartItems, setCartItems] = useState([
    { product: PRODUCTS[0], size: 'L', quantity: 1 },
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [trackingOpen, setTrackingOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [quickViewState, setQuickViewState] = useState({ product: null, size: 'M' });
  const [recentOrderId, setRecentOrderId] = useState(null);

  const hasOpenOverlay =
    Boolean(quickViewState.product) ||
    cartOpen ||
    searchOpen ||
    accountOpen ||
    trackingOpen ||
    contactOpen;

  useEffect(() => {
    if (!hasOpenOverlay) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [hasOpenOverlay]);

  const scrollToCatalog = () => {
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategory = (category) => {
    setSearchQuery('');
    setActiveCategory(category);
    setTimeout(scrollToCatalog, 50);
  };

  const handleNavigateHome = () => {
    setActiveCategory('ALL');
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateAllProducts = () => {
    setActiveCategory('ALL');
    setSearchQuery('');
    scrollToCatalog();
  };

  const handleAddToCart = (product, size, quantity = 1) => {
    const sizes = getProductSizes(product);
    const resolvedSize = size && sizes.includes(size) ? size : sizes[0];

    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.size === resolvedSize
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { product, size: resolvedSize, quantity }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (productId, size, nextQty) => {
    if (nextQty <= 0) {
      handleRemoveItem(productId, size);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.size === size
          ? { ...item, quantity: nextQty }
          : item
      )
    );
  };

  const handleRemoveItem = (productId, size) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size))
    );
  };

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (activeCategory !== 'ALL') {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.colorway.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      {/* 1. Sticky 36px Dark Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Main Header */}
      <Header
        cartCount={totalCartCount}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        onNavigateHome={handleNavigateHome}
        onNavigateAllProducts={handleNavigateAllProducts}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onOpenTracking={() => setTrackingOpen(true)}
        onOpenContact={() => setContactOpen(true)}
      />

      {/* Main Content */}
      <main>
        {/* 3. Full-Bleed Architectural Hero */}
        <HeroBanner
          onShopBottoms={() => handleSelectCategory('BOTTOMS')}
          onExploreDrop={handleNavigateAllProducts}
        />

        {/* 4. Asymmetric "Shop by category" Bento Grid */}
        <CategoryBento
          onSelectCategory={handleSelectCategory}
          onViewAll={handleNavigateAllProducts}
        />

        {/* 5. Filterable Product Grid */}
        <ProductGrid
          products={filteredProducts}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          sortBy={sortBy}
          onSelectCategory={handleSelectCategory}
          onSortChange={setSortBy}
          onResetFilters={() => {
            setActiveCategory('ALL');
            setSearchQuery('');
          }}
          onAddToCart={handleAddToCart}
          onQuickView={(product, size) => setQuickViewState({ product, size })}
        />
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenTracking={() => setTrackingOpen(true)}
        onOpenContact={() => setContactOpen(true)}
      />

      {/* Modals & Drawers */}
      <QuickViewModal
        product={quickViewState.product}
        initialSize={quickViewState.size}
        onClose={() => setQuickViewState({ product: null, size: 'M' })}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
        onOrderCreated={(orderId) => setRecentOrderId(orderId)}
      />

      <SearchDrawer
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectQuery={(q) => {
          setActiveCategory('ALL');
          setSearchQuery(q);
          setTimeout(scrollToCatalog, 50);
        }}
        onQuickView={(product, size) => setQuickViewState({ product, size })}
        onSelectCategory={handleSelectCategory}
      />

      <AccountModal
        isOpen={accountOpen}
        onClose={() => setAccountOpen(false)}
        recentOrderId={recentOrderId}
      />

      <OrderTrackingModal
        isOpen={trackingOpen}
        onClose={() => setTrackingOpen(false)}
        recentOrderId={recentOrderId}
      />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
