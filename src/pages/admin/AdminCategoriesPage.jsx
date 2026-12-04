import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import { useToast } from '../../context/ToastContext';

export default function AdminCategoriesPage() {
  const { categories, products, toggleCategoryActive, addCategory } = useProducts();
  const { showToast } = useToast();
  const [newName, setNewName] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    const res = addCategory(newName);
    if (res.ok) {
      showToast(`Category "${newName.trim()}" added.`);
      setNewName('');
    } else {
      showToast(res.error || 'Could not add category.', 'error');
    }
  };

  return (
    <div>
      <h1 className="font-serif text-2xl sm:text-3xl font-medium text-[#242321]">
        Categories
      </h1>
      <p className="mt-1 text-sm text-[#242321]/65">
        Manage boutique departments displayed on your storefront.
      </p>

      <form
        onSubmit={handleAdd}
        className="mt-6 bg-white border border-[#E8DED0] rounded-sm p-4 flex flex-col sm:flex-row gap-3 max-w-xl"
      >
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="New category name (e.g. Footwear)"
          className="flex-1 border border-[#E8DED0] rounded-sm px-3.5 py-2 text-sm focus:outline-none focus:border-[#9A8065]"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 bg-[#242321] text-white hover:bg-[#9A8065] px-5 py-2 rounded-sm text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Category
        </button>
      </form>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => {
          const count = products.filter((p) => p.category === cat.name).length;
          return (
            <div
              key={cat.categoryId}
              className="bg-white border border-[#E8DED0] rounded-sm p-4 flex items-center gap-4"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-16 h-16 object-cover rounded-sm bg-[#F8F5F0] shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="font-serif text-base font-medium text-[#242321] truncate">
                  {cat.name}
                </p>
                <p className="text-xs text-[#242321]/60">
                  {count} {count === 1 ? 'product' : 'products'}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={cat.active}
                onClick={() => {
                  toggleCategoryActive(cat.categoryId);
                  showToast(
                    `${cat.name} is now ${!cat.active ? 'visible' : 'hidden'}`
                  );
                }}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                  cat.active ? 'bg-emerald-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                    cat.active ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

