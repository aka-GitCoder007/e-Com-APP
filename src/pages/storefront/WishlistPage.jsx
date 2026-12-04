import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useProducts } from '../../context/ProductContext';
import ProductCard from '../../components/product/ProductCard';

export default function WishlistPage() {
  const { wishlistIds } = useWishlist();
  const { products } = useProducts();

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#242321]">
        Saved Wishlist
      </h1>
      <p className="mt-1 text-sm text-[#242321]/65">
        {savedProducts.length} {savedProducts.length === 1 ? 'piece' : 'pieces'} saved
      </p>

      {savedProducts.length === 0 ? (
        <div className="mt-10 bg-white border border-[#E8DED0] rounded-sm p-12 text-center">
          <div className="w-14 h-14 rounded-full bg-[#F8F5F0] flex items-center justify-center mx-auto">
            <Heart className="w-6 h-6 text-[#9A8065]" />
          </div>
          <h2 className="mt-4 font-serif text-2xl text-[#242321]">
            Your wishlist is empty
          </h2>
          <p className="mt-2 text-sm text-[#242321]/65">
            Tap the heart icon on any piece you love to save it here.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 bg-[#242321] text-white hover:bg-[#9A8065] px-6 py-3 rounded-sm text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
          >
            Explore Collection <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

