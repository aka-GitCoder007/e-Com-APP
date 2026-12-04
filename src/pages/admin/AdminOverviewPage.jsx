import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Package,
  PlusCircle,
  ShoppingCart,
  XCircle,
} from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import { useOrders } from '../../context/OrderContext';

export default function AdminOverviewPage() {
  const { products } = useProducts();
  const { orders } = useOrders();

  const totalProducts = products.length;
  const availableProducts = products.filter((p) => p.available).length;
  const unavailableProducts = products.filter((p) => !p.available).length;
  const totalOrders = orders.length;

  const cards = [
    {
      label: 'Total Products',
      value: totalProducts,
      icon: Package,
      accent: 'text-[#242321]',
      bg: 'bg-[#F8F5F0]',
    },
    {
      label: 'Available Products',
      value: availableProducts,
      icon: CheckCircle2,
      accent: 'text-emerald-700',
      bg: 'bg-emerald-50',
    },
    {
      label: 'Unavailable Products',
      value: unavailableProducts,
      icon: XCircle,
      accent: 'text-red-700',
      bg: 'bg-red-50',
    },
    {
      label: 'Total Orders',
      value: totalOrders,
      icon: ShoppingCart,
      accent: 'text-[#9A8065]',
      bg: 'bg-[#E8DED0]/50',
    },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-medium text-[#242321]">
            Store Overview
          </h1>
          <p className="mt-1 text-sm text-[#242321]/65">
            Quick summary of your boutique inventory and customer orders.
          </p>
        </div>

        <Link
          to="/admin/products/new"
          className="inline-flex items-center gap-2 bg-[#242321] text-white hover:bg-[#9A8065] px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-widest transition-colors self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          Add Product
        </Link>
      </div>

      {/* 4 Clean Summary Cards */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white border border-[#E8DED0] rounded-sm p-5 flex items-center justify-between"
            >
              <div>
                <p className="text-xs uppercase tracking-wider text-[#242321]/60 font-medium">
                  {card.label}
                </p>
                <p className="mt-2 font-serif text-3xl font-semibold text-[#242321]">
                  {card.value}
                </p>
              </div>
              <div
                className={`w-11 h-11 rounded-sm ${card.bg} flex items-center justify-center`}
              >
                <Icon className={`w-5 h-5 ${card.accent}`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Simple Quick Actions */}
      <div className="mt-8 bg-white border border-[#E8DED0] rounded-sm p-6">
        <h2 className="font-serif text-lg font-medium text-[#242321]">
          Common Tasks
        </h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Link
            to="/admin/products"
            className="p-4 border border-[#E8DED0] rounded-sm hover:border-[#9A8065] transition-colors"
          >
            <p className="font-medium text-sm text-[#242321]">
              Toggle Product Availability
            </p>
            <p className="mt-1 text-xs text-[#242321]/65">
              Switch items ON or OFF in one click — updates the storefront immediately.
            </p>
          </Link>

          <Link
            to="/admin/products/new"
            className="p-4 border border-[#E8DED0] rounded-sm hover:border-[#9A8065] transition-colors"
          >
            <p className="font-medium text-sm text-[#242321]">
              Add New Clothing Item
            </p>
            <p className="mt-1 text-xs text-[#242321]/65">
              Upload photos, set pricing, sizes, and colours for your shop.
            </p>
          </Link>

          <Link
            to="/admin/orders"
            className="p-4 border border-[#E8DED0] rounded-sm hover:border-[#9A8065] transition-colors"
          >
            <p className="font-medium text-sm text-[#242321]">
              Manage Customer Orders
            </p>
            <p className="mt-1 text-xs text-[#242321]/65">
              View delivery details and update order status from Pending to Delivered.
            </p>
          </Link>
        </div>
      </div>

      <p className="mt-6 text-xs text-[#242321]/55">
        Note: This is a browser-local demonstration. Changes made here immediately reflect in the customer storefront within this browser, and are stored in LocalStorage.
      </p>
    </div>
  );
}

