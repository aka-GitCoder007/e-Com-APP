import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  STORAGE_KEYS,
  initializeStoreData,
  readStorage,
  writeStorage,
} from '../services/storageService';
import { SAMPLE_REVIEWS } from '../data/sampleReviews';
import { generateId } from '../utils/helpers';
import { useProducts } from './ProductContext';

const ReviewContext = createContext(null);

export function ReviewProvider({ children }) {
  const { updateProductRating } = useProducts();
  const [reviews, setReviews] = useState(() => {
    initializeStoreData();
    return readStorage(STORAGE_KEYS.REVIEWS, SAMPLE_REVIEWS);
  });

  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === STORAGE_KEYS.REVIEWS) {
        setReviews(readStorage(STORAGE_KEYS.REVIEWS, []));
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const addReview = useCallback(
    ({ productId, customerName, rating, comment }) => {
      const newReview = {
        reviewId: generateId('REV'),
        productId,
        customerName: customerName.trim(),
        rating: Number(rating),
        comment: comment.trim(),
        createdAt: new Date().toISOString(),
        isDemo: false,
      };
      const next = [newReview, ...reviews];
      const res = writeStorage(STORAGE_KEYS.REVIEWS, next);
      if (res.ok) {
        setReviews(next);
        const productReviews = next.filter((r) => r.productId === productId);
        if (productReviews.length > 0) {
          const avg =
            productReviews.reduce((acc, r) => acc + Number(r.rating), 0) /
            productReviews.length;
          updateProductRating(productId, avg);
        }
        return { ok: true, review: newReview };
      }
      return res;
    },
    [reviews, updateProductRating]
  );

  const getProductReviews = useCallback(
    (productId) => reviews.filter((r) => r.productId === productId),
    [reviews]
  );

  return (
    <ReviewContext.Provider value={{ reviews, addReview, getProductReviews }}>
      {children}
    </ReviewContext.Provider>
  );
}

export function useReviews() {
  const ctx = useContext(ReviewContext);
  if (!ctx) throw new Error('useReviews must be used within ReviewProvider');
  return ctx;
}

