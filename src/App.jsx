import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ToastProvider } from './context/ToastContext';
import { ProductProvider } from './context/ProductContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { OrderProvider } from './context/OrderContext';
import { ReviewProvider } from './context/ReviewContext';
import { AdminAuthProvider } from './context/AdminAuthContext';
import ToastContainer from './components/common/ToastContainer';

import StoreLayout from './layouts/StoreLayout';
import HomePage from './pages/storefront/HomePage';
import ProductDetailsPage from './pages/storefront/ProductDetailsPage';
import CartPage from './pages/storefront/CartPage';
import CheckoutPage from './pages/storefront/CheckoutPage';
import OrdersPage from './pages/storefront/OrdersPage';
import WishlistPage from './pages/storefront/WishlistPage';

import AdminLayout from './layouts/AdminLayout';
import AdminOverviewPage from './pages/admin/AdminOverviewPage';
import AdminProductsPage from './pages/admin/AdminProductsPage';
import AdminProductFormPage from './pages/admin/AdminProductFormPage';
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage';
import AdminOrdersPage from './pages/admin/AdminOrdersPage';
import AdminReviewsPage from './pages/admin/AdminReviewsPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <ProductProvider>
          <CartProvider>
            <WishlistProvider>
              <OrderProvider>
                <ReviewProvider>
                  <AdminAuthProvider>
                    <BrowserRouter>
                      <ToastContainer />
                      <Routes>
                        {/* Customer Storefront */}
                        <Route path="/" element={<StoreLayout />}>
                          <Route index element={<HomePage />} />
                          <Route path="product/:id" element={<ProductDetailsPage />} />
                          <Route path="cart" element={<CartPage />} />
                          <Route path="checkout" element={<CheckoutPage />} />
                          <Route path="orders" element={<OrdersPage />} />
                          <Route path="wishlist" element={<WishlistPage />} />
                        </Route>

                        {/* Store Owner Admin Dashboard */}
                        <Route path="/admin" element={<AdminLayout />}>
                          <Route index element={<AdminOverviewPage />} />
                          <Route path="products" element={<AdminProductsPage />} />
                          <Route path="products/new" element={<AdminProductFormPage />} />
                          <Route path="products/edit/:id" element={<AdminProductFormPage />} />
                          <Route path="categories" element={<AdminCategoriesPage />} />
                          <Route path="orders" element={<AdminOrdersPage />} />
                          <Route path="reviews" element={<AdminReviewsPage />} />
                        </Route>

                        <Route path="*" element={<Navigate to="/" replace />} />
                      </Routes>
                    </BrowserRouter>
                  </AdminAuthProvider>
                </ReviewProvider>
              </OrderProvider>
            </WishlistProvider>
          </CartProvider>
        </ProductProvider>
      </ToastProvider>
    </MotionConfig>
  );
}

