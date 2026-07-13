import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ProductCard({ product, delay = 0 }) {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setShow(false);
    const t = setTimeout(() => setShow(true), delay * 100);
    return () => clearTimeout(t);
  }, [product.id, delay]);

  const goToDetail = () => navigate(`/product/${product.id}`);

  return (
    <div
      className={`product-card${show ? ' show' : ''}`}
      data-id={product.id}
      style={{ animationDelay: `${delay}s` }}
    >
      <img
        src={`/assets/images/${product.image}`}
        alt={product.name}
        onClick={goToDetail}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = '/assets/images/default.jpg';
        }}
      />
      <div className="card-info">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <p className="price">Rs. {product.price.toFixed(2)}</p>
        <button
          className="btn btn-primary"
          style={{ padding: '8px 15px', fontSize: '0.9rem' }}
          onClick={goToDetail}
        >
          View Details
        </button>
      </div>
    </div>
  );
}
