import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { getProductsByCategory } from '../data/products';
import '../styles/category-page.css';

const CategoryPage = () => {
    const { category } = useParams();
    const [sortBy, setSortBy] = useState('default');
    const [filterPrice, setFilterPrice] = useState('all');

    const categoryNames = {
        'shampoo': 'Shampoo',
        'hair-oil': 'Hair Oil',
        'conditioner': 'Conditioner',
        'hair-mask': 'Hair Mask',
        'serum': 'Hair Serum',
        'treatment': 'Hair Treatment'
    };

    // Map URL category to data category
    const categoryMap = {
        'shampoo': 'shampoo',
        'hair-oil': 'hair-oil',
        'conditioner': 'conditioner',
        'hair-mask': 'hair-mask',
        'serum': 'serum',
        'treatment': 'treatment'
    };

    const dataCategory = categoryMap[category] || category;
    const categoryProducts = getProductsByCategory(dataCategory);

    let sortedProducts = [...categoryProducts];

    // Sort products
    if (sortBy === 'price-low') {
        sortedProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
        sortedProducts.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
        sortedProducts.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'newest') {
        sortedProducts.reverse();
    }

    // Filter by price
    if (filterPrice !== 'all') {
        const [min, max] = filterPrice.split('-').map(Number);
        sortedProducts = sortedProducts.filter(p => {
            if (max) {
                return p.price >= min && p.price <= max;
            }
            return p.price >= min;
        });
    }

    return (
        <>
            <Navbar />
            <div className="category-page">
                <div className="category-header">
                    <div className="container">
                        <nav aria-label="breadcrumb" className="breadcrumb-nav">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                                <li className="breadcrumb-item active">{categoryNames[category] || category}</li>
                            </ol>
                        </nav>
                        <h1 className="category-title">{categoryNames[category] || category}</h1>
                        <p className="category-subtitle">Discover our premium collection of {categoryNames[category]?.toLowerCase() || category} products</p>
                    </div>
                </div>

                <div className="container mt-4">
                    <div className="filters-section">
                        <div className="row align-items-center">
                            <div className="col-md-6">
                                <p className="results-count">{sortedProducts.length} Products Found</p>
                            </div>
                            <div className="col-md-6 text-md-end">
                                <div className="filter-controls">
                                    <label>Sort By:</label>
                                    <select 
                                        className="form-select filter-select" 
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                    >
                                        <option value="default">Default</option>
                                        <option value="price-low">Price: Low to High</option>
                                        <option value="price-high">Price: High to Low</option>
                                        <option value="rating">Highest Rated</option>
                                        <option value="newest">Newest First</option>
                                    </select>
                                    
                                    <label className="ms-3">Price:</label>
                                    <select 
                                        className="form-select filter-select" 
                                        value={filterPrice}
                                        onChange={(e) => setFilterPrice(e.target.value)}
                                    >
                                        <option value="all">All Prices</option>
                                        <option value="0-300">Under ₹300</option>
                                        <option value="300-500">₹300 - ₹500</option>
                                        <option value="500-700">₹500 - ₹700</option>
                                        <option value="700">Above ₹700</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    {sortedProducts.length > 0 ? (
                        <div className="products-grid">
                            <div className="row">
                                {sortedProducts.map((product) => (
                                    <div key={product._id} className="col-6 col-md-4 col-lg-3 mb-4">
                                        <ProductCard {...product} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="no-products">
                            <div className="no-products-icon">🔍</div>
                            <h3>No products found</h3>
                            <p>Try adjusting your filters</p>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default CategoryPage;

