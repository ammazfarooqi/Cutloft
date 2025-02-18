import './App.css';
import './main.scss';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProductPage from './Pages/ProductPage';
import ShoppingCart from './Pages/ShoppingCart';
import Women from './Pages/Women';
import New from './Pages/New';
import Checkout from './Pages/Checkout';
import Contact from './Pages/Contact';
import OrderTracking from './Pages/OrderTracking';

function App() {
  return (
    <BrowserRouter>
      <Routes>
      <Route path="/new" element={<New />} />
        <Route path="/women" element={<Women />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/shopping-cart" element={<ShoppingCart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/order-tracking" element={<OrderTracking/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
