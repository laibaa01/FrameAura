import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Cart() {
  const { cart, removeItemByIndex } = useCart();
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + parseFloat(item.price) * parseInt(item.quantity, 10), 0);
  const shipping = cart.length > 0 ? 200.0 : 0;
  const tax = subtotal * 0.05;
  const total = subtotal + shipping + tax;

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is currently empty. 🛒 Please add some frames to proceed!');
      return;
    }
    navigate('/checkout');
  };

  const imageSrc = (image) => (image && image.startsWith('assets/') ? `/${image}` : `/assets/images/${image}`);

  return (
    <section className="cart-section" style={{ minHeight: '70vh' }}>
      <div className="container">
        <h2 className="section-heading">Your Frame Cart</h2>
        <div className="cart-content">
          <div className="cart-items-list" id="cart-items-list">
            {cart.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#666', padding: '20px' }}>Your cart is empty.</p>
            ) : (
              cart.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="cart-item"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #eee', padding: '15px 0' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <img
                      src={imageSrc(item.image)}
                      style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '5px' }}
                      onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/70?text=No+Img'; }}
                      alt={item.name}
                    />
                    <div>
                      <h4 style={{ margin: 0 }}>{item.name}</h4>
                      <p style={{ margin: 0, color: '#666' }}>Rs. {parseFloat(item.price).toFixed(2)} x {item.quantity}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItemByIndex(index)}
                    style={{ background: 'none', border: 'none', color: 'red', cursor: 'pointer' }}
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-line">
              <span>Subtotal:</span>
              <span id="summary-subtotal">Rs. {subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Shipping (Standard):</span>
              <span id="summary-shipping">Rs. {shipping.toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Tax (5%):</span>
              <span id="summary-tax">Rs. {tax.toFixed(2)}</span>
            </div>
            <div className="summary-total">
              <span>Order Total:</span>
              <span id="summary-total">Rs. {total.toFixed(2)}</span>
            </div>

            <button
              id="checkout-btn"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '30px', padding: '15px' }}
              onClick={handleCheckout}
            >
              PROCEED TO CHECKOUT <i className="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
