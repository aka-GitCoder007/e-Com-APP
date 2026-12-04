import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Heart,
  Menu,
  Package,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import StoreLogo from '../components/common/StoreLogo';
import { STORE_CONFIG } from '../data/storeConfig';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useProducts } from '../context/ProductContext';
import BrandIntro from '../components/storefront/BrandIntro';

export default function StoreLayout() {
  const { totals } = useCart();
  const { wishlistIds } = useWishlist();
  const { categories } = useProducts();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');

  const activeCategories = categories.filter((c) => c.active);

  const handleHomeClick = (e) => {
    e.preventDefault();
    setSearchInput('');
    setCategoriesOpen(false);
    setMobileMenuOpen(false);
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchChange = (value) => {
    setSearchInput(value);
    if (location.pathname === '/') {
      const q = value.trim();
      if (q) {
        navigate(`/?search=${encodeURIComponent(q)}#catalogue`, { replace: true });
      } else {
        navigate('/#catalogue', { replace: true });
      }
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchInput.trim();
    if (q) {
      navigate(`/?search=${encodeURIComponent(q)}#catalogue`);
    } else {
      navigate('/#catalogue');
    }
    setMobileMenuOpen(false);
  };

  const handleCategoryClick = (categoryName) => {
    setCategoriesOpen(false);
    setMobileMenuOpen(false);
    setSearchInput('');
    navigate(`/?category=${encodeURIComponent(categoryName)}#catalogue`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5F0] text-[#242321]">
      <BrandIntro />

      {/* Top subtle announcement bar */}
      <div className="bg-[#242321] text-[#F8F5F0] text-[11px] tracking-[0.2em] uppercase text-center py-2 px-4">
        Complimentary Boutique Packaging &amp; Express Delivery Available
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#F8F5F0]/95 backdrop-blur-md border-b border-[#E8DED0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
            {/* Left: Mobile menu button + Logo */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-1.5 -ml-1 text-[#242321] hover:text-[#9A8065] shrink-0"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <Link to="/" onClick={handleHomeClick} aria-label="Home" className="shrink-0">
                <StoreLogo size="md" />
              </Link>
            </div>

            {/* Center: Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
              <Link
                to="/"
                onClick={handleHomeClick}
                className={`transition-colors hover:text-[#9A8065] ${
                  location.pathname === '/' ? 'text-[#242321]' : 'text-[#242321]/75'
                }`}
              >
                Home
              </Link>

              <div
                className="relative"
                onMouseEnter={() => setCategoriesOpen(true)}
                onMouseLeave={() => setCategoriesOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setCategoriesOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-[#242321]/80 hover:text-[#9A8065] transition-colors py-2 cursor-pointer"
                >
                  Categories
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                <AnimatePresence>
                  {categoriesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 top-full w-56 bg-white border border-[#E8DED0] rounded-sm shadow-xl py-2 z-50"
                    >
                      <button
                        type="button"
                        onClick={() => handleCategoryClick('All')}
                        className="w-full text-left px-4 py-2 text-xs uppercase tracking-wider font-semibold text-[#9A8065] hover:bg-[#F8F5F0] cursor-pointer"
                      >
                        All Collections
                      </button>
                      <div className="my-1 border-t border-[#E8DED0]/60" />
                      {activeCategories.map((cat) => (
                        <button
                          key={cat.categoryId}
                          type="button"
                          onClick={() => handleCategoryClick(cat.name)}
                          className="w-full text-left px-4 py-2 text-sm text-[#242321] hover:bg-[#F8F5F0] hover:text-[#9A8065] transition-colors cursor-pointer"
                        >
                          {cat.name}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/orders"
                className={`transition-colors hover:text-[#9A8065] ${
                  location.pathname === '/orders' ? 'text-[#9A8065]' : 'text-[#242321]/80'
                }`}
              >
                My Orders
              </Link>
            </nav>

            {/* Right: Search + Actions */}
            <div className="flex items-center gap-1 sm:gap-3 shrink-0">
              <form
                onSubmit={handleSearchSubmit}
                className="hidden md:flex items-center relative w-56 lg:w-64"
              >
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search clothing..."
                  aria-label="Search products"
                  className="w-full bg-white border border-[#E8DED0] rounded-sm pl-3 pr-14 py-1.5 text-sm placeholder:text-[#242321]/40 focus:outline-none focus:border-[#9A8065]"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={() => handleSearchChange('')}
                    className="absolute right-8 text-[#242321]/45 hover:text-[#242321] p-1 cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="submit"
                  className="absolute right-1.5 p-1 text-[#242321]/70 hover:text-[#9A8065] cursor-pointer"
                  aria-label="Submit search"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>

              <Link
                to="/orders"
                className="p-2 text-[#242321] hover:text-[#9A8065] transition-colors hidden sm:inline-flex"
                title="My Orders"
                aria-label="My Orders"
              >
                <Package className="w-5 h-5" />
              </Link>

              <Link
                to="/wishlist"
                className="relative p-2 text-[#242321] hover:text-[#9A8065] transition-colors"
                title="Wishlist"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlistIds.length > 0 && (
                  <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#9A8065] text-white text-[10px] font-semibold flex items-center justify-center">
                    {wishlistIds.length}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                className="relative p-2 text-[#242321] hover:text-[#9A8065] transition-colors"
                title="Shopping Cart"
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {totals.itemCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#242321] text-white text-[10px] font-semibold flex items-center justify-center">
                    {totals.itemCount}
                  </span>
                )}
              </Link>

              <Link
                to="/admin"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm border border-[#E8DED0] bg-white hover:border-[#9A8065] text-xs font-medium text-[#242321] transition-colors"
                title="Store Owner Dashboard"
              >
                <User className="w-3.5 h-3.5 text-[#9A8065]" />
                <span className="hidden sm:inline">Owner</span>
              </Link>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <form onSubmit={handleSearchSubmit} className="md:hidden pb-3">
            <div className="relative flex items-center">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search shirts, dresses, ethnic wear..."
                aria-label="Search products"
                className="w-full bg-white border border-[#E8DED0] rounded-sm pl-3.5 pr-16 py-2 text-sm placeholder:text-[#242321]/40 focus:outline-none focus:border-[#9A8065]"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => handleSearchChange('')}
                  className="absolute right-9 text-[#242321]/45 hover:text-[#242321] p-1"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                className="absolute right-2 p-1 text-[#242321]/70 hover:text-[#9A8065]"
                aria-label="Submit search"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#242321]/45 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="relative z-10 w-80 max-w-[85vw] bg-[#F8F5F0] h-full shadow-2xl flex flex-col overflow-y-auto"
            >
              <div className="p-5 border-b border-[#E8DED0] flex items-center justify-between">
                <StoreLogo size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-[#242321]"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5 flex flex-col gap-1">
                <Link
                  to="/"
                  onClick={handleHomeClick}
                  className="py-2.5 text-sm font-medium border-b border-[#E8DED0]/60"
                >
                  Home
                </Link>
                <Link
                  to="/orders"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 text-sm font-medium border-b border-[#E8DED0]/60"
                >
                  My Orders
                </Link>
                <Link
                  to="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 text-sm font-medium border-b border-[#E8DED0]/60"
                >
                  Wishlist ({wishlistIds.length})
                </Link>
                <Link
                  to="/cart"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 text-sm font-medium border-b border-[#E8DED0]/60"
                >
                  Shopping Bag ({totals.itemCount})
                </Link>
                <Link
                  to="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 text-sm font-medium text-[#9A8065] border-b border-[#E8DED0]/60"
                >
                  Store Owner Dashboard
                </Link>

                <p className="mt-5 mb-2 text-xs uppercase tracking-widest text-[#9A8065] font-semibold">
                  Categories
                </p>
                <button
                  type="button"
                  onClick={() => handleCategoryClick('All')}
                  className="text-left py-2 text-sm hover:text-[#9A8065]"
                >
                  All Collections
                </button>
                {activeCategories.map((cat) => (
                  <button
                    key={cat.categoryId}
                    type="button"
                    onClick={() => handleCategoryClick(cat.name)}
                    className="text-left py-2 text-sm text-[#242321]/80 hover:text-[#9A8065]"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#242321] text-[#F8F5F0] mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <StoreLogo light size="md" />
              <p className="mt-4 text-sm text-[#F8F5F0]/70 leading-relaxed">
                Curated garments crafted for enduring style. Visit our flagship boutique or shop online with confidence.
              </p>
            </div>

            <div>
              <h4 className="font-serif text-base font-medium tracking-wide text-white mb-4">
                Boutique Address
              </h4>
              <p className="text-sm text-[#F8F5F0]/75 leading-relaxed">
                {STORE_CONFIG.contact.address}
              </p>
              <p className="mt-2 text-xs text-[#9A8065]">
                {STORE_CONFIG.contact.hours}
              </p>
            </div>

            <div>
              <h4 className="font-serif text-base font-medium tracking-wide text-white mb-4">
                Customer Support
              </h4>
              <p className="text-sm text-[#F8F5F0]/75">
                Phone: {STORE_CONFIG.contact.phone}
              </p>
              <p className="text-sm text-[#F8F5F0]/75 mt-1">
                Email: {STORE_CONFIG.contact.email}
              </p>
              <p className="text-xs text-[#F8F5F0]/55 mt-3">
                Easy 7-day in-store exchange on all unworn garments.
              </p>
            </div>

            <div>
              <h4 className="font-serif text-base font-medium tracking-wide text-white mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2 text-sm text-[#F8F5F0]/75">
                <li>
                  <Link to="/" className="hover:text-white transition-colors">
                    Shop All
                  </Link>
                </li>
                <li>
                  <Link to="/orders" className="hover:text-white transition-colors">
                    My Orders
                  </Link>
                </li>
                <li>
                  <Link to="/wishlist" className="hover:text-white transition-colors">
                    Saved Wishlist
                  </Link>
                </li>
                <li>
                  <Link to="/cart" className="hover:text-white transition-colors">
                    Shopping Bag
                  </Link>
                </li>
                <li>
                  <Link to="/admin" className="hover:text-[#9A8065] transition-colors">
                    Store Owner Login
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8F5F0]/55">
            <p>
              &copy; {new Date().getFullYear()} {STORE_CONFIG.storeName}. All rights reserved.
            </p>
            <p>
              Single-Store Boutique Demonstration &middot; Local Browser Storage
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

