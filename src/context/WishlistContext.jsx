import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { STORAGE_KEYS, readStorage, writeStorage } from '../services/storageService';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlistIds, setWishlistIds] = useState(() =>
    readStorage(STORAGE_KEYS.WISHLIST, [])
  );

  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === STORAGE_KEYS.WISHLIST) {
        setWishlistIds(readStorage(STORAGE_KEYS.WISHLIST, []));
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const toggleWishlist = useCallback(
    (productId) => {
      const exists = wishlistIds.includes(productId);
      const next = exists
        ? wishlistIds.filter((id) => id !== productId)
        : [productId, ...wishlistIds];
      writeStorage(STORAGE_KEYS.WISHLIST, next);
      setWishlistIds(next);
      return !exists;
    },
    [wishlistIds]
  );

  const isWishlisted = useCallback(
    (productId) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  return (
    <WishlistContext.Provider value={{ wishlistIds, toggleWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}

