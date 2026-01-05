import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import '../styles/components.css';
import '../styles/home-beauty.css';
import '../styles/pages.css';

const Home = () => {
    useEffect(() => {
        // Initialize any JavaScript functions that run on page load
        // For example, if you had an 'init()' function in scripts.js
        // You would call it here or integrate its logic directly.
        const fadeElements = document.getElementsByClassName('fade-in');
        checkVisibility(fadeElements);
        window.onscroll = () => {
            checkVisibility(fadeElements);
        };

        return () => {
            window.onscroll = null;
        };
    }, []);

    const checkVisibility = (elements) => {
        const windowHeight = window.innerHeight;
        const scrollY = window.scrollY;

        for (let i = 0; i < elements.length; i++) {
            const elementOffset = elements[i].getBoundingClientRect().top + scrollY;

            if (scrollY + windowHeight > elementOffset + 100) {
                elements[i].classList.add('visible');
            }
        }
    };

    return (
        <>
            <Navbar />
            <div id="carouselExampleIndicators" className="carousel slide mt-5 beauty-carousel" data-bs-ride="carousel">
            {/* Indicators */}
            <div className="carousel-indicators">
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
            </div>

            <div className="carousel-inner">
                <div className="carousel-item active">
                    <div className="beauty-slide beauty-slide-1">
                        <div className="slide-content">
                            <h2 className="slide-title">Premium Hair Care Collection</h2>
                            <p className="slide-subtitle">Transform your hair with our natural, chemical-free products</p>
                            <button className="shop-now-btn">Shop Now</button>
                        </div>
                        <div className="slide-decoration">
                            <div className="floating-bottle">🧴</div>
                            <div className="floating-bottle">💧</div>
                            <div className="floating-bottle">✨</div>
                        </div>
                    </div>
                </div>

                <div className="carousel-item">
                    <div className="beauty-slide beauty-slide-2">
                        <div className="slide-content">
                            <h2 className="slide-title">Nourish & Shine</h2>
                            <p className="slide-subtitle">Professional-grade shampoos and conditioners for every hair type</p>
                            <button className="shop-now-btn">Explore Products</button>
                        </div>
                        <div className="slide-decoration">
                            <div className="floating-bottle">🌿</div>
                            <div className="floating-bottle">🌸</div>
                            <div className="floating-bottle">💫</div>
                        </div>
                    </div>
                </div>

                <div className="carousel-item">
                    <div className="beauty-slide beauty-slide-3">
                        <div className="slide-content">
                            <h2 className="slide-title">Special Offers</h2>
                            <p className="slide-subtitle">Up to 40% off on premium hair oils and treatments</p>
                            <button className="shop-now-btn">View Offers</button>
                        </div>
                        <div className="slide-decoration">
                            <div className="floating-bottle">🎁</div>
                            <div className="floating-bottle">💝</div>
                            <div className="floating-bottle">⭐</div>
                        </div>
                    </div>
                </div>
            </div>

            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>


            <br />
            <br />

            <h2 className="text-center fade-in beauty-section-title">Shop by Category</h2>
            <div className="container mt-4">
                <div className="row">
                    <div className="col-6 col-md-4 col-lg-2">
                        <Link to="/shampoo" className="beauty-category-card card text-center card-link">
                            <div className="category-icon">🧴</div>
                            <h5>Shampoo</h5>
                            <p className="category-desc">Hair Cleansing</p>
                        </Link>
                    </div>
                    <div className="col-6 col-md-4 col-lg-2">
                        <Link to="/hair-oil" className="beauty-category-card card text-center card-link">
                            <div className="category-icon">💧</div>
                            <h5>Hair Oil</h5>
                            <p className="category-desc">Nourish & Strengthen</p>
                        </Link>
                    </div>
                    <div className="col-6 col-md-4 col-lg-2">
                        <Link to="/conditioner" className="beauty-category-card card text-center card-link">
                            <div className="category-icon">✨</div>
                            <h5>Conditioner</h5>
                            <p className="category-desc">Smooth & Soft</p>
                        </Link>
                    </div>
                    <div className="col-6 col-md-4 col-lg-2">
                        <Link to="/hair-mask" className="beauty-category-card card text-center card-link">
                            <div className="category-icon">🌿</div>
                            <h5>Hair Mask</h5>
                            <p className="category-desc">Deep Treatment</p>
                        </Link>
                    </div>
                    <div className="col-6 col-md-4 col-lg-2">
                        <Link to="/serum" className="beauty-category-card card text-center card-link">
                            <div className="category-icon">💫</div>
                            <h5>Hair Serum</h5>
                            <p className="category-desc">Frizz Control</p>
                        </Link>
                    </div>
                    <div className="col-6 col-md-4 col-lg-2">
                        <Link to="/treatment" className="beauty-category-card card text-center card-link">
                            <div className="category-icon">🌸</div>
                            <h5>Hair Treatment</h5>
                            <p className="category-desc">Repair & Restore</p>
                        </Link>
                    </div>
                </div>
            </div>

            <br />

            <h2 className="text-center fade-in beauty-section-title">Special Offers</h2>
            <div className="container mt-4">
                <div className="beauty-offer-banner">
                    <div className="offer-content">
                        <div className="offer-badge">Limited Time</div>
                        <h3 className="offer-title">Buy 2 Get 1 Free</h3>
                        <p className="offer-subtitle">On all premium hair care products</p>
                        <button className="offer-btn">Shop Now</button>
                    </div>
                    <div className="offer-decoration">
                        <div className="offer-icon">🎁</div>
                        <div className="offer-icon">💝</div>
                    </div>
                </div>
            </div>
            <br />
            <br />
            <h2 className="text-center fade-in beauty-section-title">Featured Products</h2>
            <div className="container mt-4">
                <div className="row">
                    {products.slice(0,10).map((product) => (
                        <div key={product._id} className="col-6 col-md-4 col-lg-3 mb-4">
                            <ProductCard {...product} />
                        </div>
                    ))}
                </div>
            </div>
            <br />
            <br />
            <br />

            <h2 className="text-center fade-in beauty-section-title">Our Location</h2>
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <a href="https://www.google.com/maps/place/Young+chemist/@22.8989954,72.42433,17z/data=!3m1!4b1!4m6!3m5!1s0x395e912cf95b60b7:0xe37d5fd7d6390d50!8m2!3d22.8989954!4d72.4269049!16s%2Fg%2F11khlhsjdh!5m1!1e4?authuser=0&entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer">
                            <img src={require('../assets/images/map.png')} width="100%" height="450" style={{ border: 0, borderRadius: '1%', cursor: 'pointer' }} alt="Our Location" />
                        </a>
                    </div>
                </div>
            </div>
            <br />
            <br />
            <br />
            <Footer />
        </>
    );
};

export default Home;
