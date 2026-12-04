import { Star, RotateCcw } from 'lucide-react';

export default function FilterPanel({
  categories,
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  minRating,
  onMinRatingChange,
  availabilityFilter,
  onAvailabilityChange,
  onReset,
}) {
  const priceOptions = [
    { label: 'All Prices', value: 'all' },
    { label: 'Under ₹1,500', value: 'under-1500' },
    { label: '₹1,500 – ₹3,500', value: '1500-3500' },
    { label: '₹3,500 – ₹6,000', value: '3500-6000' },
    { label: 'Above ₹6,000', value: 'above-6000' },
  ];

  const ratingOptions = [
    { label: 'All Ratings', value: 0 },
    { label: '4.5★ & above', value: 4.5 },
    { label: '4.0★ & above', value: 4.0 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-[#E8DED0]">
        <h3 className="font-serif text-lg font-medium text-[#242321]">Filters</h3>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#9A8065] hover:text-[#242321] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </button>
      </div>

      {/* Category Filter */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#242321]/70 mb-2.5">
          Category
        </h4>
        <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
          <button
            type="button"
            onClick={() => onCategoryChange('All')}
            className={`w-full text-left px-2.5 py-1.5 rounded-sm text-sm transition-colors cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#242321] text-[#F8F5F0] font-medium'
                : 'text-[#242321]/80 hover:bg-[#E8DED0]/50'
            }`}
          >
            All Collections
          </button>
          {categories.map((cat) => (
            <button
              key={cat.categoryId}
              type="button"
              onClick={() => onCategoryChange(cat.name)}
              className={`w-full text-left px-2.5 py-1.5 rounded-sm text-sm transition-colors cursor-pointer ${
                selectedCategory === cat.name
                  ? 'bg-[#242321] text-[#F8F5F0] font-medium'
                  : 'text-[#242321]/80 hover:bg-[#E8DED0]/50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#242321]/70 mb-2.5">
          Price Range
        </h4>
        <div className="space-y-1.5">
          {priceOptions.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2.5 text-sm text-[#242321]/85 cursor-pointer py-0.5"
            >
              <input
                type="radio"
                name="priceRange"
                checked={priceRange === opt.value}
                onChange={() => onPriceRangeChange(opt.value)}
                className="accent-[#9A8065]"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </div>

      {/* Customer Rating */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#242321]/70 mb-2.5">
          Customer Rating
        </h4>
        <div className="space-y-1.5">
          {ratingOptions.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2.5 text-sm text-[#242321]/85 cursor-pointer py-0.5"
            >
              <input
                type="radio"
                name="minRating"
                checked={minRating === opt.value}
                onChange={() => onMinRatingChange(opt.value)}
                className="accent-[#9A8065]"
              />
              <span className="inline-flex items-center gap-1">
                {opt.value > 0 && <Star className="w-3.5 h-3.5 fill-[#9A8065] text-[#9A8065]" />}
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#242321]/70 mb-2.5">
          Availability
        </h4>
        <div className="space-y-1.5">
          {[
            { label: 'All Items', value: 'all' },
            { label: 'Available Only', value: 'available' },
            { label: 'Unavailable', value: 'unavailable' },
          ].map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2.5 text-sm text-[#242321]/85 cursor-pointer py-0.5"
            >
              <input
                type="radio"
                name="availability"
                checked={availabilityFilter === opt.value}
                onChange={() => onAvailabilityChange(opt.value)}
                className="accent-[#9A8065]"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

