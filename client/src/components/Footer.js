import React from 'react';
import { Link } from 'react-router-dom';
import facebookIcon from '../assets/images/facebook.png';
import instagramIcon from '../assets/images/insta.png';
import linkedinIcon from '../assets/images/linkedin.png';
import twitterIcon from '../assets/images/twitter.png';
import youtubeIcon from '../assets/images/Youtube-icon.png';
import '../styles/components.css';
import '../styles/footer-beauty.css';

const Footer = () => {
    return (
        <footer className="beauty-footer">
            <div className="footer-wave"></div>
            <div className="container">
                <div className="row footer-content">
                    {/* Brand Section */}
                    <div className="col-lg-4 col-md-6 mb-4 mb-md-0">
                        <div className="footer-brand">
                            <h3 className="brand-title">
                                <span className="brand-icon">✨</span>
                                Beauty Care
                            </h3>
                            <p className="brand-tagline">Premium Hair Products for Your Best Look</p>
                            <p className="brand-description">
                                We offer the finest selection of chemical-free, natural hair care products 
                                to nourish and transform your hair.
                            </p>
                            <div className="social-links">
                                <h5 className="social-title">Follow Us</h5>
                                <div className="social-icons">
                                    <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon facebook">
                                        <img src={facebookIcon} alt="Facebook" />
                                    </a>
                                    <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon instagram">
                                        <img src={instagramIcon} alt="Instagram" />
                                    </a>
                                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon twitter">
                                        <img src={twitterIcon} alt="Twitter" />
                                    </a>
                                    <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="social-icon youtube">
                                        <img src={youtubeIcon} alt="YouTube" />
                                    </a>
                                    <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon linkedin">
                                        <img src={linkedinIcon} alt="LinkedIn" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="col-lg-2 col-md-6 mb-4 mb-md-0">
                        <h5 className="footer-heading">Quick Links</h5>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/shampoo">Shampoo</Link></li>
                            <li><Link to="/hair-oil">Hair Oil</Link></li>
                            <li><Link to="/conditioner">Conditioner</Link></li>
                            <li><Link to="/offers">Special Offers</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div className="col-lg-2 col-md-6 mb-4 mb-md-0">
                        <h5 className="footer-heading">Categories</h5>
                        <ul className="footer-links">
                            <li><Link to="/hair-mask">Hair Mask</Link></li>
                            <li><Link to="/serum">Hair Serum</Link></li>
                            <li><Link to="/treatment">Hair Treatment</Link></li>
                            <li><Link to="/organic">Organic Products</Link></li>
                            <li><Link to="/premium">Premium Range</Link></li>
                            <li><Link to="/new-arrivals">New Arrivals</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="col-lg-4 col-md-6">
                        <h5 className="footer-heading">Contact Us</h5>
                        <div className="contact-info">
                            <div className="contact-item">
                                <span className="contact-icon">📞</span>
                                <div>
                                    <strong>24X7 Customer Care</strong>
                                    <p>98257 59066</p>
                                    <small>(Toll Free Number, India)</small>
                                </div>
                            </div>
                            <div className="contact-item">
                                <span className="contact-icon">✉️</span>
                                <div>
                                    <strong>Email Us</strong>
                                    <p>
                                        <a href="mailto:savaliyanaitik74@gmail.com">
                                            savaliyanaitik74@gmail.com
                                        </a>
                                    </p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <span className="contact-icon">📍</span>
                                <div>
                                    <strong>Visit Our Store</strong>
                                    <p>Find us on Google Maps</p>
                                </div>
                            </div>
                        </div>

                        {/* Newsletter */}
                        <div className="newsletter">
                            <h5 className="newsletter-title">Subscribe to Newsletter</h5>
                            <p className="newsletter-desc">Get exclusive offers and updates</p>
                            <div className="newsletter-form">
                                <input 
                                    type="email" 
                                    placeholder="Enter your email" 
                                    className="newsletter-input"
                                />
                                <button className="newsletter-btn">Subscribe</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="footer-bottom">
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <p className="copyright">
                                &copy; {new Date().getFullYear()} Beauty Care. All rights reserved.
                            </p>
                        </div>
                        <div className="col-md-6 text-md-end">
                            <div className="footer-policies">
                                <Link to="/privacy">Privacy Policy</Link>
                                <span className="separator">|</span>
                                <Link to="/terms">Terms of Service</Link>
                                <span className="separator">|</span>
                                <Link to="/shipping">Shipping Info</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
