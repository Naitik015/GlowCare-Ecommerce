import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { getProductById, getRelatedProducts } from '../data/products';
import { useCart } from '../context/CartContext';
import '../styles/product-detail.css';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const product = getProductById(id);
    const relatedProducts = getRelatedProducts(id);
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(0);
    const [activeTab, setActiveTab] = useState('description');

    if (!product) {
        return (
            <>
                <Navbar />
                <div className="container text-center py-5">
                    <h2>Product not found</h2>
                    <Link to="/" className="btn btn-primary">Go to Home</Link>
                </div>
                <Footer />
            </>
        );
    }

    const images = [
        product.image,
        product.image,
        product.image,
        product.image
    ];

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addToCart(product);
        }
    };

    const handleBuyNow = () => {
        handleAddToCart();
        navigate('/cart');
    };

    const discount = product.originalPrice 
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
        : null;

    return (
        <>
            <Navbar />
            <div className="product-detail-page">
                <div className="container">
                    <nav aria-label="breadcrumb" className="breadcrumb-nav">
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                            <li className="breadcrumb-item"><Link to={`/${product.category}`}>{product.category}</Link></li>
                            <li className="breadcrumb-item active">{product.name}</li>
                        </ol>
                    </nav>

                    <div className="row product-detail-content">
                        {/* Product Images */}
                        <div className="col-md-5">
                            <div className="product-images">
                                <div className="main-image">
                                    <img 
                                        src={images[selectedImage]} 
                                        alt={product.name}
                                        className="img-fluid"
                                    />
                                    {discount && (
                                        <span className="discount-badge-large">-{discount}% OFF</span>
                                    )}
                                    {product.badge && (
                                        <span className="product-badge-large">{product.badge}</span>
                                    )}
                                </div>
                                <div className="thumbnail-images">
                                    {images.map((img, index) => (
                                        <img
                                            key={index}
                                            src={img}
                                            alt={`${product.name} ${index + 1}`}
                                            className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                                            onClick={() => setSelectedImage(index)}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="col-md-7">
                            <div className="product-info">
                                <h1 className="product-title">{product.name}</h1>
                                
                                <div className="product-rating-section">
                                    <div className="rating-stars">
                                        {[...Array(5)].map((_, i) => (
                                            <span 
                                                key={i} 
                                                className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}
                                            >
                                                ★
                                            </span>
                                        ))}
                                    </div>
                                    <span className="rating-value">({product.rating})</span>
                                    <span className="reviews-count">{product.reviews} Reviews</span>
                                </div>

                                <div className="product-pricing">
                                    <span className="current-price">₹{product.price}</span>
                                    {product.originalPrice && (
                                        <>
                                            <span className="original-price">₹{product.originalPrice}</span>
                                            <span className="savings">You save ₹{product.originalPrice - product.price}</span>
                                        </>
                                    )}
                                </div>

                                {product.volume && (
                                    <div className="product-volume">
                                        <strong>Size:</strong> {product.volume}
                                    </div>
                                )}

                                <div className="product-description-short">
                                    <p>{product.details}</p>
                                </div>

                                <div className="product-benefits">
                                    <h5>Key Benefits:</h5>
                                    <ul>
                                        {product.benefits.map((benefit, index) => (
                                            <li key={index}>{benefit}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="quantity-selector">
                                    <label>Quantity:</label>
                                    <div className="quantity-controls">
                                        <button 
                                            className="qty-btn"
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        >
                                            -
                                        </button>
                                        <input 
                                            type="number" 
                                            value={quantity} 
                                            min="1"
                                            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                            className="qty-input"
                                        />
                                        <button 
                                            className="qty-btn"
                                            onClick={() => setQuantity(quantity + 1)}
                                        >
                                            +
                                        </button>
                                    </div>
                                    <span className="stock-info">
                                        {product.stock > 0 ? (
                                            <span className="in-stock">✓ In Stock ({product.stock} available)</span>
                                        ) : (
                                            <span className="out-of-stock">✗ Out of Stock</span>
                                        )}
                                    </span>
                                </div>

                                <div className="action-buttons">
                                    <button 
                                        className="btn-add-to-cart"
                                        onClick={handleAddToCart}
                                        disabled={product.stock === 0}
                                    >
                                        🛒 Add to Cart
                                    </button>
                                    <button 
                                        className="btn-buy-now"
                                        onClick={handleBuyNow}
                                        disabled={product.stock === 0}
                                    >
                                        Buy Now
                                    </button>
                                </div>

                                <div className="product-features">
                                    <div className="feature-item">
                                        <span className="feature-icon">🚚</span>
                                        <span>Free Delivery</span>
                                    </div>
                                    <div className="feature-item">
                                        <span className="feature-icon">↩️</span>
                                        <span>7 Days Return</span>
                                    </div>
                                    <div className="feature-item">
                                        <span className="feature-icon">🔒</span>
                                        <span>Secure Payment</span>
                                    </div>
                                    <div className="feature-item">
                                        <span className="feature-icon">✓</span>
                                        <span>Authentic Product</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Product Details Tabs */}
                    <div className="product-tabs">
                        <div className="tab-buttons">
                            <button 
                                className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
                                onClick={() => setActiveTab('description')}
                            >
                                Description
                            </button>
                            <button 
                                className={`tab-btn ${activeTab === 'ingredients' ? 'active' : ''}`}
                                onClick={() => setActiveTab('ingredients')}
                            >
                                Ingredients
                            </button>
                            <button 
                                className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                                onClick={() => setActiveTab('reviews')}
                            >
                                Reviews ({product.reviews})
                            </button>
                        </div>

                        <div className="tab-content">
                            {activeTab === 'description' && (
                                <div className="tab-panel">
                                    <h4>Product Description</h4>
                                    <p>{product.description}</p>
                                    <h5>Benefits:</h5>
                                    <ul>
                                        {product.benefits.map((benefit, index) => (
                                            <li key={index}>{benefit}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {activeTab === 'ingredients' && (
                                <div className="tab-panel">
                                    <h4>Ingredients</h4>
                                    <p>{product.ingredients}</p>
                                </div>
                            )}

                            {activeTab === 'reviews' && (
                                <div className="tab-panel">
                                    <h4>Customer Reviews</h4>
                                    <div className="reviews-summary">
                                        <div className="overall-rating">
                                            <div className="rating-number">{product.rating}</div>
                                            <div className="rating-stars-large">
                                                {[...Array(5)].map((_, i) => (
                                                    <span 
                                                        key={i} 
                                                        className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}
                                                    >
                                                        ★
                                                    </span>
                                                ))}
                                            </div>
                                            <p>Based on {product.reviews} reviews</p>
                                        </div>
                                    </div>
                                    <div className="sample-reviews">
                                        <div className="review-item">
                                            <div className="review-header">
                                                <strong>John Doe</strong>
                                                <div className="review-rating">
                                                    {[...Array(5)].map((_, i) => (
                                                        <span key={i} className="star filled">★</span>
                                                    ))}
                                                </div>
                                            </div>
                                            <p>"Excellent product! My hair feels so smooth and shiny after using this."</p>
                                        </div>
                                        <div className="review-item">
                                            <div className="review-header">
                                                <strong>Jane Smith</strong>
                                                <div className="review-rating">
                                                    {[...Array(4)].map((_, i) => (
                                                        <span key={i} className="star filled">★</span>
                                                    ))}
                                                </div>
                                            </div>
                                            <p>"Great value for money. Highly recommended!"</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Related Products */}
                    {relatedProducts.length > 0 && (
                        <div className="related-products">
                            <h3>You May Also Like</h3>
                            <div className="row">
                                {relatedProducts.map((relatedProduct) => (
                                    <div key={relatedProduct._id} className="col-6 col-md-4 col-lg-3 mb-4">
                                        <ProductCard {...relatedProduct} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default ProductDetail;

