import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/helpers';

export default function CartPage() {
  const { cartItems, totals, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-white border border-[#E8DED0] flex items-center justify-center mx-auto">
          <ShoppingBag className="w-7 h-7 text-[#9A8065]" />
        </div>
        <h1 className="mt-6 font-serif text-3xl font-medium text-[#242321]">
          Your Shopping Bag is Empty
        </h1>
        <p className="mt-2 text-sm text-[#242321]/65 max-w-md mx-auto">
          Explore our curated collections to find timeless pieces for your wardrobe.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 bg-[#242321] text-white hover:bg-[#9A8065] px-7 py-3.5 rounded-sm text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
        >
          Continue Shopping
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#242321]">
        Shopping Bag
      </h1>
      <p className="mt-1 text-sm text-[#242321]/65">
        {totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'} in your bag
      </p>

      {totals.hasUnavailableItems && (
        <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-sm flex items-start gap-3 text-sm text-red-800">
          <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <strong>Action Required:</strong> One or more items in your bag are currently marked unavailable by the store. Please remove unavailable items before proceeding to checkout.
          </div>
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-8 space-y-4">
          {cartItems.map((entry) => {
            const { product, quantity, selectedSize, selectedColor } = entry;
            const image = product.images?.[0] || '';
            return (
              <div
                key={`${product.id}-${selectedSize}-${selectedColor}`}
                className="bg-white border border-[#E8DED0] rounded-sm p-4 sm:p-5 flex gap-4 sm:gap-6"
              >
                <Link
                  to={`/product/${product.id}`}
                  className="w-24 sm:w-28 aspect-[3/4] bg-[#F8F5F0] rounded-sm overflow-hidden shrink-0"
                >
                  <img
                    src={image}
                    alt={product.name}
                    className={`w-full h-full object-cover ${
                      !product.available ? 'opacity-60 grayscale-[30%]' : ''
                    }`}
                  />
                </Link>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-[#9A8065] font-medium">
                          {product.category}
                        </span>
                        <Link
                          to={`/product/${product.id}`}
                          className="block font-serif text-base sm:text-lg font-medium text-[#242321] hover:text-[#9A8065]"
                        >
                          {product.name}
                        </Link>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(product.id, selectedSize, selectedColor)
                        }
                        className="text-[#242321]/45 hover:text-red-600 p-1 transition-colors cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex flex-wrap gap-3 text-xs text-[#242321]/70">
                      <span>
                        Size: <strong className="text-[#242321]">{selectedSize}</strong>
                      </span>
                      <span>
                        Colour: <strong className="text-[#242321]">{selectedColor}</strong>
                      </span>
                      {!product.available && (
                        <span className="text-red-600 font-semibold">
                          Unavailable
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="inline-flex items-center border border-[#E8DED0] rounded-sm">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(product.id, selectedSize, selectedColor, -1)
                        }
                        className="p-2 hover:bg-[#F8F5F0] cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-4 text-sm font-medium">{quantity}</span>
                      <button
                        type="button"
                        disabled={!product.available}
                        onClick={() =>
                          updateQuantity(product.id, selectedSize, selectedColor, 1)
                        }
                        className="p-2 hover:bg-[#F8F5F0] disabled:opacity-40 cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-base font-semibold text-[#242321]">
                        {formatPrice(product.sellingPrice * quantity)}
                      </span>
                      {product.originalPrice > product.sellingPrice && (
                        <span className="block text-xs text-[#242321]/45 line-through">
                          {formatPrice(product.originalPrice * quantity)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="lg:col-span-4">
          <div className="bg-white border border-[#E8DED0] rounded-sm p-6 sticky top-24">
            <h2 className="font-serif text-xl font-medium text-[#242321] pb-4 border-b border-[#E8DED0]">
              Order Summary
            </h2>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between text-[#242321]/80">
                <span>Subtotal (MRP)</span>
                <span>{formatPrice(totals.subtotal)}</span>
              </div>
              <div className="flex justify-between text-emerald-700">
                <span>Boutique Discount</span>
                <span>− {formatPrice(totals.discount)}</span>
              </div>
              <div className="flex justify-between text-[#242321]/80">
                <span>Delivery</span>
                <span className="text-emerald-700 font-medium">Complimentary</span>
              </div>
              <div className="pt-3 border-t border-[#E8DED0] flex justify-between text-base font-semibold text-[#242321]">
                <span>Final Amount</span>
                <span>{formatPrice(totals.total)}</span>
              </div>
            </div>

            <button
              type="button"
              disabled={totals.hasUnavailableItems}
              onClick={() => navigate('/checkout')}
              className={`mt-6 w-full py-3.5 rounded-sm text-xs font-semibold uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-colors ${
                totals.hasUnavailableItems
                  ? 'bg-[#E8DED0] text-[#242321]/45 cursor-not-allowed'
                  : 'bg-[#242321] text-white hover:bg-[#9A8065] cursor-pointer'
              }`}
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </button>

            <Link
              to="/"
              className="mt-3 block text-center text-xs text-[#242321]/70 hover:text-[#242321] underline py-2"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

