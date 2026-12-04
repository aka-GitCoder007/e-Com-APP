import { Star } from 'lucide-react';

export default function StarRating({
  rating = 0,
  size = 'sm',
  interactive = false,
  onChange,
}) {
  const iconSize = size === 'md' ? 'w-4 h-4' : size === 'lg' ? 'w-5 h-5' : 'w-3.5 h-3.5';

  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(rating);
        return (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onChange?.(star)}
            className={`${
              interactive
                ? 'cursor-pointer hover:scale-110 transition-transform p-0.5'
                : 'cursor-default'
            }`}
            aria-label={interactive ? `Rate ${star} stars` : undefined}
          >
            <Star
              className={`${iconSize} ${
                filled
                  ? 'fill-[#9A8065] text-[#9A8065]'
                  : 'fill-transparent text-[#D5C8B8]'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}

