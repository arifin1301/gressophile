import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="main-footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <h2>GRESSOPHILE</h2>
                        <p>Elevating everyday romance with exquisite corsets and vintage-inspired designs. Embrace your inner elegance.</p>
                    </div>
                    
                    <div className="footer-col">
                        <h4>Shop</h4>
                        <ul>
                            <li><Link to="/shop">All Products</Link></li>
                            <li><Link to="/shop">Corsets</Link></li>
                            <li><Link to="/shop">Dresses</Link></li>
                            <li><Link to="/shop">Accessories</Link></li>
                        </ul>
                    </div>
                    
                    <div className="footer-col">
                        <h4>Information</h4>
                        <ul>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Shipping & Returns</a></li>
                            <li><a href="#">Size Guide</a></li>
                            <li><a href="#">Contact</a></li>
                        </ul>
                    </div>
                    
                    <div className="footer-col newsletter-col">
                        <h4>Newsletter</h4>
                        <p>Subscribe to receive updates, access to exclusive deals, and more.</p>
                        <form className="newsletter-form" onSubmit={e => e.preventDefault()}>
                            <input type="email" placeholder="Enter your email address" required />
                            <button type="submit">Subscribe</button>
                        </form>
                    </div>
                </div>
                
                <div className="footer-bottom">
                    <p>&copy; 2026 Gressophile. All Rights Reserved.</p>
                    <div className="social-links">
                        <a href="#">IG</a>
                        <a href="#">FB</a>
                        <a href="#">PIN</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
