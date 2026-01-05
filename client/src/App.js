import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import About from './pages/About';
import Cart from './pages/Cart';
import CategoryPage from './pages/CategoryPage';
import OrderSuccess from "./pages/OrderSuccess";
import Payment from "./pages/Pyment";
import AdminLogin from "./pages/AdminLogin";
import AdminOrders from "./pages/AdminOrders";

import Home from './pages/Home';
import Login from './pages/Login';
import Offers from './pages/Offers';
import ProductDetail from './pages/ProductDetail';
import Signup from './pages/Signup';
// Import your custom CSS files
import './styles/components.css';
import './styles/main.css';
import './styles/pages.css';

function App() {
    return (
        <><Router>
            <Routes>
                <Route path="/" element={<Home />} />
                {/* Beauty Product Category Routes */}
                <Route path="/shampoo" element={<CategoryPage />} />
                <Route path="/hair-oil" element={<CategoryPage />} />
                <Route path="/conditioner" element={<CategoryPage />} />
                <Route path="/hair-mask" element={<CategoryPage />} />
                <Route path="/serum" element={<CategoryPage />} />
                <Route path="/treatment" element={<CategoryPage />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/offers" element={<Offers />} />
                <Route path="/about" element={<About />} />
                {/* Legacy Routes */}
                <Route path="/cart" element={<Cart />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/orders" element={<AdminOrders />} />
                <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/payment" element={<Payment />} />
    <Route path="/order-success" element={<OrderSuccess />} />
</Routes>
            
            </Router></>
    );
}

export default App;
