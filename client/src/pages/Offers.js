import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import '../styles/category-page.css';

const Offers = () => {
    // Get products with discounts
    const offerProducts = products.filter(p => p.originalPrice && p.originalPrice > p.price);

    return (
        <>
            <Navbar />
            <div className="category-page">
                <div className="category-header">
                    <div className="container">
                        <nav aria-label="breadcrumb" className="breadcrumb-nav">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                                <li className="breadcrumb-item active">Special Offers</li>
                            </ol>
                        </nav>
                        <h1 className="category-title">Special Offers</h1>
                        <p className="category-subtitle">Get amazing discounts on premium hair care products</p>
                    </div>
                </div>

                <div className="container mt-4">
                    {offerProducts.length > 0 ? (
                        <div className="products-grid">
                            <div className="row">
                                {offerProducts.map((product) => (
                                    <div key={product._id} className="col-6 col-md-4 col-lg-3 mb-4">
                                        <ProductCard {...product} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="no-products">
                            <div className="no-products-icon">🎁</div>
                            <h3>No offers available at the moment</h3>
                            <p>Check back soon for exciting deals!</p>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default Offers;

