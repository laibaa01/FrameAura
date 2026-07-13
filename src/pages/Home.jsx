import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import productsData from '../data/products.json';
import ProductCard from '../components/ProductCard.jsx';
import Pagination from '../components/Pagination.jsx';

const ITEMS_PER_PAGE = 9;

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1);
  const location = useLocation();

  useEffect(() => {
    // Mirrors the original forceScrollToTop() behaviour
    if (location.hash === '' || location.hash === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (location.hash === '#products') {
      const el = document.getElementById('products');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [location]);

  // Scroll to the top of the products section only after the page state has
  // actually updated and the new set of products has rendered. Doing this in
  // the click handler itself (before React re-renders) meant the scroll
  // target was measured against the old page's layout, so it would land in
  // the wrong spot (often near the bottom, showing the last product instead
  // of the first one of the new page).
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [currentPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const productsToDisplay = productsData.slice(start, start + ITEMS_PER_PAGE);

  return (
    <>
      <section id="hero-section">
        <div className="hero-content">
          <h1>Frame Your Story, Your Way.</h1>
          <p>Elegantly crafted, custom-designed frames for every memory.</p>
          <a href="#products" className="btn btn-primary">Shop Now</a>
          <Link to="/custom-design" className="btn btn-secondary">Design Your Own</Link>
        </div>
      </section>

      <section className="section-padding" id="products">
        <div className="container">
          <h2 className="section-heading">All Frame Collections</h2>
          <div className="product-grid" id="all-products">
            {productsToDisplay.map((product, index) => (
              <ProductCard key={product.id} product={product} delay={index * 0.1} />
            ))}
          </div>
          <Pagination
            currentPage={currentPage}
            totalItems={productsData.length}
            itemsPerPage={ITEMS_PER_PAGE}
            onPageChange={handlePageChange}
          />
        </div>
      </section>

      <section id="custom-design-banner">
        <div className="container">
          <h2>Can't Find Your Perfect Frame?</h2>
          <p>Design your own frame from scratch. Share your vision with us!</p>
          <Link to="/custom-design" className="btn btn-secondary">Start Customizing</Link>
        </div>
      </section>
    </>
  );
}
