import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Zap,
} from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useReviews } from '../../context/ReviewContext';
import { useToast } from '../../context/ToastContext';
import {
  calculateDiscountPercentage,
  formatDate,
  formatPrice,
} from '../../utils/helpers';
import { validateReviewForm } from '../../utils/validators';
import StarRating from '../../components/common/StarRating';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products } = useProducts();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { getProductReviews, addReview } = useReviews();
  const { showToast } = useToast();

  const product = products.find((p) => p.id === id);

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectionError, setSelectionError] = useState('');

  // Review form state
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewErrors, setReviewErrors] = useState({});

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedImageIdx(0);
    setQuantity(1);
    setSelectionError('');
    if (product) {
      setSelectedSize(product.sizes?.length === 1 ? product.sizes[0] : '');
      setSelectedColor(product.colors?.length === 1 ? product.colors[0] : '');
    }
  }, [id, product?.id]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-3xl text-[#242321]">Product Not Found</h1>
        <p className="mt-3 text-sm text-[#242321]/70">
          This piece may have been removed from our collection.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 bg-[#242321] text-white px-6 py-3 rounded-sm text-xs uppercase tracking-widest"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Storefront
        </Link>
      </div>
    );
  }

  const images =
    product.images?.length > 0
      ? product.images
      : ['https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80'];
  const discountPct = calculateDiscountPercentage(
    product.originalPrice,
    product.sellingPrice
  );
  const wishlisted = isWishlisted(product.id);
  const productReviews = getProductReviews(product.id);

  const validateSelections = () => {
    if (product.sizes?.length > 0 && !selectedSize) {
      setSelectionError('Please select a size before continuing.');
      return false;
    }
    if (product.colors?.length > 0 && !selectedColor) {
      setSelectionError('Please select a colour before continuing.');
      return false;
    }
    setSelectionError('');
    return true;
  };

  const handleAddToCart = () => {
    if (!product.available) return;
    if (!validateSelections()) return;
    addToCart(product, selectedSize, selectedColor, quantity);
    showToast(`Added ${quantity} × "${product.name}" to your bag`);
  };

  const handleBuyNow = () => {
    if (!product.available) return;
    if (!validateSelections()) return;
    addToCart(product, selectedSize, selectedColor, quantity);
    navigate('/checkout');
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    const errs = validateReviewForm({
      customerName: reviewName,
      rating: reviewRating,
      comment: reviewComment,
    });
    setReviewErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const res = addReview({
      productId: product.id,
      customerName: reviewName,
      rating: reviewRating,
      comment: reviewComment,
    });

    if (res.ok) {
      showToast('Thank you! Your review has been published.');
      setReviewName('');
      setReviewRating(5);
      setReviewComment('');
    } else {
      showToast(res.error || 'Could not save review.', 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#242321]/70 hover:text-[#242321] mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Collection
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-[3/4] bg-white border border-[#E8DED0] rounded-sm overflow-hidden">
            <img
              src={images[selectedImageIdx] || images[0]}
              alt={product.name}
              className={`w-full h-full object-cover ${
                !product.available ? 'opacity-70 grayscale-[20%]' : ''
              }`}
            />
            {!product.available && (
              <div className="absolute inset-0 bg-[#242321]/25 flex items-center justify-center">
                <span className="bg-white/95 text-[#242321] px-5 py-2 text-xs font-semibold tracking-[0.2em] uppercase rounded-sm">
                  Currently Unavailable
                </span>
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`w-20 h-24 rounded-sm overflow-hidden border-2 shrink-0 cursor-pointer transition-all ${
                    selectedImageIdx === idx
                      ? 'border-[#242321]'
                      : 'border-[#E8DED0] opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Info */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#9A8065] font-semibold">
              {product.category}
            </span>
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-sm ${
                product.available
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}
            >
              {product.available ? 'Available' : 'Unavailable'}
            </span>
          </div>

          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#242321]">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-3">
            <StarRating rating={product.rating} size="md" />
            <span className="text-sm text-[#242321]/70">
              {product.rating} &middot; {productReviews.length}{' '}
              {productReviews.length === 1 ? 'review' : 'reviews'}
            </span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-2xl sm:text-3xl font-semibold text-[#242321]">
              {formatPrice(product.sellingPrice)}
            </span>
            {product.originalPrice > product.sellingPrice && (
              <>
                <span className="text-base text-[#242321]/45 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="text-xs font-semibold text-[#9A8065] bg-[#E8DED0]/60 px-2 py-0.5 rounded-sm">
                  Save {discountPct}%
                </span>
              </>
            )}
          </div>

          <p className="mt-6 text-sm sm:text-base text-[#242321]/80 leading-relaxed">
            {product.description}
          </p>

          {/* Size Selection */}
          {product.sizes?.length > 0 && (
            <div className="mt-7">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#242321]">
                  Select Size
                </span>
                {selectedSize && (
                  <span className="text-xs text-[#9A8065] font-medium">
                    Selected: {selectedSize}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => {
                        setSelectedSize(size);
                        setSelectionError('');
                      }}
                      className={`min-w-[48px] px-4 py-2 text-sm font-medium rounded-sm border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#242321] text-white border-[#242321]'
                          : 'bg-white text-[#242321] border-[#E8DED0] hover:border-[#9A8065]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Color Selection */}
          {product.colors?.length > 0 && (
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#242321]">
                  Select Colour
                </span>
                {selectedColor && (
                  <span className="text-xs text-[#9A8065] font-medium">
                    Selected: {selectedColor}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((color) => {
                  const active = selectedColor === color;
                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => {
                        setSelectedColor(color);
                        setSelectionError('');
                      }}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-sm border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#242321] text-white border-[#242321]'
                          : 'bg-white text-[#242321] border-[#E8DED0] hover:border-[#9A8065]'
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5" />}
                      {color}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          <div className="mt-6">
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#242321] mb-2.5">
              Quantity
            </span>
            <div className="inline-flex items-center border border-[#E8DED0] bg-white rounded-sm">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2.5 hover:bg-[#F8F5F0] text-[#242321] cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-5 text-sm font-semibold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                className="p-2.5 hover:bg-[#F8F5F0] text-[#242321] cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {selectionError && (
            <p className="mt-4 text-sm text-red-600 font-medium">{selectionError}</p>
          )}

          {!product.available && (
            <div className="mt-5 p-3.5 bg-red-50 border border-red-200 rounded-sm text-sm text-red-700">
              This item is currently marked <strong>Unavailable</strong> by the store owner and cannot be purchased right now.
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              disabled={!product.available}
              onClick={handleAddToCart}
              className={`flex-1 py-3.5 px-6 rounded-sm text-xs font-semibold tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 transition-colors ${
                product.available
                  ? 'bg-[#242321] text-white hover:bg-[#242321]/90 cursor-pointer'
                  : 'bg-[#E8DED0] text-[#242321]/40 cursor-not-allowed'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </button>

            <button
              type="button"
              disabled={!product.available}
              onClick={handleBuyNow}
              className={`flex-1 py-3.5 px-6 rounded-sm text-xs font-semibold tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 transition-colors ${
                product.available
                  ? 'bg-[#9A8065] text-white hover:bg-[#846C54] cursor-pointer'
                  : 'bg-[#E8DED0]/60 text-[#242321]/40 cursor-not-allowed'
              }`}
            >
              <Zap className="w-4 h-4" />
              Buy Now
            </button>

            <button
              type="button"
              onClick={() => {
                const added = toggleWishlist(product.id);
                showToast(
                  added ? 'Saved to wishlist' : 'Removed from wishlist',
                  'info'
                );
              }}
              aria-label="Toggle wishlist"
              className="px-4 py-3.5 border border-[#E8DED0] bg-white hover:border-[#9A8065] rounded-sm inline-flex items-center justify-center cursor-pointer"
            >
              <Heart
                className={`w-5 h-5 ${
                  wishlisted ? 'fill-[#9A8065] text-[#9A8065]' : 'text-[#242321]'
                }`}
              />
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E8DED0] flex items-center gap-3 text-xs text-[#242321]/70">
            <ShieldCheck className="w-4 h-4 text-[#9A8065] shrink-0" />
            <span>
              Authentic boutique quality &middot; Hand-checked prior to dispatch
            </span>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section className="mt-16 pt-12 border-t border-[#E8DED0]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Review List */}
          <div className="lg:col-span-7">
            <h2 className="font-serif text-2xl font-medium text-[#242321]">
              Customer Reviews ({productReviews.length})
            </h2>
            {productReviews.length === 0 ? (
              <p className="mt-4 text-sm text-[#242321]/65 bg-white border border-[#E8DED0] rounded-sm p-6">
                No reviews yet for this piece. Be the first to share your experience.
              </p>
            ) : (
              <div className="mt-6 space-y-4">
                {productReviews.map((rev) => (
                  <div
                    key={rev.reviewId}
                    className="bg-white border border-[#E8DED0] rounded-sm p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="font-medium text-sm text-[#242321]">
                          {rev.customerName}
                        </span>
                        {rev.isDemo ? (
                          <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#E8DED0]/60 text-[#242321]/70 rounded-sm">
                            Sample Review
                          </span>
                        ) : (
                          <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-sm">
                            Customer Review
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-[#242321]/50">
                        {formatDate(rev.createdAt)}
                      </span>
                    </div>
                    <div className="mt-2">
                      <StarRating rating={rev.rating} size="sm" />
                    </div>
                    <p className="mt-2.5 text-sm text-[#242321]/80 leading-relaxed">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Write a Review Form */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleReviewSubmit}
              className="bg-white border border-[#E8DED0] rounded-sm p-6"
            >
              <h3 className="font-serif text-xl font-medium text-[#242321]">
                Write a Review
              </h3>
              <p className="mt-1 text-xs text-[#242321]/60">
                Share how this garment fits and feels.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#242321]/80 mb-1.5">
                    Your Rating
                  </label>
                  <StarRating
                    rating={reviewRating}
                    size="lg"
                    interactive
                    onChange={setReviewRating}
                  />
                  {reviewErrors.rating && (
                    <p className="mt-1 text-xs text-red-600">{reviewErrors.rating}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="review-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#242321]/80 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="e.g. Aditi Verma"
                    className="w-full border border-[#E8DED0] rounded-sm px-3.5 py-2 text-sm focus:outline-none focus:border-[#9A8065]"
                  />
                  {reviewErrors.customerName && (
                    <p className="mt-1 text-xs text-red-600">
                      {reviewErrors.customerName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="review-comment"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#242321]/80 mb-1.5"
                  >
                    Your Review
                  </label>
                  <textarea
                    id="review-comment"
                    rows={4}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Tell us about the fabric, fit, and finish..."
                    className="w-full border border-[#E8DED0] rounded-sm px-3.5 py-2 text-sm focus:outline-none focus:border-[#9A8065]"
                  />
                  {reviewErrors.comment && (
                    <p className="mt-1 text-xs text-red-600">{reviewErrors.comment}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#242321] text-white hover:bg-[#9A8065] py-3 rounded-sm text-xs font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

