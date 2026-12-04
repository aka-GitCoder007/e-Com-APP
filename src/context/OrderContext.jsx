import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  STORAGE_KEYS,
  initializeStoreData,
  readStorage,
  writeStorage,
} from '../services/storageService';
import { SAMPLE_ORDERS } from '../data/sampleOrders';
import { generateId } from '../utils/helpers';

const OrderContext = createContext(null);

export const ORDER_STATUSES = ['Pending', 'Confirmed', 'Shipped', 'Delivered'];

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    initializeStoreData();
    return readStorage(STORAGE_KEYS.ORDERS, SAMPLE_ORDERS);
  });

  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === STORAGE_KEYS.ORDERS) {
        setOrders(readStorage(STORAGE_KEYS.ORDERS, []));
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const placeOrder = useCallback(
    ({ customerDetails, items, subtotal, discount, total, paymentMethod }) => {
      const newOrder = {
        orderId: generateId('ORD'),
        customerDetails,
        items,
        subtotal,
        discount,
        total,
        paymentMethod,
        orderStatus: 'Pending',
        createdAt: new Date().toISOString(),
        isDemo: false,
      };
      const next = [newOrder, ...orders];
      const res = writeStorage(STORAGE_KEYS.ORDERS, next);
      if (res.ok) {
        setOrders(next);
        return { ok: true, order: newOrder };
      }
      return res;
    },
    [orders]
  );

  const updateOrderStatus = useCallback(
    (orderId, newStatus) => {
      const next = orders.map((o) =>
        o.orderId === orderId ? { ...o, orderStatus: newStatus } : o
      );
      const res = writeStorage(STORAGE_KEYS.ORDERS, next);
      if (res.ok) setOrders(next);
      return res;
    },
    [orders]
  );

  return (
    <OrderContext.Provider value={{ orders, placeOrder, updateOrderStatus }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrders must be used within OrderProvider');
  return ctx;
}

