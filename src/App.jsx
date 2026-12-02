import { BrowserRouter, Routes, Route } from 'react-router';

import { AuthProvider } from './features/auth/context/AuthProvider';
import { CartProvider } from './features/cart/context/CartProvider';
import ProtectedRoute from './features/auth/components/ProtectedRoute/ProtectedRoute';
import MainLayout from './layout/MainLayout/MainLayout';

import HomePage from './pages/HomePage/HomePage';
import CategoryPage from './pages/CategoryPage/CategoryPage';
import ProductDetailPage from './pages/ProductDetailPage/ProductDetailPage';
import CartPage from './pages/CartPage/CartPage';
import LoginPage from './pages/LoginPage/LoginPage';
import RegisterPage from './pages/RegisterPage/RegisterPage';
import CheckoutPage from './pages/CheckoutPage/CheckoutPage';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';
// import AdminPage from './pages/AdminPage/AdminPage';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path='/' element={<HomePage />} />
              <Route path='/category/:categoryId' element={<CategoryPage />} />
              <Route path='/item/:itemId' element={<ProductDetailPage />} />
              <Route path='/cart' element={<CartPage />} />
              <Route path='/login' element={<LoginPage />} />
              <Route path='/register' element={<RegisterPage />} />

              <Route element={<ProtectedRoute />}>
                <Route path='/checkout' element={<CheckoutPage />} />
              </Route>

              <Route path='*' element={<NotFoundPage />} />
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
