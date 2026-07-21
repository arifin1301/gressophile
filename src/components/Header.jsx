import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const { cartCount, toggleCart } = useContext(CartContext);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`main-header ${scrolled ? 'scrolled' : ''}`}>
            <div className="container header-container">
                <div className="nav-left">
                    <nav>
                        <ul className="nav-links">
                            <li><Link to="/">HOME</Link></li>
                            <li><Link to="/shop">SHOP</Link></li>
                            <li><Link to="/shop">COLLECTIONS</Link></li>
                            <li><a href="#about">ABOUT</a></li>
                        </ul>
                    </nav>
                </div>
                
                <div className="logo">
                    <Link to="/">GRESSOPHILE</Link>
                </div>
                
                <div className="nav-right">
                    <nav>
                        <ul className="nav-links">
                            <li><a href="#about">About</a></li>
                            <li><a href="#" className="icon-link">
                                <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                            </a></li>
                            <li><a href="#" className="icon-link">
                                <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>
                            </a></li>
                            <li>
                                <button className="icon-link cart-icon-wrapper" onClick={() => toggleCart()} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }}>
                                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                                    {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                                </button>
                            </li>
                        </ul>
                    </nav>
                </div>
                
                <div className="mobile-toggle">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </header>
    );
};

export default Header;
