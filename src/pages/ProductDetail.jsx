import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import productsData from '../data/products.json';
import { useCart } from '../context/CartContext.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = productsData.find((p) => p.id === parseInt(id, 10));

  if (!product) {
    return (
      <section className="product-detail-section">
        <div className="container">
          <h1>Product Not Found</h1>
        </div>
      </section>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    alert(`${quantity} x ${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  return (
    <section className="product-detail-section">
      <div className="container">
        <div className="product-container">
          <div className="product-image-area">
            <img id="detail-image" src={`/assets/images/${product.image}`} alt={product.name} />
          </div>

          <div className="product-info-area">
            <h1 id="detail-name">{product.name}</h1>
            <p id="detail-description">{product.description}. Crafted with precision.</p>

            <p className="price" id="detail-price">Rs. {product.price.toFixed(2)}</p>

            <hr style={{ margin: '20px 0', borderColor: 'var(--primary-color)' }} />

            <div className="quantity-controls">
              <label htmlFor="quantity">Quantity:</label>
              <input
                type="number"
                id="quantity"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
              />
            </div>

            <div className="action-buttons">
              <button className="btn btn-primary" id="add-to-cart-btn" onClick={handleAddToCart}>
                <i className="fas fa-cart-plus"></i> Add to Cart
              </button>
              <button className="btn btn-secondary" onClick={handleBuyNow}>
                <i className="fas fa-credit-card"></i> Buy Now
              </button>
            </div>

            <div style={{ marginTop: '30px', paddingTop: '15px', borderTop: '1px solid #eee' }}>
              <h3>Frame Specifications</h3>
              <ul>
                <li><strong>Material:</strong> High-Grade Wood/Metal</li>
                <li><strong>Size:</strong> A4 / Custom</li>
                <li><strong>Finish:</strong> Matte / Glossy</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
