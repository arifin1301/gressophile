import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
    const contentRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (contentRef.current) {
                const scrollY = window.scrollY;
                const yPos = scrollY * 0.3;
                contentRef.current.style.transform = `translateY(${yPos}px)`;
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className="hero parallax" style={{ backgroundImage: `url('/images/hero.png')` }}>
            <div className="hero-content fade-in-up" ref={contentRef}>
                <h1>Romantic Elegance</h1>
                <p>Discover our exclusive collection of timeless corsets and vintage-inspired dresses.</p>
                <Link to="/shop" className="btn-primary">Shop The Collection</Link>
            </div>
        </section>
    );
};

export default Hero;
