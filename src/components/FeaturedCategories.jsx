import { Link } from 'react-router-dom';

const FeaturedCategories = () => {
    return (
        <section className="featured-categories section-padding">
            <div className="container">
                <div className="category-grid">
                    <div className="category-card slide-in-left">
                        <img src="/images/corset.png" alt="Corsets" />
                        <div className="category-overlay">
                            <h3>Corsets</h3>
                            <Link to="/shop" className="link-underline">Shop Now</Link>
                        </div>
                    </div>
                    <div className="category-card slide-in-right">
                        <img src="/images/dress.png" alt="Dresses" />
                        <div className="category-overlay">
                            <h3>Dresses</h3>
                            <Link to="/shop" className="link-underline">Shop Now</Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturedCategories;
