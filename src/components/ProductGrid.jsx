import { useContext } from 'react';
import { Link } from 'react-router-dom';
import products from '../data/products.json';
import { CartContext } from '../context/CartContext';

// We will only show the first 4 products for the featured section
const featuredProducts = products.slice(0, 4);

const ProductGrid = () => {
    const { addToCart } = useContext(CartContext);

    return (
        <section id="collection" className="products section-padding">
            <div className="container">
                <div className="section-title fade-in-up">
                    <h2>New Arrivals</h2>
                    <div className="title-separator"></div>
                </div>
                
                <div className="product-grid">
                    {featuredProducts.map(product => (
                        <div key={product.id} className="product-card fade-in-up" style={{ transitionDelay: product.delay }}>
                            <div className="product-image">
                                <img src={product.imgFront} alt={product.title} className="img-front" />
                                {product.imgBack && <img src={product.imgBack} alt={`${product.title} Back`} className="img-back" />}
                                <div className="add-to-cart" onClick={() => addToCart(product)}>Add to Cart</div>
                                {product.badge && <span className="badge">{product.badge}</span>}
                            </div>
                            <div className="product-info">
                                <h3>{product.title}</h3>
                                <p className="price">{product.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="view-all">
                    <Link to="/shop" className="btn-secondary">View All Products</Link>
                </div>
            </div>
        </section>
    );
};

export default ProductGrid;
