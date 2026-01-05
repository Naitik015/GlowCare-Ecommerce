import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getProductById } from '../data/products';
import '../styles/product-card.css';

export default function ProductCard({ 
  name, 
  price, 
  image, 
  details, 
  _id, 
  rating = 4.5, 
  volume = null,
  badge = null,
  originalPrice = null 
}) {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [showQuickView, setShowQuickView] = useState(false);
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    if (showQuickView) {
      const fullProduct = getProductById(_id);
      setProduct(fullProduct);
      setQuantity(1);
      setActiveTab('description');
    }
  }, [showQuickView, _id]);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const productToAdd = product || { _id, name, price, image };
    for (let i = 0; i < quantity; i++) {
      addToCart({
        productId: productToAdd._id,
        name: productToAdd.name,
        price: productToAdd.price,
        image: productToAdd.image,
        quantity: 1
      });
    }
    if (showQuickView) {
      setShowQuickView(false);
    }
  };

  const handleBuyNow = (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleAddToCart(e);
    navigate(`/product/${_id}`);
  };

  const handleCardClick = (e) => {
    // Prevent navigation when clicking interactive elements inside the card
    const target = e.target;
    if (target.tagName === 'BUTTON' || 
        target.closest('button') || 
        target.closest('.product-overlay') ||
        target.closest('.quick-view-modal')) {
      return;
    }
    navigate(`/product/${_id}`);
  };

  const openQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowQuickView(true);
  };

  const closeQuickView = () => setShowQuickView(false);

  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : null;

  return (
    <div className="beauty-product-card" onClick={handleCardClick} role="button">
      <div className="product-image-wrapper">
        {badge && <span className="product-badge">{badge}</span>}
        {discount && <span className="discount-badge">-{discount}%</span>}
        <img src={image} className="product-image" alt={name} />
        <div className="product-overlay">
          <button className="quick-view-btn" onClick={openQuickView}>Quick View</button>
        </div>
      </div>
      
      <div className="product-info">
        <div className="product-rating">
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`star ${i < Math.floor(rating) ? 'filled' : ''} ${i < rating && i >= Math.floor(rating) ? 'half' : ''}`}>
                ★
              </span>
            ))}
          </div>
          <span className="rating-text">({rating})</span>
        </div>
        
        <h5 className="product-name">{name}</h5>
        
        {volume && <p className="product-volume">{volume}</p>}
        
        {details && <p className="product-details">{details}</p>}
        
        <div className="product-pricing">
          <span className="current-price">₹{price}</span>
          {originalPrice && (
            <span className="original-price">₹{originalPrice}</span>
          )}
        </div>
        
        <button className="add-to-cart-btn" onClick={handleAddToCart}>
          <span className="cart-icon">🛒</span>
          Add to Cart
        </button>
      </div>

      {showQuickView && product && (
        <div className="quick-view-modal" onClick={closeQuickView}>
          <div className="quick-view-content" onClick={(e) => e.stopPropagation()}>
            <button className="qv-close" onClick={closeQuickView} aria-label="Close">×</button>
            
            <div className="qv-body">
              {/* Product Images */}
              <div className="qv-image-section">
                <div className="qv-main-image">
                  <img src={product.image} alt={product.name} />
                  {product.badge && <span className="qv-badge">{product.badge}</span>}
                  {product.originalPrice && (
                    <span className="qv-discount">
                      -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                    </span>
                  )}
                </div>
              </div>

              {/* Product Info */}
              <div className="qv-info-section">
                <h2 className="qv-title">{product.name}</h2>
                
                <div className="qv-rating-section">
                  <div className="qv-stars">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}>★</span>
                    ))}
                  </div>
                  <span className="qv-rating-value">({product.rating})</span>
                  <span className="qv-reviews-count">{product.reviews} Reviews</span>
                </div>

                <div className="qv-pricing-section">
                  <span className="qv-current-price">₹{product.price}</span>
                  {product.originalPrice && (
                    <>
                      <span className="qv-original-price">₹{product.originalPrice}</span>
                      <span className="qv-savings">You save ₹{product.originalPrice - product.price}</span>
                    </>
                  )}
                </div>

                {product.volume && (
                  <div className="qv-volume">
                    <strong>Size:</strong> {product.volume}
                  </div>
                )}

                <div className="qv-stock">
                  {product.stock > 0 ? (
                    <span className="qv-in-stock">✓ In Stock ({product.stock} available)</span>
                  ) : (
                    <span className="qv-out-of-stock">✗ Out of Stock</span>
                  )}
                </div>

                {/* Quantity Selector */}
                <div className="qv-quantity">
                  <label>Quantity:</label>
                  <div className="qv-quantity-controls">
                    <button className="qv-qty-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                    <input 
                      type="number" 
                      value={quantity} 
                      min="1"
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="qv-qty-input"
                    />
                    <button className="qv-qty-btn" onClick={() => setQuantity(quantity + 1)}>+</button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="qv-action-buttons">
                  <button 
                    className="qv-add-to-cart-btn" 
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                  >
                    🛒 Add to Cart
                  </button>
                  <button 
                    className="qv-buy-now-btn" 
                    onClick={handleBuyNow}
                    disabled={product.stock === 0}
                  >
                    Buy Now
                  </button>
                </div>

                {/* Product Features */}
                <div className="qv-features">
                  <div className="qv-feature-item">
                    <span>🚚</span> Free Delivery
                  </div>
                  <div className="qv-feature-item">
                    <span>↩️</span> 7 Days Return
                  </div>
                  <div className="qv-feature-item">
                    <span>🔒</span> Secure Payment
                  </div>
                  <div className="qv-feature-item">
                    <span>✓</span> Authentic Product
                  </div>
                </div>

                {/* Tabs */}
                <div className="qv-tabs">
                  <div className="qv-tab-buttons">
                    <button 
                      className={`qv-tab-btn ${activeTab === 'description' ? 'active' : ''}`}
                      onClick={() => setActiveTab('description')}
                    >
                      Description
                    </button>
                    <button 
                      className={`qv-tab-btn ${activeTab === 'benefits' ? 'active' : ''}`}
                      onClick={() => setActiveTab('benefits')}
                    >
                      Benefits
                    </button>
                    <button 
                      className={`qv-tab-btn ${activeTab === 'ingredients' ? 'active' : ''}`}
                      onClick={() => setActiveTab('ingredients')}
                    >
                      Ingredients
                    </button>
                    <button 
                      className={`qv-tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                      onClick={() => setActiveTab('reviews')}
                    >
                      Reviews ({product.reviews})
                    </button>
                  </div>

                  <div className="qv-tab-content">
                    {activeTab === 'description' && (
                      <div className="qv-tab-panel">
                        <p>{product.description}</p>
                        <p className="qv-short-details">{product.details}</p>
                      </div>
                    )}

                    {activeTab === 'benefits' && (
                      <div className="qv-tab-panel">
                        <ul className="qv-benefits-list">
                          {product.benefits.map((benefit, index) => (
                            <li key={index}>✓ {benefit}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {activeTab === 'ingredients' && (
                      <div className="qv-tab-panel">
                        <p>{product.ingredients}</p>
                      </div>
                    )}

                    {activeTab === 'reviews' && (
                      <div className="qv-tab-panel">
                        <div className="qv-reviews-summary">
                          <div className="qv-overall-rating">
                            <div className="qv-rating-number">{product.rating}</div>
                            <div className="qv-rating-stars-large">
                              {[...Array(5)].map((_, i) => (
                                <span key={i} className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}>★</span>
                              ))}
                            </div>
                            <p>Based on {product.reviews} reviews</p>
                          </div>
                        </div>
                        <div className="qv-sample-reviews">
                          <div className="qv-review-item">
                            <div className="qv-review-header">
                              <strong>John Doe</strong>
                              <div className="qv-review-rating">
                                {[...Array(5)].map((_, i) => (
                                  <span key={i} className="star filled">★</span>
                                ))}
                              </div>
                            </div>
                            <p>"Excellent product! My hair feels so smooth and shiny after using this."</p>
                          </div>
                          <div className="qv-review-item">
                            <div className="qv-review-header">
                              <strong>Jane Smith</strong>
                              <div className="qv-review-rating">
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

                <button 
                  className="qv-view-full-btn" 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setShowQuickView(false);
                    navigate(`/product/${_id}`);
                  }}
                >
                  View Full Product Details →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
