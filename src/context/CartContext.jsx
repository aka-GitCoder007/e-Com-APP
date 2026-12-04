import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS, readStorage, writeStorage } from '../services/storageService';
import { useProducts } from './ProductContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { products } = useProducts();
  const [cartItems, setCartItems] = useState(() => readStorage(STORAGE_KEYS.CART, []));

  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === STORAGE_KEYS.CART) {
        setCartItems(readStorage(STORAGE_KEYS.CART, []));
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const persistCart = useCallback((next) => {
    writeStorage(STORAGE_KEYS.CART, next);
    setCartItems(next);
  }, []);

  const addToCart = useCallback(
    (product, selectedSize, selectedColor, quantity = 1) => {
      if (!product || !product.available) return false;
      const size = selectedSize || product.sizes?.[0] || 'Standard';
      const color = selectedColor || product.colors?.[0] || 'Default';

      const existingIndex = cartItems.findIndex(
        (item) =>
          item.productId === product.id &&
          item.selectedSize === size &&
          item.selectedColor === color
      );

      let next;
      if (existingIndex > -1) {
        next = cartItems.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        next = [
          ...cartItems,
          {
            productId: product.id,
            quantity,
            selectedSize: size,
            selectedColor: color,
          },
        ];
      }
      persistCart(next);
      return true;
    },
    [cartItems, persistCart]
  );

  const removeFromCart = useCallback(
    (productId, selectedSize, selectedColor) => {
      const next = cartItems.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.selectedSize === selectedSize &&
            item.selectedColor === selectedColor
          )
      );
      persistCart(next);
    },
    [cartItems, persistCart]
  );

  const updateQuantity = useCallback(
    (productId, selectedSize, selectedColor, delta) => {
      const next = cartItems
        .map((item) => {
          if (
            item.productId === productId &&
            item.selectedSize === selectedSize &&
            item.selectedColor === selectedColor
          ) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
      persistCart(next);
    },
    [cartItems, persistCart]
  );

  const clearCart = useCallback(() => {
    persistCart([]);
  }, [persistCart]);

  // Enrich cart items with live product data so deleted or unavailable items are handled safely
  const enrichedCart = useMemo(() => {
    return cartItems
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null; // Safely exclude deleted products
        return {
          ...item,
          product,
        };
      })
      .filter(Boolean);
  }, [cartItems, products]);

  const totals = useMemo(() => {
    let subtotal = 0;
    let total = 0;
    let itemCount = 0;
    let hasUnavailableItems = false;

    for (const entry of enrichedCart) {
      const qty = entry.quantity;
      itemCount += qty;
      if (!entry.product.available) {
        hasUnavailableItems = true;
      }
      const orig = Number(entry.product.originalPrice) || Number(entry.product.sellingPrice);
      const sell = Number(entry.product.sellingPrice);
      subtotal += orig * qty;
      total += sell * qty;
    }

    const discount = Math.max(0, subtotal - total);
    return {
      subtotal,
      discount,
      total,
      itemCount,
      hasUnavailableItems,
    };
  }, [enrichedCart]);

  return (
    <CartContext.Provider
      value={{
        cartItems: enrichedCart,
        totals,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

