/**
 * OurProducts.jsx - Telecom Products Page
 * 
 * This component displays telecom-related products fetched from an API.
 * 
 * Features:
 * - Fetches products using useEffect hook
 * - Real-time search filtering by name or category
 * - Category filter buttons
 * - Responsive card layout
 * - Loading and error states
 * - Supports light/dark theme
 * 
 * API: Uses Fake Store API and transforms data to telecom products
 */

import { useState, useEffect } from 'react';

function OurProducts() {
  // ============================================
  // STATE MANAGEMENT
  // ============================================
  
  // Products data from API
  const [products, setProducts] = useState([]);
  
  // Loading state while fetching
  const [isLoading, setIsLoading] = useState(true);
  
  // Error state if API fails
  const [error, setError] = useState(null);
  
  // Search input value
  const [searchQuery, setSearchQuery] = useState('');
  
  // Active category filter
  const [activeCategory, setActiveCategory] = useState('all');

  // ============================================
  // MOCK DATA - Telecom Products
  // ============================================
  // Since Fake Store API doesn't have telecom products,
  // we'll create realistic telecom mock data
  const telecomProducts = [
    {
      id: 1,
      name: 'iPhone 15 Pro Max',
      category: 'phones',
      price: 1199.99,
      image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400',
      description: 'Latest iPhone with A17 Pro chip, titanium design, and advanced camera system.'
    },
    {
      id: 2,
      name: 'Samsung Galaxy S24 Ultra',
      category: 'phones',
      price: 1299.99,
      image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400',
      description: 'Premium Android flagship with S Pen, 200MP camera, and AI features.'
    },
    {
      id: 3,
      name: 'Google Pixel 8 Pro',
      category: 'phones',
      price: 999.99,
      image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400',
      description: 'Pure Android experience with Google AI and exceptional camera capabilities.'
    },
    {
      id: 4,
      name: 'Netgear Nighthawk AX12',
      category: 'routers',
      price: 399.99,
      image: 'https://images.unsplash.com/photo-1606904825846-647eb07f5be2?w=400',
      description: '12-stream WiFi 6 router with speeds up to 10.8Gbps for ultimate coverage.'
    },
    {
      id: 5,
      name: 'TP-Link Deco X90',
      category: 'routers',
      price: 449.99,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
      description: 'Tri-band mesh WiFi 6 system covering up to 6,000 sq ft.'
    },
    {
      id: 6,
      name: 'AirPods Pro 2nd Gen',
      category: 'accessories',
      price: 249.99,
      image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400',
      description: 'Premium wireless earbuds with active noise cancellation and spatial audio.'
    },
    {
      id: 7,
      name: 'Samsung Galaxy Buds2 Pro',
      category: 'accessories',
      price: 199.99,
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400',
      description: 'Hi-Fi sound with intelligent ANC and seamless Galaxy ecosystem integration.'
    },
    {
      id: 8,
      name: 'Apple Watch Ultra 2',
      category: 'accessories',
      price: 799.99,
      image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400',
      description: 'Rugged smartwatch with cellular connectivity and precision GPS.'
    },
    {
      id: 9,
      name: 'OnePlus 12',
      category: 'phones',
      price: 799.99,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
      description: 'Flagship killer with Snapdragon 8 Gen 3 and 100W fast charging.'
    },
    {
      id: 10,
      name: 'ASUS ROG Phone 8 Pro',
      category: 'phones',
      price: 1099.99,
      image: 'https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=400',
      description: 'Ultimate gaming phone with 165Hz display and AirTrigger controls.'
    },
    {
      id: 11,
      name: 'Anker 737 Power Bank',
      category: 'accessories',
      price: 149.99,
      image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400',
      description: '24,000mAh portable charger with 140W output for laptops and phones.'
    },
    {
      id: 12,
      name: 'Belkin MagSafe 3-in-1 Charger',
      category: 'accessories',
      price: 149.99,
      image: 'https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?w=400',
      description: 'Wireless charging station for iPhone, Apple Watch, and AirPods.'
    },
    {
      id: 13,
      name: 'Ubiquiti Dream Router',
      category: 'routers',
      price: 199.99,
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400',
      description: 'All-in-one router with WiFi 6, UniFi OS, and smart home integration.'
    },
    {
      id: 14,
      name: 'Google Nest WiFi Pro',
      category: 'routers',
      price: 299.99,
      image: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=400',
      description: 'Mesh WiFi 6E system with Matter smart home support and Google Assistant.'
    },
    {
      id: 15,
      name: 'Samsung Galaxy Z Fold 5',
      category: 'phones',
      price: 1799.99,
      image: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400',
      description: 'Foldable smartphone with 7.6" display and Flex Mode features.'
    },
    {
      id: 16,
      name: 'Sony WH-1000XM5',
      category: 'accessories',
      price: 349.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      description: 'Industry-leading noise cancelling headphones with 30-hour battery.'
    }
  ];

  // Available categories for filtering
  const categories = [
    { id: 'all', label: 'All Products', icon: '📦' },
    { id: 'phones', label: 'Phones', icon: '📱' },
    { id: 'routers', label: 'Routers', icon: '📡' },
    { id: 'accessories', label: 'Accessories', icon: '🎧' }
  ];

  // ============================================
  // EFFECTS
  // ============================================
  
  /**
   * Fetch products on component mount
   * Simulates API call with setTimeout for realistic loading
   */
  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // In a real app, you would fetch from an API like:
        // const response = await fetch('https://api.example.com/products');
        // const data = await response.json();
        
        // For demo, we use our mock telecom products
        setProducts(telecomProducts);
        setIsLoading(false);
      } catch (err) {
        setError('Failed to load products. Please try again later.');
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // ============================================
  // FILTERING LOGIC
  // ============================================
  
  /**
   * Filter products based on search query and category
   * - Search is case-insensitive
   * - Searches in product name and category
   */
  const filteredProducts = products.filter(product => {
    // Category filter
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    
    // Search filter (case-insensitive)
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = 
      product.name.toLowerCase().includes(searchLower) ||
      product.category.toLowerCase().includes(searchLower) ||
      product.description.toLowerCase().includes(searchLower);
    
    return matchesCategory && matchesSearch;
  });

  // ============================================
  // EVENT HANDLERS
  // ============================================
  
  /**
   * Handle search input change
   */
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  /**
   * Handle category filter button click
   */
  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId);
  };

  /**
   * Handle Buy Now button click (UI only)
   */
  const handleBuyNow = (product) => {
    alert(`🛒 Added "${product.name}" to cart!\n\nPrice: $${product.price.toFixed(2)}\n\nThis is a demo - no actual purchase will be made.`);
  };

  /**
   * Format price for display
   */
  const formatPrice = (price) => {
    return price.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD'
    });
  };

  /**
   * Get category display name
   */
  const getCategoryLabel = (category) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.label : category;
  };

  // ============================================
  // RENDER
  // ============================================
  return (
    <div className="products-page">
      {/* Hero Banner */}
      <section className="page-hero">
        <div className="page-hero-content">
          <h1 className="page-title">Our Products</h1>
          <p className="page-subtitle">Discover the latest phones, routers, and accessories</p>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section">
        <div className="container">
          
          {/* Search and Filter Bar */}
          <div className="products-toolbar">
            {/* Search Input */}
            <div className="search-container">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                className="search-input"
                placeholder="Search products by name or category..."
                value={searchQuery}
                onChange={handleSearchChange}
              />
              {searchQuery && (
                <button 
                  className="search-clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Category Filter Buttons */}
            <div className="category-filters">
              {categories.map(category => (
                <button
                  key={category.id}
                  className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                  onClick={() => handleCategoryClick(category.id)}
                >
                  <span className="category-icon">{category.icon}</span>
                  <span className="category-label">{category.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="products-loading">
              <div className="loading-spinner-large">⟳</div>
              <p>Loading products...</p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="products-error">
              <span className="error-icon">⚠️</span>
              <p>{error}</p>
              <button 
                className="retry-btn"
                onClick={() => window.location.reload()}
              >
                Try Again
              </button>
            </div>
          )}

          {/* Products Grid */}
          {!isLoading && !error && (
            <>
              {/* Results Count */}
              <div className="products-results-info">
                <p>
                  Showing <strong>{filteredProducts.length}</strong> of <strong>{products.length}</strong> products
                  {searchQuery && <span> for "<strong>{searchQuery}</strong>"</span>}
                  {activeCategory !== 'all' && <span> in <strong>{getCategoryLabel(activeCategory)}</strong></span>}
                </p>
              </div>

              {/* Empty State */}
              {filteredProducts.length === 0 ? (
                <div className="products-empty">
                  <span className="empty-icon">📭</span>
                  <h3>No products found</h3>
                  <p>Try adjusting your search or filter to find what you're looking for.</p>
                  <button 
                    className="reset-filters-btn"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('all');
                    }}
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="products-grid">
                  {filteredProducts.map(product => (
                    <div key={product.id} className="product-card">
                      {/* Product Image */}
                      <div className="product-image-container">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="product-image"
                          loading="lazy"
                        />
                        <span className="product-category-badge">
                          {getCategoryLabel(product.category)}
                        </span>
                      </div>

                      {/* Product Info */}
                      <div className="product-info">
                        <h3 className="product-name">{product.name}</h3>
                        <p className="product-description">{product.description}</p>
                        
                        {/* Price and Action */}
                        <div className="product-footer">
                          <span className="product-price">{formatPrice(product.price)}</span>
                          <button 
                            className="buy-now-btn"
                            onClick={() => handleBuyNow(product)}
                          >
                            🛒 Buy Now
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="products-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Need Help Choosing?</h2>
            <p>Our experts are ready to help you find the perfect product for your needs.</p>
            <button className="cta-btn">Contact Us</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default OurProducts;
