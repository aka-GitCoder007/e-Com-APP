import { SAMPLE_CATEGORIES } from '../data/sampleCategories';
import { SAMPLE_PRODUCTS } from '../data/sampleProducts';
import { SAMPLE_ORDERS } from '../data/sampleOrders';
import { SAMPLE_REVIEWS } from '../data/sampleReviews';

export const STORAGE_KEYS = {
  INITIALIZED: 'atelier_v1_initialized',
  PRODUCTS: 'atelier_v1_products',
  CATEGORIES: 'atelier_v1_categories',
  CART: 'atelier_v1_cart',
  WISHLIST: 'atelier_v1_wishlist',
  ORDERS: 'atelier_v1_orders',
  REVIEWS: 'atelier_v1_reviews',
  ADMIN_SESSION: 'atelier_v1_admin_session',
};

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Error reading LocalStorage key "${key}":`, err);
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return { ok: true };
  } catch (err) {
    console.error(`Error writing LocalStorage key "${key}":`, err);
    if (err && (err.name === 'QuotaExceededError' || err.code === 22)) {
      return {
        ok: false,
        error:
          'Browser storage limit reached. Please remove unused products or use smaller images.',
      };
    }
    return { ok: false, error: 'Failed to save data to browser storage.' };
  }
}

/**
 * Initialize demonstration data only on first visit or when required data is missing.
 * Never overwrites existing owner-created products on refresh.
 */
export function initializeStoreData() {
  const existingProducts = window.localStorage.getItem(STORAGE_KEYS.PRODUCTS);
  const existingCategories = window.localStorage.getItem(STORAGE_KEYS.CATEGORIES);
  const existingOrders = window.localStorage.getItem(STORAGE_KEYS.ORDERS);
  const existingReviews = window.localStorage.getItem(STORAGE_KEYS.REVIEWS);

  if (existingProducts === null) {
    writeStorage(STORAGE_KEYS.PRODUCTS, SAMPLE_PRODUCTS);
  }
  if (existingCategories === null) {
    writeStorage(STORAGE_KEYS.CATEGORIES, SAMPLE_CATEGORIES);
  }
  if (existingOrders === null) {
    writeStorage(STORAGE_KEYS.ORDERS, SAMPLE_ORDERS);
  }
  if (existingReviews === null) {
    writeStorage(STORAGE_KEYS.REVIEWS, SAMPLE_REVIEWS);
  }
  if (window.localStorage.getItem(STORAGE_KEYS.CART) === null) {
    writeStorage(STORAGE_KEYS.CART, []);
  }
  if (window.localStorage.getItem(STORAGE_KEYS.WISHLIST) === null) {
    writeStorage(STORAGE_KEYS.WISHLIST, []);
  }

  window.localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
}

