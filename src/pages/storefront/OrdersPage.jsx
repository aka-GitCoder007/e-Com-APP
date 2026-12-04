import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, Package } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import { formatDate, formatPrice } from '../../utils/helpers';

const STATUS_BADGE = {
  Pending: 'bg-amber-50 text-amber-800 border-amber-200',
  Confirmed: 'bg-blue-50 text-blue-800 border-blue-200',
  Shipped: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  Delivered: 'bg-emerald-50 text-emerald-800 border-emerald-200',
};

export default function OrdersPage() {
  const { orders } = useOrders();
  const [expandedId, setExpandedId] = useState(orders[0]?.orderId || null);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#242321]">
        My Orders
      </h1>
      <p className="mt-1 text-sm text-[#242321]/65">
        View your placed orders and demonstration order statuses.
      </p>

      {orders.length === 0 ? (
        <div className="mt-10 bg-white border border-[#E8DED0] rounded-sm p-12 text-center">
          <Package className="w-10 h-10 text-[#9A8065] mx-auto" />
          <h2 className="mt-4 font-serif text-2xl text-[#242321]">
            No orders yet
          </h2>
          <p className="mt-2 text-sm text-[#242321]/65">
            Once you place an order, it will appear here.
          </p>
          <Link
            to="/"
            className="mt-6 inline-block bg-[#242321] text-white px-6 py-3 rounded-sm text-xs uppercase tracking-widest"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {orders.map((order) => {
            const isOpen = expandedId === order.orderId;
            return (
              <div
                key={order.orderId}
                className="bg-white border border-[#E8DED0] rounded-sm overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedId(isOpen ? null : order.orderId)
                  }
                  className="w-full p-5 flex flex-wrap items-center justify-between gap-4 text-left hover:bg-[#F8F5F0]/50 transition-colors cursor-pointer"
                >
                  <div className="flex flex-wrap items-center gap-4 sm:gap-8">
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-[#242321]/55">
                        Order ID
                      </span>
                      <span className="font-semibold text-sm text-[#242321]">
                        {order.orderId}
                      </span>
                      {order.isDemo && (
                        <span className="ml-2 text-[10px] uppercase tracking-wider px-1.5 py-0.5 bg-[#E8DED0]/60 text-[#242321]/70 rounded-sm">
                          Sample
                        </span>
                      )}
                    </div>
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-[#242321]/55">
                        Date
                      </span>
                      <span className="text-sm text-[#242321]">
                        {formatDate(order.createdAt)}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-[#242321]/55">
                        Total
                      </span>
                      <span className="font-semibold text-sm text-[#242321]">
                        {formatPrice(order.total)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-sm border ${
                        STATUS_BADGE[order.orderStatus] ||
                        'bg-gray-50 text-gray-700 border-gray-200'
                      }`}
                    >
                      {order.orderStatus}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#242321]/60" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#242321]/60" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-2 border-t border-[#E8DED0] bg-[#F8F5F0]/40">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm py-3">
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-[#9A8065]">
                          Delivery Details
                        </span>
                        <p className="mt-1 font-medium text-[#242321]">
                          {order.customerDetails.fullName}
                        </p>
                        <p className="text-[#242321]/75 text-xs mt-0.5">
                          {order.customerDetails.address}, {order.customerDetails.city},{' '}
                          {order.customerDetails.state} – {order.customerDetails.pinCode}
                        </p>
                        <p className="text-[#242321]/75 text-xs mt-0.5">
                          Phone: {order.customerDetails.phone} &middot; {order.customerDetails.email}
                        </p>
                      </div>
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-[#9A8065]">
                          Payment Method
                        </span>
                        <p className="mt-1 text-sm text-[#242321]">
                          {order.paymentMethod}
                        </p>
                      </div>
                    </div>

                    <div className="mt-2 divide-y divide-[#E8DED0] bg-white border border-[#E8DED0] rounded-sm">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="p-3.5 flex items-center gap-4">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-12 h-16 object-cover rounded-sm bg-[#F8F5F0]"
                          />
                          <div className="flex-1">
                            <Link
                              to={`/product/${item.productId}`}
                              className="text-sm font-medium text-[#242321] hover:text-[#9A8065]"
                            >
                              {item.name}
                            </Link>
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
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

