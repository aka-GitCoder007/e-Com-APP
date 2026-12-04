import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Truck,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useOrders } from '../../context/OrderContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/helpers';
import { validateCheckoutForm } from '../../utils/validators';

export default function CheckoutPage() {
  const { cartItems, totals, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pinCode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [errors, setErrors] = useState({});
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (totals.hasUnavailableItems) {
      showToast('Please remove unavailable items from your cart first.', 'error');
      return;
    }

    const validationErrors = validateCheckoutForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      showToast('Please complete all required delivery details.', 'error');
      return;
    }

    const orderItems = cartItems.map((entry) => ({
      productId: entry.product.id,
      name: entry.product.name,
      image: entry.product.images?.[0] || '',
      quantity: entry.quantity,
      selectedSize: entry.selectedSize,
      selectedColor: entry.selectedColor,
      originalPrice: entry.product.originalPrice,
      sellingPrice: entry.product.sellingPrice,
    }));

    const res = placeOrder({
      customerDetails: form,
      items: orderItems,
      subtotal: totals.subtotal,
      discount: totals.discount,
      total: totals.total,
      paymentMethod,
    });

    if (res.ok) {
      clearCart();
      setConfirmedOrder(res.order);
      showToast('Order placed successfully!');
      window.scrollTo(0, 0);
    } else {
      showToast(res.error || 'Could not place order.', 'error');
    }
  };

  // Order Confirmation View
  if (confirmedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="bg-white border border-[#E8DED0] rounded-sm p-6 sm:p-10 shadow-sm">
          <div className="flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-emerald-700" />
            </div>
            <span className="mt-4 text-xs uppercase tracking-[0.25em] text-[#9A8065] font-semibold">
              Order Confirmed
            </span>
            <h1 className="mt-2 font-serif text-3xl font-medium text-[#242321]">
              Thank You, {confirmedOrder.customerDetails.fullName}
            </h1>
            <p className="mt-2 text-sm text-[#242321]/70">
              Your demonstration order has been recorded and is now visible in the store owner dashboard.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-[#F8F5F0] rounded-sm border border-[#E8DED0] text-sm">
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#242321]/60">
                Order ID
              </span>
              <strong className="text-[#242321]">{confirmedOrder.orderId}</strong>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#242321]/60">
                Total Amount
              </span>
              <strong className="text-[#242321]">
                {formatPrice(confirmedOrder.total)}
              </strong>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#242321]/60">
                Payment
              </span>
              <strong className="text-[#242321]">
                {confirmedOrder.paymentMethod}
              </strong>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#242321]/60">
                Status
              </span>
              <span className="inline-block px-2 py-0.5 text-xs font-semibold bg-amber-50 text-amber-800 rounded-sm">
                {confirmedOrder.orderStatus}
              </span>
            </div>
          </div>

          <div className="mt-6">
            <h2 className="font-serif text-lg font-medium text-[#242321] mb-3">
              Ordered Items
            </h2>
            <div className="divide-y divide-[#E8DED0] border border-[#E8DED0] rounded-sm">
              {confirmedOrder.items.map((item, idx) => (
                <div key={idx} className="p-3.5 flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-16 object-cover rounded-sm bg-[#F8F5F0]"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-sm text-[#242321]">{item.name}</p>
                    <p className="text-xs text-[#242321]/65">
                      Size: {item.selectedSize} &middot; Colour: {item.selectedColor} &middot; Qty: {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-semibold">
                    {formatPrice(item.sellingPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/orders"
              className="bg-[#242321] text-white hover:bg-[#9A8065] px-6 py-3 rounded-sm text-xs font-semibold uppercase tracking-[0.2em] text-center transition-colors"
            >
              View My Orders
            </Link>
            <Link
              to="/"
              className="border border-[#E8DED0] bg-white hover:bg-[#F8F5F0] text-[#242321] px-6 py-3 rounded-sm text-xs font-semibold uppercase tracking-[0.2em] text-center transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl text-[#242321]">Your Bag is Empty</h1>
        <p className="mt-2 text-sm text-[#242321]/65">
          Add items to your bag before checking out.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block bg-[#242321] text-white px-6 py-3 rounded-sm text-xs uppercase tracking-widest"
        >
          Return to Store
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <Link
        to="/cart"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#242321]/70 hover:text-[#242321] mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Bag
      </Link>

      <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#242321]">
        Checkout
      </h1>

      {totals.hasUnavailableItems && (
        <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-sm flex items-start gap-3 text-sm text-red-800">
          <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            Your bag contains an unavailable item. Please{' '}
            <Link to="/cart" className="underline font-semibold">
              return to your bag
            </Link>{' '}
            and remove it before placing an order.
          </div>
        </div>
      )}

      <form onSubmit={handlePlaceOrder} className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Customer Details & Payment */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-[#E8DED0] rounded-sm p-6">
            <h2 className="font-serif text-xl font-medium text-[#242321] pb-3 border-b border-[#E8DED0]">
              Delivery Details
            </h2>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#242321]/80 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full border border-[#E8DED0] rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A8065]"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#242321]/80 mb-1.5">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full border border-[#E8DED0] rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A8065]"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#242321]/80 mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-[#E8DED0] rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A8065]"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#242321]/80 mb-1.5">
                  Complete Delivery Address *
                </label>
                <textarea
                  rows={2}
                  value={form.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  placeholder="House/Flat No., Building, Street, Landmark"
                  className="w-full border border-[#E8DED0] rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A8065]"
                />
                {errors.address && (
                  <p className="mt-1 text-xs text-red-600">{errors.address}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#242321]/80 mb-1.5">
                  City *
                </label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => handleChange('city', e.target.value)}
                  placeholder="e.g. Mumbai"
                  className="w-full border border-[#E8DED0] rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A8065]"
                />
                {errors.city && (
                  <p className="mt-1 text-xs text-red-600">{errors.city}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#242321]/80 mb-1.5">
                  State *
                </label>
                <input
                  type="text"
                  value={form.state}
                  onChange={(e) => handleChange('state', e.target.value)}
                  placeholder="e.g. Maharashtra"
                  className="w-full border border-[#E8DED0] rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A8065]"
                />
                {errors.state && (
                  <p className="mt-1 text-xs text-red-600">{errors.state}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#242321]/80 mb-1.5">
                  PIN Code *
                </label>
                <input
                  type="text"
                  value={form.pinCode}
                  onChange={(e) => handleChange('pinCode', e.target.value)}
                  placeholder="6-digit PIN"
                  className="w-full border border-[#E8DED0] rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A8065]"
                />
                {errors.pinCode && (
                  <p className="mt-1 text-xs text-red-600">{errors.pinCode}</p>
                )}
              </div>
            </div>
          </div>

          {/* Payment Options */}
          <div className="bg-white border border-[#E8DED0] rounded-sm p-6">
            <h2 className="font-serif text-xl font-medium text-[#242321] pb-3 border-b border-[#E8DED0]">
              Payment Method
            </h2>
            <div className="mt-4 space-y-3">
              <label
                className={`flex items-start gap-3 p-4 border rounded-sm cursor-pointer transition-colors ${
                  paymentMethod === 'Cash on Delivery'
                    ? 'border-[#242321] bg-[#F8F5F0]'
                    : 'border-[#E8DED0]'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'Cash on Delivery'}
                  onChange={() => setPaymentMethod('Cash on Delivery')}
                  className="mt-1 accent-[#242321]"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 font-medium text-sm text-[#242321]">
                    <Truck className="w-4 h-4 text-[#9A8065]" />
                    Cash on Delivery
                  </div>
                  <p className="text-xs text-[#242321]/65 mt-1">
                    Pay in cash or UPI when your order arrives at your doorstep.
                  </p>
                </div>
              </label>

              <label
                className={`flex items-start gap-3 p-4 border rounded-sm cursor-pointer transition-colors ${
                  paymentMethod === 'Demo Online Payment'
                    ? 'border-[#242321] bg-[#F8F5F0]'
                    : 'border-[#E8DED0]'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'Demo Online Payment'}
                  onChange={() => setPaymentMethod('Demo Online Payment')}
                  className="mt-1 accent-[#242321]"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 font-medium text-sm text-[#242321]">
                    <CreditCard className="w-4 h-4 text-[#9A8065]" />
                    Demo Online Payment
                    <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#E8DED0] text-[#242321] rounded-sm">
                      Demo Only
                    </span>
                  </div>
                  <p className="text-xs text-[#242321]/65 mt-1">
                    Simulated online checkout option for demonstration purposes. No real payment is processed or charged.
                  </p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-[#E8DED0] rounded-sm p-6 sticky top-24">
            <h2 className="font-serif text-xl font-medium text-[#242321] pb-3 border-b border-[#E8DED0]">
              Order Summary
            </h2>

            <div className="mt-4 divide-y divide-[#E8DED0] max-h-80 overflow-y-auto pr-1">
              {cartItems.map((entry) => (
                <div
                  key={`${entry.product.id}-${entry.selectedSize}-${entry.selectedColor}`}
                  className="py-3 flex items-center gap-3"
                >
                  <img
                    src={entry.product.images?.[0]}
                    alt={entry.product.name}
                    className="w-14 h-16 object-cover rounded-sm bg-[#F8F5F0] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#242321] truncate">
                      {entry.product.name}
                    </p>
                    <p className="text-xs text-[#242321]/60">
                      {entry.selectedSize} &middot; {entry.selectedColor} &middot; Qty {entry.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-[#242321]">
                    {formatPrice(entry.product.sellingPrice * entry.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-[#E8DED0] space-y-2.5 text-sm">
              <div className="flex justify-between text-[#242321]/75">
                <span>Subtotal</span>
                <span>{formatPrice(totals.subtotal)}</span>
              </div>
              <div className="flex justify-between text-emerald-700">
                <span>Discount</span>
                <span>− {formatPrice(totals.discount)}</span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#242321] pt-2 border-t border-[#E8DED0]">
                <span>Final Total</span>
                <span>{formatPrice(totals.total)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={totals.hasUnavailableItems}
              className={`mt-6 w-full py-3.5 rounded-sm text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${
                totals.hasUnavailableItems
                  ? 'bg-[#E8DED0] text-[#242321]/45 cursor-not-allowed'
                  : 'bg-[#242321] text-white hover:bg-[#9A8065] cursor-pointer'
              }`}
            >
              Place Order
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

