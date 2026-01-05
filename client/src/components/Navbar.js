import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

import logo from '../assets/images/logo.png';
import '../styles/components.css';
import '../styles/navbar-beauty.css';

const Navbar = () => {
    const [username, setUsername] = useState('');
    const [scrolled, setScrolled] = useState(false);
    const { cart } = useCart();
    const [adminName, setAdminName] = useState(null);
    const navigate = useNavigate();

    const cartCount = cart.reduce((total, item) => total + (item.quantity || 1), 0);

    useEffect(() => {
        const storedUser = localStorage.getItem('username');
        if (storedUser) setUsername(storedUser);

        const handleScroll = () => {
            const isScrolled = window.scrollY > 50;
            setScrolled(isScrolled);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const token = localStorage.getItem("adminToken");
        const name = localStorage.getItem("adminName");

        if (token && name) {
            setAdminName(name);
        } else {
            setAdminName(null);
        }
        }, []);

        const handleAdminLogout = () => {
            localStorage.removeItem("adminToken");
            localStorage.removeItem("adminName");
            navigate("/admin/login");
            window.location.reload();
            };



    return (
        <nav className={`beauty-navbar navbar navbar-expand-lg ${scrolled ? 'navbar-scrolled' : ''}`}>
            <div className="container-fluid">
                <Link className="navbar-brand beauty-brand d-flex align-items-center" to="/">
                    <div className="logo-wrapper">
                        <img src={logo} className="logo-img" alt="Logo" />
                        <span className="logo-glow"></span>
                    </div>
                    <div className="brand-text">
                        <span className="brand-name">Young Chemist</span>
                        <span className="brand-tagline">Premium Hair Products</span>
                    </div>
                </Link>
                <button 
                    className="navbar-toggler beauty-toggler" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#navbarNav" 
                    aria-controls="navbarNav" 
                    aria-expanded="false" 
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto align-items-center">
                        <li className="nav-item dropdown">
                            <button
                                className="nav-link beauty-nav-link dropdown-toggle"
                                type="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                            >
                                <span className="nav-icon">🧴</span>
                                Products
                            </button>
                            <ul className="dropdown-menu beauty-dropdown">
                                <li>
                                    <Link className="dropdown-item beauty-dropdown-item" to="/shampoo">
                                        <span className="dropdown-icon">🧴</span>
                                        <div>
                                            <div className="dropdown-title">Shampoo</div>
                                            <div className="dropdown-desc">Hair Cleansing</div>
                                        </div>
                                    </Link>
                                </li>
                                <li>
                                    <Link className="dropdown-item beauty-dropdown-item" to="/hair-oil">
                                        <span className="dropdown-icon">💧</span>
                                        <div>
                                            <div className="dropdown-title">Hair Oil</div>
                                            <div className="dropdown-desc">Nourish & Strengthen</div>
                                        </div>
                                    </Link>
                                </li>
                                <li>
                                    <Link className="dropdown-item beauty-dropdown-item" to="/conditioner">
                                        <span className="dropdown-icon">✨</span>
                                        <div>
                                            <div className="dropdown-title">Conditioner</div>
                                            <div className="dropdown-desc">Smooth & Soft</div>
                                        </div>
                                    </Link>
                                </li>
                                <li><hr className="dropdown-divider" /></li>
                                <li>
                                    <Link className="dropdown-item beauty-dropdown-item" to="/hair-mask">
                                        <span className="dropdown-icon">🌿</span>
                                        <div>
                                            <div className="dropdown-title">Hair Mask</div>
                                            <div className="dropdown-desc">Deep Treatment</div>
                                        </div>
                                    </Link>
                                </li>
                                <li>
                                    <Link className="dropdown-item beauty-dropdown-item" to="/serum">
                                        <span className="dropdown-icon">💫</span>
                                        <div>
                                            <div className="dropdown-title">Hair Serum</div>
                                            <div className="dropdown-desc">Frizz Control</div>
                                        </div>
                                    </Link>
                                </li>
                            </ul>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link beauty-nav-link" to="/offers">
                                <span className="nav-icon">🎁</span>
                                Offers
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link beauty-nav-link" to="/about">
                                <span className="nav-icon">ℹ️</span>
                                About
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link beauty-nav-link cart-link" to="/cart">
                                <span className="cart-wrapper">
                                    <span className="nav-icon">🛒</span>
                                    {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                                </span>
                                Cart
                            </Link>
                        </li>
                        <li className="nav-item separator">|</li>
                        
                        {username ? (
                            <>
                                <li className="nav-item">
                                    <span className="nav-link beauty-nav-link welcome-text">
                                        <span className="nav-icon">👋</span>
                                        <strong>{username}</strong>
                                    </span>
                                </li>
                                <li className="nav-item">
                                    <button
                                        className="nav-link beauty-nav-link logout-btn"
                                        type="button"
                                        onClick={() => {
                                            localStorage.clear();
                                            window.location.href = '/login';
                                        }}
                                    >
                                        <span className="nav-icon">🚪</span>
                                        Logout
                                    </button>
                                </li>
                            </>
                        ) : (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link beauty-nav-link login-link" to="/login">
                                        <span className="nav-icon">🔐</span>
                                        Login
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link beauty-nav-link signup-link" to="/signup">
                                        <span className="nav-icon">✨</span>
                                        Sign Up
                                    </Link>
                                </li>


                                {/* ADMIN SECTION */}
                                
                                {adminName ? (
                                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                    <span
                                    className="nav-link beauty-nav-link logout-btn" type="button">
                                    👤 {adminName}
                                    </span>

                                    <button onClick={handleAdminLogout} className="nav-link beauty-nav-link logout-btn"type="button">
                                    <span className="nav-icon">🚪</span>
                                                                        Logout
                                    </button>
                                </div>
                                ) : (
                                <Link to="/admin/login" className="nav-link beauty-nav-link signup-link">
                                                                        <span className="nav-icon">✨</span>
                                                                        Admin
                                                                    </Link>
                                )}
                               
                                
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
