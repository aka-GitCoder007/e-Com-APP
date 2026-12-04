import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Edit,
  Eye,
  PlusCircle,
  Search,
  Trash2,
} from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/helpers';
import ConfirmDialog from '../../components/common/ConfirmDialog';

export default function AdminProductsPage() {
  const {
    products,
    categories,
    toggleProductAvailability,
    deleteProduct,
  } = useProducts();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (categoryFilter !== 'All' && p.category !== categoryFilter) return false;
      if (availabilityFilter === 'available' && !p.available) return false;
      if (availabilityFilter === 'unavailable' && p.available) return false;
      if (q) {
        const matchName = p.name.toLowerCase().includes(q);
        const matchCat = p.category.toLowerCase().includes(q);
        if (!matchName && !matchCat) return false;
      }
      return true;
    });
  }, [products, search, categoryFilter, availabilityFilter]);

  const handleToggle = (product) => {
    const res = toggleProductAvailability(product.id);
    if (res.ok) {
      showToast(
        `"${product.name}" is now ${!product.available ? 'Available' : 'Unavailable'}`
      );
    } else {
      showToast(res.error || 'Could not update availability.', 'error');
    }
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const res = deleteProduct(deleteTarget.id);
    if (res.ok) {
      showToast(`Deleted "${deleteTarget.name}"`, 'info');
    } else {
      showToast(res.error || 'Could not delete product.', 'error');
    }
    setDeleteTarget(null);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-medium text-[#242321]">
            All Products
          </h1>
          <p className="mt-1 text-sm text-[#242321]/65">
            Manage your shop catalogue and toggle item availability ON or OFF.
          </p>
        </div>

        <Link
          to="/admin/products/new"
          className="inline-flex items-center gap-2 bg-[#242321] text-white hover:bg-[#9A8065] px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-widest transition-colors self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          Add New Product
        </Link>
      </div>

      {/* Filters Bar */}
      <div className="mt-6 bg-white border border-[#E8DED0] rounded-sm p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
            className="w-full border border-[#E8DED0] rounded-sm pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-[#9A8065]"
          />
          <Search className="w-4 h-4 text-[#242321]/45 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label="Filter by category"
          className="border border-[#E8DED0] rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[#9A8065]"
        >
          <option value="All">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.categoryId} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>

        <select
          value={availabilityFilter}
          onChange={(e) => setAvailabilityFilter(e.target.value)}
          aria-label="Filter by availability"
          className="border border-[#E8DED0] rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[#9A8065]"
        >
          <option value="all">All Availability</option>
          <option value="available">Available Only</option>
          <option value="unavailable">Unavailable Only</option>
        </select>
      </div>

      {/* Desktop Table */}
      <div className="mt-6 bg-white border border-[#E8DED0] rounded-sm overflow-hidden hidden md:block">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8F5F0] border-b border-[#E8DED0] text-[11px] uppercase tracking-wider text-[#242321]/70">
                <th className="py-3.5 px-4 font-semibold">Product</th>
                <th className="py-3.5 px-4 font-semibold">Category</th>
                <th className="py-3.5 px-4 font-semibold">Price</th>
                <th className="py-3.5 px-4 font-semibold">Availability (ON / OFF)</th>
                <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8DED0] text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-[#242321]/60">
                    No products match your search or filters.
                  </td>
                </tr>
              ) : (
                filtered.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-[#F8F5F0]/40 transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.images?.[0]}
                          alt={product.name}
                          className="w-12 h-14 object-cover rounded-sm bg-[#F8F5F0] shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-medium text-[#242321] truncate max-w-xs">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#242321]/50">{product.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-[#242321]/80">
                      {product.category}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-[#242321]">
                        {formatPrice(product.sellingPrice)}
                      </span>
                      {product.originalPrice > product.sellingPrice && (
                        <span className="block text-xs text-[#242321]/45 line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          role="switch"
                          aria-checked={product.available}
                          aria-label={`Toggle availability for ${product.name}`}
                          onClick={() => handleToggle(product)}
                          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${
                            product.available ? 'bg-emerald-600' : 'bg-gray-300'
                          }`}
                        >
                          <span
                            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ${
                              product.available ? 'translate-x-5' : 'translate-x-0'
                            }`}
                          />
                        </button>
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded-sm ${
                            product.available
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-red-50 text-red-700'
                          }`}
                        >
                          {product.available ? 'Available' : 'Unavailable'}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/product/${product.id}`}
                          className="p-2 text-[#242321]/70 hover:text-[#242321] hover:bg-[#F8F5F0] rounded-sm"
                          title="View in Store"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <Link
                          to={`/admin/products/edit/${product.id}`}
                          className="p-2 text-[#9A8065] hover:text-[#242321] hover:bg-[#F8F5F0] rounded-sm"
                          title="Edit Product"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(product)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-sm cursor-pointer"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="mt-6 space-y-3 md:hidden">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="bg-white border border-[#E8DED0] rounded-sm p-4 space-y-3"
          >
            <div className="flex items-center gap-3">
              <img
                src={product.images?.[0]}
                alt={product.name}
                className="w-14 h-16 object-cover rounded-sm bg-[#F8F5F0]"
              />
              <div className="flex-1 min-w-0">
                <span className="text-[11px] uppercase tracking-wider text-[#9A8065]">
                  {product.category}
                </span>
                <p className="font-medium text-sm text-[#242321] truncate">
                  {product.name}
                </p>
                <p className="text-sm font-semibold text-[#242321] mt-0.5">
                  {formatPrice(product.sellingPrice)}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E8DED0] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  role="switch"
                  aria-checked={product.available}
                  onClick={() => handleToggle(product)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                    product.available ? 'bg-emerald-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                      product.available ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
                <span
                  className={`text-xs font-semibold ${
                    product.available ? 'text-emerald-700' : 'text-red-700'
                  }`}
                >
                  {product.available ? 'Available' : 'Unavailable'}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <Link
                  to={`/product/${product.id}`}
                  className="p-2 text-[#242321]/70"
                  aria-label="View product"
                >
                  <Eye className="w-4 h-4" />
                </Link>
                <Link
                  to={`/admin/products/edit/${product.id}`}
                  className="p-2 text-[#9A8065]"
                  aria-label="Edit product"
                >
                  <Edit className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(product)}
                  className="p-2 text-red-600"
                  aria-label="Delete product"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        destructive
        title="Delete Product"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? It will be removed from the storefront immediately.`}
        confirmText="Delete Product"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

