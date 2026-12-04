import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { calculateDiscountPercentage, formatPrice } from '../../utils/helpers';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import StarRating from '../common/StarRating';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const wishlisted = isWishlisted(product.id);
  const discountPct = calculateDiscountPercentage(
    product.originalPrice,
    product.sellingPrice
  );
  const imageUrl = product.images?.[0] || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80';

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.available) return;
    const defaultSize = product.sizes?.[0] || 'Standard';
    const defaultColor = product.colors?.[0] || 'Default';
    addToCart(product, defaultSize, defaultColor, 1);
    showToast(`Added "${product.name}" to your bag`);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product.id);
    showToast(
      added ? 'Saved to your wishlist' : 'Removed from your wishlist',
      'info'
    );
  };

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25 }}
      className="group bg-white border border-[#E8DED0]/80 rounded-sm overflow-hidden flex flex-col shadow-[0_2px_10px_rgba(36,35,33,0.03)] hover:shadow-[0_10px_25px_rgba(36,35,33,0.07)] transition-shadow"
    >
      <Link to={`/product/${product.id}`} className="relative block aspect-[3/4] overflow-hidden bg-[#F8F5F0]">
        <img
          src={imageUrl}
          alt={product.name}
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            !product.available ? 'opacity-65 grayscale-[25%]' : ''
          }`}
        />

        {/* Discount badge */}
        {discountPct > 0 && product.available && (
          <span className="absolute top-2.5 left-2.5 bg-[#242321] text-[#F8F5F0] text-[10px] font-medium tracking-wider uppercase px-2 py-1 rounded-sm">
            {discountPct}% OFF
          </span>
        )}

        {/* Unavailable badge */}
        {!product.available && (
          <div className="absolute inset-0 bg-[#242321]/25 flex items-center justify-center">
            <span className="bg-white/95 text-[#242321] text-xs font-medium tracking-widest uppercase px-3 py-1.5 rounded-sm shadow-sm">
              Unavailable
            </span>
          </div>
        )}

        {/* Wishlist button */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              wishlisted ? 'fill-[#9A8065] text-[#9A8065]' : 'text-[#242321]'
            }`}
          />
        </button>
      </Link>

      <div className="p-3.5 sm:p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[11px] uppercase tracking-wider text-[#9A8065] font-medium truncate">
            {product.category}
          </span>
          <span
            className={`text-[10px] font-medium px-1.5 py-0.5 rounded-sm shrink-0 ${
              product.available
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-red-50 text-red-700'
            }`}
          >
            {product.available ? 'Available' : 'Unavailable'}
          </span>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="font-serif text-sm sm:text-base font-medium text-[#242321] hover:text-[#9A8065] transition-colors line-clamp-1"
        >
          {product.name}
        </Link>

        <div className="flex items-center gap-1.5 mt-1.5">
          <StarRating rating={product.rating} size="sm" />
          <span className="text-xs text-[#242321]/60">({product.rating})</span>
        </div>

        <div className="mt-2.5 flex items-baseline gap-2 flex-wrap">
          <span className="text-sm sm:text-base font-semibold text-[#242321]">
            {formatPrice(product.sellingPrice)}
          </span>
          {product.originalPrice > product.sellingPrice && (
            <span className="text-xs text-[#242321]/45 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        <button
          type="button"
          disabled={!product.available}
          onClick={handleAddToCart}
          className={`mt-3.5 w-full py-2 px-3 rounded-sm text-xs font-medium tracking-wider uppercase flex items-center justify-center gap-2 transition-colors ${
            product.available
              ? 'bg-[#242321] text-[#F8F5F0] hover:bg-[#9A8065] cursor-pointer'
              : 'bg-[#E8DED0]/60 text-[#242321]/40 cursor-not-allowed'
          }`}
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          {product.available ? 'Add to Cart' : 'Unavailable'}
        </button>
      </div>
    </motion.div>
  );
}

