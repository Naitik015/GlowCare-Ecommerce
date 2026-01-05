import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/category-page.css';

const About = () => {
    return (
        <>
            <Navbar />
            <div className="category-page">
                <div className="category-header">
                    <div className="container">
                        <nav aria-label="breadcrumb" className="breadcrumb-nav">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                                <li className="breadcrumb-item active">About Us</li>
                            </ol>
                        </nav>
                        <h1 className="category-title">About Beauty Care</h1>
                        <p className="category-subtitle">Your trusted partner for premium hair care products</p>
                    </div>
                </div>

                <div className="container mt-4">
                    <div className="row">
                        <div className="col-md-8 mx-auto">
                            <div className="about-content" style={{ background: 'white', padding: '40px', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
                                <h2>Welcome to Beauty Care</h2>
                                <p>
                                    Beauty Care is your one-stop destination for premium hair care products. 
                                    We specialize in providing high-quality, natural, and chemical-free hair care 
                                    solutions that nourish, strengthen, and transform your hair.
                                </p>
                                
                                <h3>Our Mission</h3>
                                <p>
                                    Our mission is to provide customers with the finest hair care products that 
                                    combine natural ingredients with modern technology. We believe in offering 
                                    products that are not only effective but also safe for your hair and scalp.
                                </p>
                                
                                <h3>Why Choose Us?</h3>
                                <ul>
                                    <li>100% Authentic Products</li>
                                    <li>Natural and Chemical-Free Formulas</li>
                                    <li>Competitive Prices</li>
                                    <li>Fast and Secure Delivery</li>
                                    <li>24/7 Customer Support</li>
                                    <li>Easy Returns and Exchanges</li>
                                </ul>
                                
                                <h3>Contact Us</h3>
                                <p>
                                    <strong>Phone:</strong> 98257 59066 (Toll Free)<br />
                                    <strong>Email:</strong> savaliyanaitik74@gmail.com<br />
                                    <strong>Hours:</strong> 24X7 Customer Care
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default About;


