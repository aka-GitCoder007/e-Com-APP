import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  STORAGE_KEYS,
  initializeStoreData,
  readStorage,
  writeStorage,
} from '../services/storageService';
import { generateId } from '../utils/helpers';
import { SAMPLE_CATEGORIES } from '../data/sampleCategories';
import { SAMPLE_PRODUCTS } from '../data/sampleProducts';

const ProductContext = createContext(null);

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(() => {
    initializeStoreData();
    return readStorage(STORAGE_KEYS.PRODUCTS, SAMPLE_PRODUCTS);
  });

  const [categories, setCategories] = useState(() => {
    initializeStoreData();
    return readStorage(STORAGE_KEYS.CATEGORIES, SAMPLE_CATEGORIES);
  });

  // Keep multiple browser tabs synchronized automatically
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === STORAGE_KEYS.PRODUCTS) {
        setProducts(readStorage(STORAGE_KEYS.PRODUCTS, []));
      } else if (e.key === STORAGE_KEYS.CATEGORIES) {
        setCategories(readStorage(STORAGE_KEYS.CATEGORIES, []));
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const persistProducts = useCallback((nextProducts) => {
    const res = writeStorage(STORAGE_KEYS.PRODUCTS, nextProducts);
    if (res.ok) {
      setProducts(nextProducts);
    }
    return res;
  }, []);

  const addProduct = useCallback(
    (productData) => {
      const newProduct = {
        ...productData,
        id: generateId('PRD'),
        originalPrice: Number(productData.originalPrice) || Number(productData.sellingPrice),
        sellingPrice: Number(productData.sellingPrice),
        rating: Number(productData.rating) || 4.5,
        available: productData.available !== undefined ? Boolean(productData.available) : true,
        featured: Boolean(productData.featured),
        createdAt: new Date().toISOString(),
      };
      const next = [newProduct, ...products];
      const res = persistProducts(next);
      return res.ok ? { ok: true, product: newProduct } : res;
    },
    [products, persistProducts]
  );

  const updateProduct = useCallback(
    (id, updates) => {
      const next = products.map((p) =>
        p.id === id
          ? {
              ...p,
              ...updates,
              originalPrice:
                updates.originalPrice !== undefined
                  ? Number(updates.originalPrice) || Number(updates.sellingPrice ?? p.sellingPrice)
                  : p.originalPrice,
              sellingPrice:
                updates.sellingPrice !== undefined ? Number(updates.sellingPrice) : p.sellingPrice,
            }
          : p
      );
      return persistProducts(next);
    },
    [products, persistProducts]
  );

  const deleteProduct = useCallback(
    (id) => {
      const next = products.filter((p) => p.id !== id);
      return persistProducts(next);
    },
    [products, persistProducts]
  );

  const toggleProductAvailability = useCallback(
    (id) => {
      const next = products.map((p) =>
        p.id === id ? { ...p, available: !p.available } : p
      );
      return persistProducts(next);
    },
    [products, persistProducts]
  );

  const updateProductRating = useCallback(
    (productId, avgRating) => {
      const next = products.map((p) =>
        p.id === productId ? { ...p, rating: Number(avgRating.toFixed(1)) } : p
      );
      return persistProducts(next);
    },
    [products, persistProducts]
  );

  const toggleCategoryActive = useCallback(
    (categoryId) => {
      const next = categories.map((c) =>
        c.categoryId === categoryId ? { ...c, active: !c.active } : c
      );
      const res = writeStorage(STORAGE_KEYS.CATEGORIES, next);
      if (res.ok) setCategories(next);
      return res;
    },
    [categories]
  );

  const addCategory = useCallback(
    (name, image) => {
      const trimmed = name.trim();
      if (!trimmed) return { ok: false, error: 'Category name is required.' };
      if (categories.some((c) => c.name.toLowerCase() === trimmed.toLowerCase())) {
        return { ok: false, error: 'Category already exists.' };
      }
      const newCat = {
        categoryId: generateId('CAT'),
        name: trimmed,
        image:
          image ||
          'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80',
        active: true,
      };
      const next = [...categories, newCat];
      const res = writeStorage(STORAGE_KEYS.CATEGORIES, next);
      if (res.ok) setCategories(next);
      return res;
    },
    [categories]
  );

  return (
    <ProductContext.Provider
      value={{
        products,
        categories,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleProductAvailability,
        updateProductRating,
        toggleCategoryActive,
        addCategory,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error('useProducts must be used within ProductProvider');
  return ctx;
}

