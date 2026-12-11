import Layout from './components/layout/Layout';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import HomePageProduct from './pages/HomePageProduct.tsx';
import AboutPage from './pages/AboutPage.tsx';
import ProductDetail from './pages/ProductDetail.tsx';
import WishlistPage from './pages/WishlistPage.tsx';
import CartPage from './pages/CartPage.tsx';
import CheckoutPage from './pages/CheckoutPage.tsx';
import VideoPage from './pages/VideoPage';
import Login from './pages/Login';
import Register from './pages/Register';
import BlogPage from './pages/BlogPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import ContactPage from './pages/ContactPage';
import BlogDetail from './pages/BlogDetail';

export default function App() {
  return (
      <BrowserRouter><Layout><Routes>
        <Route path="/" element={<HomePageProduct />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/gioi-thieu" element={<AboutPage />} />
        <Route path="/san-pham" element={<HomePageProduct />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-history" element={<OrderHistoryPage />} />
        <Route path="/video" element={<VideoPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/lien-he" element={<ContactPage />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="*" element={<div className="container py-5">Không tìm thấy trang.</div>} />
      </Routes></Layout></BrowserRouter>
  );
}