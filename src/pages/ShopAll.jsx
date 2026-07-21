import { useState, useMemo, useContext } from 'react';
import productsData from '../data/products.json';
import { CartContext } from '../context/CartContext';

const ShopAll = () => {
  const { addToCart } = useContext(CartContext);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState('featured');
  const [priceRange, setPriceRange] = useState(5000000);

  const categories = ['All', ...new Set(productsData.map(p => p.category))];

  const filteredAndSortedProducts = useMemo(() => {
    let result = productsData;

    // Filter by Category
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Filter by Availability
    if (inStockOnly) {
      result = result.filter(p => p.inStock);
    }

    // Filter by Price
    result = result.filter(p => p.priceValue <= priceRange);

    // Sort
    result = [...result].sort((a, b) => {
      switch (sortOrder) {
        case 'price-low':
          return a.priceValue - b.priceValue;
        case 'price-high':
          return b.priceValue - a.priceValue;
        case 'a-z':
          return a.title.localeCompare(b.title);
        case 'z-a':
          return b.title.localeCompare(a.title);
        default:
          return 0; // featured
      }
    });

    return result;
  }, [selectedCategory, inStockOnly, sortOrder, priceRange]);

  return (
    <div className="shop-page container">
      <div className="shop-header">
        <h1>Shop All</h1>
        <p>Browse our complete collection of vintage corsets and dresses.</p>
      </div>

      <div className="shop-layout">
        <aside className="shop-sidebar">
          <div className="filter-group">
            <h3>Category</h3>
            <ul>
              {categories.map(cat => (
                <li key={cat}>
                  <button 
                    className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="filter-group">
            <h3>Availability</h3>
            <label className="checkbox-label">
              <input 
                type="checkbox" 
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
              />
              In Stock Only
            </label>
          </div>

          <div className="filter-group">
            <h3>Max Price: Rp {priceRange.toLocaleString('id-ID')}</h3>
            <input 
              type="range" 
              min="1000000" 
              max="5000000" 
              step="100000"
              value={priceRange} 
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="price-slider"
            />
          </div>
        </aside>

        <main className="shop-main">
          <div className="shop-controls">
            <span className="results-count">{filteredAndSortedProducts.length} products</span>
            <div className="sort-control">
              <label htmlFor="sort">Sort by:</label>
              <select 
                id="sort" 
                value={sortOrder} 
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="a-z">Alphabetically, A-Z</option>
                <option value="z-a">Alphabetically, Z-A</option>
              </select>
            </div>
          </div>

          <div className="product-grid shop-grid">
            {filteredAndSortedProducts.length > 0 ? (
              filteredAndSortedProducts.map(product => (
                <div key={product.id} className="product-card">
                    <div className="product-image">
                        <img src={product.imgFront} alt={product.title} className="img-front" />
                        <div className="add-to-cart" onClick={() => addToCart(product)}>Add to Cart</div>
                        {product.badge && <span className="badge">{product.badge}</span>}
                    </div>
                    <div className="product-info">
                        <h3>{product.title}</h3>
                        <p className="price">{product.price}</p>
                    </div>
                </div>
              ))
            ) : (
              <div className="no-results">
                <p>No products found matching your filters.</p>
                <button className="btn-secondary" onClick={() => {
                  setSelectedCategory('All');
                  setInStockOnly(false);
                  setPriceRange(5000000);
                }}>Clear Filters</button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default ShopAll;
