import { useEffect } from 'react'
import Hero from '../components/Hero'
import FeaturedCategories from '../components/FeaturedCategories'
import ProductGrid from '../components/ProductGrid'

const Home = () => {
  useEffect(() => {
    // Scroll Animations using Intersection Observer
    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up, .slide-in-left, .slide-in-right');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        scrollObserver.observe(el);
    });

    return () => {
      animatedElements.forEach(el => {
        if(el) scrollObserver.unobserve(el);
      });
    };
  }, []);

  return (
    <>
      <Hero />
      <FeaturedCategories />
      
      {/* Secondary Parallax Banner */}
      <section className="banner parallax" style={{ backgroundImage: "url('https://loremflickr.com/1920/1080/fashion,spring')" }}>
          <div className="banner-content fade-in">
              <h2>The Spring Blossom</h2>
              <p>Embrace the new season with our delicate floral patterns and soft pastel hues.</p>
          </div>
      </section>

      <ProductGrid />
    </>
  )
}

export default Home
