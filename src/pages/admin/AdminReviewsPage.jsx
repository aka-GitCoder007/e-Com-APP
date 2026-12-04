import { Link } from 'react-router-dom';
import { useReviews } from '../../context/ReviewContext';
import { useProducts } from '../../context/ProductContext';
import { formatDate } from '../../utils/helpers';
import StarRating from '../../components/common/StarRating';

export default function AdminReviewsPage() {
  const { reviews } = useReviews();
  const { products } = useProducts();

  const getProductName = (productId) =>
    products.find((p) => p.id === productId)?.name || productId;

  return (
    <div>
      <h1 className="font-serif text-2xl sm:text-3xl font-medium text-[#242321]">
        Customer Reviews
      </h1>
      <p className="mt-1 text-sm text-[#242321]/65">
        All demonstration and customer-submitted reviews across your catalogue.
      </p>

      <div className="mt-6 space-y-3">
        {reviews.length === 0 ? (
          <div className="bg-white border border-[#E8DED0] rounded-sm p-10 text-center text-sm text-[#242321]/60">
            No reviews submitted yet.
          </div>
        ) : (
          reviews.map((rev) => (
            <div
              key={rev.reviewId}
              className="bg-white border border-[#E8DED0] rounded-sm p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <Link
                    to={`/product/${rev.productId}`}
                    className="font-serif text-base font-medium text-[#242321] hover:text-[#9A8065]"
                  >
                    {getProductName(rev.productId)}
                  </Link>
                  <div className="mt-1 flex items-center gap-2.5">
                    <StarRating rating={rev.rating} size="sm" />
                    <span className="text-xs font-medium text-[#242321]">
                      by {rev.customerName}
                    </span>
                    {rev.isDemo ? (
                      <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#E8DED0]/60 text-[#242321]/70 rounded-sm">
                        Sample Review
                      </span>
                    ) : (
                      <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-sm">
                        Customer Review
                      </span>
                    )}
                  </div>
                </div>
                <span className="text-xs text-[#242321]/55">
                  {formatDate(rev.createdAt)}
                </span>
              </div>
              <p className="mt-3 text-sm text-[#242321]/80 leading-relaxed">
                {rev.comment}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

