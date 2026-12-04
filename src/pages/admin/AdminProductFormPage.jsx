import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ImagePlus, Plus, Trash2, Upload } from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import { useToast } from '../../context/ToastContext';
import { compressImageFile } from '../../utils/helpers';
import { validateProductForm } from '../../utils/validators';

const PRESET_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', 'One Size'];
const PRESET_COLORS = [
  'Warm Ivory',
  'Sand Beige',
  'Charcoal',
  'Taupe',
  'Pure White',
  'Obsidian Black',
  'Indigo',
  'Emerald',
];

const DEMO_SAMPLE_IMAGES = [
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80',
];

export default function AdminProductFormPage() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { products, categories, addProduct, updateProduct } = useProducts();
  const { showToast } = useToast();

  const existing = isEditing ? products.find((p) => p.id === id) : null;

  const [form, setForm] = useState({
    name: '',
    description: '',
    category: categories[0]?.name || "Men's Clothing",
    images: [],
    originalPrice: '',
    sellingPrice: '',
    sizes: ['S', 'M', 'L'],
    colors: ['Warm Ivory'],
    available: true,
    featured: false,
  });

  const [customSize, setCustomSize] = useState('');
  const [customColor, setCustomColor] = useState('');
  const [errors, setErrors] = useState({});
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (isEditing && existing) {
      setForm({
        name: existing.name || '',
        description: existing.description || '',
        category: existing.category || categories[0]?.name || '',
        images: existing.images || [],
        originalPrice: String(existing.originalPrice || ''),
        sellingPrice: String(existing.sellingPrice || ''),
        sizes: existing.sizes || [],
        colors: existing.colors || [],
        available: Boolean(existing.available),
        featured: Boolean(existing.featured),
      });
    }
  }, [isEditing, existing?.id]);

  if (isEditing && !existing) {
    return (
      <div className="bg-white border border-[#E8DED0] rounded-sm p-8 text-center">
        <p className="font-serif text-xl text-[#242321]">Product not found</p>
        <Link
          to="/admin/products"
          className="mt-4 inline-block text-sm text-[#9A8065] underline"
        >
          Back to All Products
        </Link>
      </div>
    );
  }

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    if (form.images.length + files.length > 4) {
      showToast('Maximum 4 images allowed per product for optimal storage.', 'error');
      return;
    }

    setUploading(true);
    try {
      const compressed = await Promise.all(
        files.map((file) => compressImageFile(file, 750, 0.72))
      );
      setForm((prev) => ({
        ...prev,
        images: [...prev.images, ...compressed],
      }));
      setErrors((prev) => ({ ...prev, images: undefined }));
      showToast('Image uploaded and optimized.');
    } catch (err) {
      showToast(err.message || 'Failed to process image.', 'error');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleReplaceImage = async (index, file) => {
    if (!file) return;
    setUploading(true);
    try {
      const compressed = await compressImageFile(file, 750, 0.72);
      setForm((prev) => ({
        ...prev,
        images: prev.images.map((img, i) => (i === index ? compressed : img)),
      }));
      showToast('Image replaced.');
    } catch (err) {
      showToast(err.message || 'Failed to replace image.', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleAddSampleImage = (url) => {
    if (form.images.length >= 4) {
      showToast('Maximum 4 images allowed per product.', 'info');
      return;
    }
    if (form.images.includes(url)) return;
    setForm((prev) => ({ ...prev, images: [...prev.images, url] }));
    setErrors((prev) => ({ ...prev, images: undefined }));
  };

  const removeImage = (idx) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx),
    }));
  };

  const toggleTag = (field, value) => {
    setForm((prev) => {
      const exists = prev[field].includes(value);
      return {
        ...prev,
        [field]: exists
          ? prev[field].filter((v) => v !== value)
          : [...prev[field], value],
      };
    });
  };

  const addCustomTag = (field, value, clearFn) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    if (!form[field].includes(trimmed)) {
      setForm((prev) => ({ ...prev, [field]: [...prev[field], trimmed] }));
    }
    clearFn('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateProductForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      showToast('Please fix the highlighted fields.', 'error');
      return;
    }

    const res = isEditing
      ? updateProduct(existing.id, form)
      : addProduct(form);

    if (res.ok) {
      showToast(
        isEditing
          ? 'Product updated on storefront!'
          : 'New product published to storefront!'
      );
      navigate('/admin/products');
    } else {
      showToast(res.error || 'Could not save product.', 'error');
    }
  };

  return (
    <div className="max-w-4xl">
      <Link
        to="/admin/products"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#242321]/70 hover:text-[#242321] mb-5"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Products
      </Link>

      <h1 className="font-serif text-2xl sm:text-3xl font-medium text-[#242321]">
        {isEditing ? 'Edit Product' : 'Add New Product'}
      </h1>
      <p className="mt-1 text-sm text-[#242321]/65">
        Changes save directly to LocalStorage and update the customer storefront immediately.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-6">
        {/* Basic Details */}
        <div className="bg-white border border-[#E8DED0] rounded-sm p-6 space-y-4">
          <h2 className="font-serif text-lg font-medium text-[#242321] pb-2 border-b border-[#E8DED0]">
            Product Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#242321]/80 mb-1.5">
                Product Name *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Ivory Linen Relaxed Blazer"
                className="w-full border border-[#E8DED0] rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A8065]"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-600">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#242321]/80 mb-1.5">
                Category *
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full border border-[#E8DED0] rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A8065]"
              >
                {categories.map((cat) => (
                  <option key={cat.categoryId} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-xs text-red-600">{errors.category}</p>
              )}
            </div>

            <div className="flex items-center justify-between p-3 border border-[#E8DED0] rounded-sm bg-[#F8F5F0]/50">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#242321]">
                  Storefront Availability
                </span>
                <span className="text-xs text-[#242321]/65">
                  {form.available ? 'Available for purchase' : 'Marked Unavailable'}
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={form.available}
                onClick={() => setForm({ ...form, available: !form.available })}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                  form.available ? 'bg-emerald-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                    form.available ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#242321]/80 mb-1.5">
                Description
              </label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Describe fabric, fit, and styling details..."
                className="w-full border border-[#E8DED0] rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A8065]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#242321]/80 mb-1.5">
                Original Price (₹)
              </label>
              <input
                type="number"
                min="0"
                value={form.originalPrice}
                onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
                placeholder="e.g. 4999"
                className="w-full border border-[#E8DED0] rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A8065]"
              />
              {errors.originalPrice && (
                <p className="mt-1 text-xs text-red-600">{errors.originalPrice}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#242321]/80 mb-1.5">
                Selling Price (₹) *
              </label>
              <input
                type="number"
                min="1"
                value={form.sellingPrice}
                onChange={(e) => setForm({ ...form, sellingPrice: e.target.value })}
                placeholder="e.g. 3499"
                className="w-full border border-[#E8DED0] rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A8065]"
              />
              {errors.sellingPrice && (
                <p className="mt-1 text-xs text-red-600">{errors.sellingPrice}</p>
              )}
            </div>
          </div>
        </div>

        {/* Image Management */}
        <div className="bg-white border border-[#E8DED0] rounded-sm p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E8DED0]">
            <div>
              <h2 className="font-serif text-lg font-medium text-[#242321]">
                Product Images *
              </h2>
              <p className="text-xs text-[#242321]/60">
                Uploaded images are automatically resized and compressed for LocalStorage.
              </p>
            </div>
            <label className="inline-flex items-center gap-2 bg-[#F8F5F0] border border-[#E8DED0] hover:border-[#9A8065] px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider cursor-pointer">
              <Upload className="w-3.5 h-3.5 text-[#9A8065]" />
              {uploading ? 'Processing...' : 'Upload Image'}
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>

          {form.images.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {form.images.map((img, idx) => (
                <div
                  key={idx}
                  className="relative group aspect-[3/4] rounded-sm overflow-hidden border border-[#E8DED0] bg-[#F8F5F0]"
                >
                  <img
                    src={img}
                    alt={`Preview ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-[#242321]/80 to-transparent flex items-center justify-between gap-1">
                    <label className="text-[10px] uppercase tracking-wider text-white bg-white/20 hover:bg-white/30 px-2 py-1 rounded-sm cursor-pointer">
                      Replace
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleReplaceImage(idx, e.target.files?.[0])}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="p-1 bg-red-600 text-white rounded-sm hover:bg-red-700 cursor-pointer"
                      aria-label="Remove image"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {errors.images && (
            <p className="text-xs text-red-600">{errors.images}</p>
          )}

          {/* Demo sample image picker */}
          <div className="pt-2">
            <p className="text-xs font-medium text-[#242321]/70 mb-2 flex items-center gap-1.5">
              <ImagePlus className="w-3.5 h-3.5 text-[#9A8065]" />
              Quick Demo Sample Images (Click to add):
            </p>
            <div className="flex flex-wrap gap-2.5">
              {DEMO_SAMPLE_IMAGES.map((url, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleAddSampleImage(url)}
                  className="w-14 h-16 rounded-sm overflow-hidden border border-[#E8DED0] hover:border-[#9A8065] transition-colors cursor-pointer"
                  title="Add sample fashion photo"
                >
                  <img
                    src={url}
                    alt={`Sample ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sizes & Colors */}
        <div className="bg-white border border-[#E8DED0] rounded-sm p-6 space-y-5">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#242321]/80 mb-2.5">
              Available Sizes
            </h3>
            <div className="flex flex-wrap gap-2">
              {PRESET_SIZES.map((s) => {
                const active = form.sizes.includes(s);
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleTag('sizes', s)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm border cursor-pointer ${
                      active
                        ? 'bg-[#242321] text-white border-[#242321]'
                        : 'bg-white text-[#242321] border-[#E8DED0]'
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 flex gap-2 max-w-xs">
              <input
                type="text"
                value={customSize}
                onChange={(e) => setCustomSize(e.target.value)}
                placeholder="Add custom size..."
                className="flex-1 border border-[#E8DED0] rounded-sm px-3 py-1.5 text-xs focus:outline-none focus:border-[#9A8065]"
              />
              <button
                type="button"
                onClick={() => addCustomTag('sizes', customSize, setCustomSize)}
                className="px-3 py-1.5 bg-[#F8F5F0] border border-[#E8DED0] rounded-sm text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#242321]/80 mb-2.5">
              Available Colours
            </h3>
            <div className="flex flex-wrap gap-2">
              {PRESET_COLORS.map((c) => {
                const active = form.colors.includes(c);
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => toggleTag('colors', c)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm border cursor-pointer ${
                      active
                        ? 'bg-[#242321] text-white border-[#242321]'
                        : 'bg-white text-[#242321] border-[#E8DED0]'
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
              {form.colors
                .filter((c) => !PRESET_COLORS.includes(c))
                .map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => toggleTag('colors', c)}
                    className="px-3 py-1.5 text-xs font-medium rounded-sm border bg-[#242321] text-white border-[#242321] cursor-pointer"
                  >
                    {c}
                  </button>
                ))}
            </div>
            <div className="mt-3 flex gap-2 max-w-xs">
              <input
                type="text"
                value={customColor}
                onChange={(e) => setCustomColor(e.target.value)}
                placeholder="Add custom colour..."
                className="flex-1 border border-[#E8DED0] rounded-sm px-3 py-1.5 text-xs focus:outline-none focus:border-[#9A8065]"
              />
              <button
                type="button"
                onClick={() => addCustomTag('colors', customColor, setCustomColor)}
                className="px-3 py-1.5 bg-[#F8F5F0] border border-[#E8DED0] rounded-sm text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3">
          <Link
            to="/admin/products"
            className="px-5 py-3 border border-[#E8DED0] bg-white rounded-sm text-xs font-semibold uppercase tracking-widest text-[#242321]"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="px-7 py-3 bg-[#242321] text-white hover:bg-[#9A8065] rounded-sm text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
          >
            Save Product
          </button>
        </div>
      </form>
    </div>
  );
}

