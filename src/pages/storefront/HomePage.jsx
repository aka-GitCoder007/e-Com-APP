import { useEffect, useMemo, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { STORE_CONFIG } from '../../data/storeConfig';
import { useProducts } from '../../context/ProductContext';
import ProductCard from '../../components/product/ProductCard';
import FilterPanel from '../../components/storefront/FilterPanel';

export default function HomePage() {
  const { products, categories } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  const initialCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [priceRange, setPriceRange] = useState('all');
  const [minRating, setMinRating] = useState(0);
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync URL query params and scroll to catalogue when navigating from Header search, category dropdown, or Home
  useEffect(() => {
    const catParam = searchParams.get('category');
    const searchParam = searchParams.get('search');

    if (catParam !== null) {
      setSelectedCategory(catParam);
      if (searchParam === null) setSearchQuery('');
    }
    if (searchParam !== null) {
      setSelectedCategory('All');
      setSearchQuery(searchParam);
    }

    if (catParam === null && searchParam === null && location.hash !== '#catalogue') {
      setSelectedCategory('All');
      setSearchQuery('');
      setPriceRange('all');
      setMinRating(0);
      setAvailabilityFilter('all');
    }

    if (catParam !== null || searchParam !== null || location.hash === '#catalogue') {
      setTimeout(() => {
        const el = document.getElementById('catalogue');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  }, [searchParams, location.hash]);

  const activeCategories = useMemo(
    () => categories.filter((c) => c.active),
    [categories]
  );

  const featuredProducts = useMemo(
    () => products.filter((p) => p.featured && p.available).slice(0, 4),
    [products]
  );

  const newArrivals = useMemo(
    () =>
      [...products]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 4),
    [products]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const result = products.filter((product) => {
      // Category filter
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }

      // Search filter (product name, category, description/type)
      if (q) {
        const matchName = product.name.toLowerCase().includes(q);
        const matchCat = product.category.toLowerCase().includes(q);
        const matchDesc = (product.description || '').toLowerCase().includes(q);
        if (!matchName && !matchCat && !matchDesc) return false;
      }

      // Price filter
      const price = Number(product.sellingPrice);
      if (priceRange === 'under-1500' && price >= 1500) return false;
      if (priceRange === '1500-3500' && (price < 1500 || price > 3500)) return false;
      if (priceRange === '3500-6000' && (price < 3500 || price > 6000)) return false;
      if (priceRange === 'above-6000' && price <= 6000) return false;

      // Rating filter
      if (minRating > 0 && Number(product.rating) < minRating) return false;

      // Availability filter
      if (availabilityFilter === 'available' && !product.available) return false;
      if (availabilityFilter === 'unavailable' && product.available) return false;

      return true;
    });

    return [...result].sort((a, b) => {
      if (sortBy === 'price-asc') return a.sellingPrice - b.sellingPrice;
      if (sortBy === 'price-desc') return b.sellingPrice - a.sellingPrice;
      if (sortBy === 'rating') return b.rating - a.rating;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [
    products,
    selectedCategory,
    searchQuery,
    priceRange,
    minRating,
    availabilityFilter,
    sortBy,
  ]);

  const handleSelectCategory = (categoryName) => {
    setSelectedCategory(categoryName);
    const el = document.getElementById('catalogue');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const resetAllFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setPriceRange('all');
    setMinRating(0);
    setAvailabilityFilter('all');
    setSortBy('newest');
    setSearchParams({});
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[70vh] sm:min-h-[78vh] flex items-center overflow-hidden bg-[#242321]">
        <img
          src={STORE_CONFIG.hero.image}
          alt={STORE_CONFIG.hero.headline}
          className="absolute inset-0 w-full h-full object-cover opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#242321]/85 via-[#242321]/50 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-xl text-white"
          >
            <span className="inline-block text-[11px] tracking-[0.3em] uppercase text-[#E8DED0] font-medium mb-4">
              {STORE_CONFIG.hero.badge}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.12] tracking-tight">
              {STORE_CONFIG.hero.headline}
            </h1>
            <p className="mt-5 text-sm sm:text-base text-white/85 leading-relaxed max-w-md">
              {STORE_CONFIG.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#catalogue"
                className="inline-flex items-center gap-2.5 bg-[#F8F5F0] text-[#242321] hover:bg-[#E8DED0] px-7 py-3.5 rounded-sm text-xs font-semibold tracking-[0.2em] uppercase transition-colors"
              >
                {STORE_CONFIG.hero.ctaText}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#categories"
                className="inline-flex items-center gap-2 border border-white/40 text-white hover:bg-white/10 px-6 py-3.5 rounded-sm text-xs font-medium tracking-[0.2em] uppercase transition-colors"
              >
                Browse Categories
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] tracking-[0.25em] uppercase text-[#9A8065] font-semibold">
              Curated Departments
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#242321] mt-1">
              Shop by Category
            </h2>
          </div>
          {selectedCategory !== 'All' && (
            <button
              type="button"
              onClick={() => handleSelectCategory('All')}
              className="text-xs font-medium text-[#9A8065] hover:text-[#242321] underline cursor-pointer"
            >
              View All
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
          {activeCategories.map((cat) => {
            const active = selectedCategory === cat.name;
            return (
              <button
                key={cat.categoryId}
                type="button"
                onClick={() => handleSelectCategory(cat.name)}
                className={`group relative aspect-[4/3] rounded-sm overflow-hidden text-left border transition-all cursor-pointer ${
                  active
                    ? 'border-[#9A8065] ring-2 ring-[#9A8065]/40'
                    : 'border-[#E8DED0] hover:border-[#9A8065]'
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#242321]/80 via-[#242321]/20 to-transparent" />
                <span className="absolute bottom-3 left-3 right-3 font-serif text-sm sm:text-base font-medium text-white">
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
          <div className="mb-8">
            <p className="text-[11px] tracking-[0.25em] uppercase text-[#9A8065] font-semibold">
              Atelier Edit
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#242321] mt-1">
              Featured Pieces
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
          <div className="mb-8">
            <p className="text-[11px] tracking-[0.25em] uppercase text-[#9A8065] font-semibold">
              Just Landed
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#242321] mt-1">
              New Arrivals
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Full Product Catalogue with Search, Filters & Sort */}
      <section id="catalogue" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E8DED0]">
          <div>
            <p className="text-[11px] tracking-[0.25em] uppercase text-[#9A8065] font-semibold">
              Complete Collection
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#242321] mt-1">
              {searchQuery.trim()
                ? `Search: "${searchQuery.trim()}"`
                : selectedCategory === 'All'
                ? 'All Products'
                : selectedCategory}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Inline Catalogue Search */}
            <div className="relative flex-1 sm:flex-initial sm:w-64">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value.trim()) {
                    setSelectedCategory('All');
                  }
                }}
                placeholder="Search any product..."
                aria-label="Search catalogue"
                className="w-full bg-white border border-[#E8DED0] rounded-sm pl-9 pr-8 py-2 text-sm focus:outline-none focus:border-[#9A8065]"
              />
              <Search className="w-4 h-4 text-[#242321]/50 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#242321]/50 hover:text-[#242321]"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Mobile Filter Trigger */}
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 bg-white border border-[#E8DED0] px-3.5 py-2 rounded-sm text-sm font-medium"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#9A8065]" />
              Filters
            </button>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="bg-white border border-[#E8DED0] rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[#9A8065]"
            >
              <option value="newest">Sort: Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="bg-white border border-[#E8DED0] rounded-sm p-5 sticky top-24">
              <FilterPanel
                categories={activeCategories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                priceRange={priceRange}
                onPriceRangeChange={setPriceRange}
                minRating={minRating}
                onMinRatingChange={setMinRating}
                availabilityFilter={availabilityFilter}
                onAvailabilityChange={setAvailabilityFilter}
                onReset={resetAllFilters}
              />
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            <div className="mb-4 flex items-center justify-between text-xs text-[#242321]/65">
              <span>
                Showing <strong>{filteredProducts.length}</strong>{' '}
                {filteredProducts.length === 1 ? 'item' : 'items'}
              </span>
              {(selectedCategory !== 'All' ||
                searchQuery ||
                priceRange !== 'all' ||
                minRating > 0 ||
                availabilityFilter !== 'all') && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="text-[#9A8065] hover:text-[#242321] underline cursor-pointer"
                >
                  Clear all filters
                </button>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-[#E8DED0] rounded-sm p-12 text-center">
                <p className="font-serif text-xl text-[#242321]">
                  No garments match your selection
                </p>
                <p className="mt-2 text-sm text-[#242321]/65">
                  Try adjusting your search keywords or clearing active filters.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-6 bg-[#242321] text-[#F8F5F0] px-6 py-2.5 rounded-sm text-xs uppercase tracking-widest font-medium hover:bg-[#9A8065] transition-colors cursor-pointer"
                >
                  Reset Search &amp; Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 bg-[#242321]/45 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="relative z-10 w-80 max-w-[85vw] bg-white h-full p-6 overflow-y-auto shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-serif text-lg font-medium">Refine</span>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Close filters"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <FilterPanel
                categories={activeCategories}
                selectedCategory={selectedCategory}
                onCategoryChange={(c) => {
                  setSelectedCategory(c);
                  setMobileFilterOpen(false);
                }}
                priceRange={priceRange}
                onPriceRangeChange={setPriceRange}
                minRating={minRating}
                onMinRatingChange={setMinRating}
                availabilityFilter={availabilityFilter}
                onAvailabilityChange={setAvailabilityFilter}
                onReset={() => {
                  resetAllFilters();
                  setMobileFilterOpen(false);
                }}
              />
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="mt-6 w-full bg-[#242321] text-white py-2.5 rounded-sm text-xs uppercase tracking-widest font-medium"
              >
                Apply Filters ({filteredProducts.length})
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

