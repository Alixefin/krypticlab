import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

// User Pages
import Welcome from './pages/user/Welcome';
import Login from './pages/user/Login';
import Signup from './pages/user/Signup';
import Home from './pages/user/Home';
import Shop from './pages/user/Shop';
import ProductDetail from './pages/user/ProductDetail';
import Cart from './pages/user/Cart';
import Checkout from './pages/user/Checkout';
import Wishlist from './pages/user/Wishlist';
import Account from './pages/user/Account';
import OrderTracking from './pages/user/OrderTracking';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import Products from './pages/admin/Products';
import Orders from './pages/admin/Orders';
import Promotions from './pages/admin/Promotions';
import Users from './pages/admin/Users';

// Components
import BottomNav from './components/common/BottomNav';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <Routes>
              {/* User Routes */}
              <Route path="/" element={<><Home /><BottomNav /></>} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/home" element={<><Home /><BottomNav /></>} />
              <Route path="/shop" element={<><Shop /><BottomNav /></>} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/wishlist" element={<><Wishlist /><BottomNav /></>} />
              <Route path="/account" element={<><Account /><BottomNav /></>} />
              <Route path="/orders" element={<OrderTracking />} />
              <Route path="/orders/track" element={<OrderTracking />} />

              {/* Placeholder routes for account subpages */}
              <Route path="/account/*" element={<><Account /><BottomNav /></>} />

              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="products" element={<Products />} />
                <Route path="orders" element={<Orders />} />
                <Route path="promotions" element={<Promotions />} />
                <Route path="users" element={<Users />} />
              </Route>

              {/* Catch all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
