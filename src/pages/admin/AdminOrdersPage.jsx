import { useState } from 'react';
import { Eye, X } from 'lucide-react';
import { ORDER_STATUSES, useOrders } from '../../context/OrderContext';
import { useToast } from '../../context/ToastContext';
import { formatDate, formatPrice } from '../../utils/helpers';

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useOrders();
  const { showToast } = useToast();
  const [selectedOrder, setSelectedOrder] = useState(null);

  const handleStatusChange = (orderId, newStatus) => {
    const res = updateOrderStatus(orderId, newStatus);
    if (res.ok) {
      showToast(`Order ${orderId} updated to ${newStatus}`);
      if (selectedOrder?.orderId === orderId) {
        setSelectedOrder((prev) => ({ ...prev, orderStatus: newStatus }));
      }
    }
  };

  return (
    <div>
      <h1 className="font-serif text-2xl sm:text-3xl font-medium text-[#242321]">
        Customer Orders
      </h1>
      <p className="mt-1 text-sm text-[#242321]/65">
        View incoming orders and update their fulfillment status.
      </p>

      <div className="mt-6 bg-white border border-[#E8DED0] rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8F5F0] border-b border-[#E8DED0] text-[11px] uppercase tracking-wider text-[#242321]/70">
                <th className="py-3.5 px-4 font-semibold">Order ID</th>
                <th className="py-3.5 px-4 font-semibold">Customer</th>
                <th className="py-3.5 px-4 font-semibold">Date</th>
                <th className="py-3.5 px-4 font-semibold">Amount</th>
                <th className="py-3.5 px-4 font-semibold">Payment</th>
                <th className="py-3.5 px-4 font-semibold">Status</th>
                <th className="py-3.5 px-4 font-semibold text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8DED0] text-sm">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-[#242321]/60">
                    No customer orders placed yet.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr
                    key={order.orderId}
                    className="hover:bg-[#F8F5F0]/40 transition-colors"
                  >
                    <td className="py-3.5 px-4 font-semibold text-[#242321]">
                      {order.orderId}
                      {order.isDemo && (
                        <span className="ml-2 text-[10px] uppercase px-1.5 py-0.5 bg-[#E8DED0]/60 text-[#242321]/70 rounded-sm font-normal">
                          Sample
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-[#242321]">
                        {order.customerDetails.fullName}
                      </p>
                      <p className="text-xs text-[#242321]/60">
                        {order.customerDetails.phone}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-[#242321]/75">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#242321]">
                      {formatPrice(order.total)}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#242321]/80">
                      {order.paymentMethod}
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={order.orderStatus}
                        onChange={(e) =>
                          handleStatusChange(order.orderId, e.target.value)
                        }
                        aria-label={`Status for order ${order.orderId}`}
                        className="border border-[#E8DED0] rounded-sm px-2.5 py-1 text-xs font-semibold bg-white focus:outline-none focus:border-[#9A8065]"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#9A8065] hover:text-[#242321] cursor-pointer"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#242321]/45 backdrop-blur-[2px]">
          <div className="bg-white border border-[#E8DED0] rounded-sm max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#E8DED0]">
              <div>
                <h2 className="font-serif text-xl font-medium text-[#242321]">
                  Order {selectedOrder.orderId}
                </h2>
                <p className="text-xs text-[#242321]/60">
                  Placed on {formatDate(selectedOrder.createdAt)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="p-1 text-[#242321]/60 hover:text-[#242321]"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#9A8065]">
                  Customer
                </span>
                <p className="mt-1 font-medium">
                  {selectedOrder.customerDetails.fullName}
                </p>
                <p className="text-xs text-[#242321]/70">
                  {selectedOrder.customerDetails.phone}
                </p>
                <p className="text-xs text-[#242321]/70">
                  {selectedOrder.customerDetails.email}
                </p>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#9A8065]">
                  Shipping Address
                </span>
                <p className="mt-1 text-xs text-[#242321]/80 leading-relaxed">
                  {selectedOrder.customerDetails.address},{' '}
                  {selectedOrder.customerDetails.city},{' '}
                  {selectedOrder.customerDetails.state} –{' '}
                  {selectedOrder.customerDetails.pinCode}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9A8065]">
                Ordered Products
              </span>
              <div className="mt-2 divide-y divide-[#E8DED0] border border-[#E8DED0] rounded-sm">
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="p-3 flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-14 object-cover rounded-sm bg-[#F8F5F0]"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.name}</p>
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

            <div className="mt-5 pt-4 border-t border-[#E8DED0] flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs text-[#242321]/60 block">
                  Payment: {selectedOrder.paymentMethod}
                </span>
                <span className="text-lg font-semibold text-[#242321]">
                  Total: {formatPrice(selectedOrder.total)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-medium">Status:</span>
                <select
                  value={selectedOrder.orderStatus}
                  onChange={(e) =>
                    handleStatusChange(selectedOrder.orderId, e.target.value)
                  }
                  className="border border-[#E8DED0] rounded-sm px-3 py-1.5 text-sm font-semibold"
                >
                  {ORDER_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

