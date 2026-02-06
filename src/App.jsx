import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import Navbar from './components/Navbar';
import Account from './components/Account';
import ForgotPassword from './components/ForgotPassword';
import CreateAccount from './components/CreateAccount';
import About from './pages/About';
import Home from './pages/Home';
import Footer from './pages/Footer';
import Contact from './pages/Contact';
import Faqs from './pages/Faqs';
import PrivacyPolicy from './pages/PrivacyPolicy';
import RefundPolicy from './pages/RefundPolicy';
import StoreLocation from './pages/StoreLocation';
import ShippingReturn from './pages/ShippingReturn';
import TermsCondition from './pages/TermsCondition';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import ScrollToTop from './components/ScrollToTop';
import Toast from './components/Toast';
import Wishlist from './pages/Wishlist';
import CartDrawer from './components/CartDrawer';
import MobileNavbar from './components/MobileNavbar';
import Cart from './pages/Cart';

import Earrings from './pages/Shop/Earrings';
import Necklace from './pages/Shop/Necklace';
import Rings from './pages/Shop/Rings';
import Bracelets from './pages/Shop/Bracelets';
import Collection from './pages/Collection';
import ProductDetailsPage from './components/productDetailsPage';


import Col14k from './pages/collectionPages/Col14k';
import Col18k from './pages/collectionPages/Col18k';
import Col22k from './pages/collectionPages/Col22k';
import Col24k from './pages/collectionPages/Col24k';
import Bengles from './pages/collectionPages/Bengles';
import BestSellerCol from './pages/collectionPages/BestSeller';
import BreceletsCol from './pages/collectionPages/Brecelets';
import Brooch from './pages/collectionPages/Brooch';
import Chain from './pages/collectionPages/Chain';
import Diamond from './pages/collectionPages/Diamond';
import Diamonds from './pages/collectionPages/Diamonds';
import Earring from './pages/collectionPages/Earring';
import EarringsCol from './pages/collectionPages/EarringsCol';
import Gold from './pages/collectionPages/Gold';
import Jewelry from './pages/collectionPages/Jewelry';
import Meenakari from './pages/collectionPages/Meenakari';
import Necklece from './pages/collectionPages/Necklece';
import Neckleces from './pages/collectionPages/Neckleces';
import NewProduct from './pages/collectionPages/NewProduct';
import NosePins from './pages/collectionPages/NosePins';
import Pendants from './pages/collectionPages/Pendants';
import Pendant from './pages/collectionPages/Pendant';
import PlatinumRing from './pages/collectionPages/PlatinumRing';
import RoseGold from './pages/collectionPages/RoseGold';
import RingsCol from './pages/collectionPages/RingsCol';
import TrendingProduct from './pages/collectionPages/TrendingProduct';
import Checkout from './pages/Checkout';

import './App.css';

const AppContent = () => {
  const location = useLocation();
  const isCheckoutPage = location.pathname === '/checkout';

  return (
    <div className="app">
      {!isCheckoutPage && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/account" element={<Account />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/store-location" element={<StoreLocation />} />
        <Route path="/shipping-return" element={<ShippingReturn />} />
        <Route path="/terms-condition" element={<TermsCondition />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetail />} />

        <Route path="/shop/earrings" element={<Earrings />} />
        <Route path="/shop/necklace" element={<Necklace />} />
        <Route path="/shop/rings" element={<Rings />} />
        <Route path="/shop/bracelets" element={<Bracelets />} />
        <Route path="/product/:id" element={<ProductDetailsPage />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />

        <Route path="/collection/14k" element={<Col14k />} />
        <Route path="/collection/18k" element={<Col18k />} />
        <Route path="/collection/22k" element={<Col22k />} />
        <Route path="/collection/24k" element={<Col24k />} />
        <Route path="/collection/bengles" element={<Bengles />} />
        <Route path="/collection/bestseller" element={<BestSellerCol />} />
        <Route path="/collection/brecelets" element={<BreceletsCol />} />
        <Route path="/collection/brooch" element={<Brooch />} />
        <Route path="/collection/chain" element={<Chain />} />
        <Route path="/collection/diamond" element={<Diamond />} />
        <Route path="/collection/diamonds" element={<Diamonds />} />
        <Route path="/collection/earring" element={<Earring />} />
        <Route path="/collection/earrings" element={<EarringsCol />} />
        <Route path="/collection/gold" element={<Gold />} />
        <Route path="/collection/jewelry" element={<Jewelry />} />
        <Route path="/collection/meenakari" element={<Meenakari />} />
        <Route path="/collection/necklece" element={<Necklece />} />
        <Route path="/collection/neckleces" element={<Neckleces />} />
        <Route path="/collection/newproduct" element={<NewProduct />} />
        <Route path="/collection/nosepins" element={<NosePins />} />
        <Route path="/collection/pendants" element={<Pendants />} />
        <Route path="/collection/pendant" element={<Pendant />} />
        <Route path="/collection/platinumring" element={<PlatinumRing />} />
        <Route path="/collection/rosegold" element={<RoseGold />} />
        <Route path="/collection/rings" element={<RingsCol />} />
        <Route path="/collection/trendingproduct" element={<TrendingProduct />} />

      </Routes>
      {!isCheckoutPage && <Footer />}
      <Toast />
      <CartDrawer />
      {!isCheckoutPage && <MobileNavbar />}
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ShopProvider>
        <AppContent />
      </ShopProvider>
    </BrowserRouter>
  );
};

export default App;