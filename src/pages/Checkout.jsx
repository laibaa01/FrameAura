import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient.js';
import { useCart } from '../context/CartContext.jsx';

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', phone: '', address: '' });
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.05;
  const shipping = 200;
  const finalTotal = subtotal + shipping + tax;

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const placeOrder = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      if (!file) throw new Error('Please upload a photo.');

      const fileName = `${Date.now()}_${file.name}`;
      const { error: uploadError } = await supabase.storage.from('order-images').upload(fileName, file);
      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage.from('order-images').getPublicUrl(fileName);
      const photoUrl = urlData.publicUrl;

      const { error: dbError } = await supabase.from('orders').insert([
        {
          customer_name: form.name,
          whatsapp_number: form.phone,
          shipping_address: form.address,
          items_list: cart,
          total_bill: finalTotal,
          photo_url: photoUrl,
        },
      ]);
      if (dbError) throw dbError;

      alert('🎉 Order Placed Successfully! We will contact you on WhatsApp.');
      clearCart();
      navigate('/');
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="checkout-page" style={{ padding: '60px 0', background: '#f4f4f4', minHeight: '80vh' }}>
      <div className="container">
        <h2 style={{ textAlign: 'center', marginBottom: '40px', color: '#4b0082' }}>Complete Your Order</h2>

        <div className="checkout-layout" style={{ display: 'flex', gap: '30px', alignItems: 'flex-start' }}>
          <div className="order-summary-box" style={{ flex: 1, background: '#fff', padding: '25px', borderRadius: '12px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
            <h3 style={{ borderBottom: '2px solid #4b0082', paddingBottom: '10px', marginBottom: '20px' }}>Order Summary</h3>

            <div id="checkout-items-list">
              {cart.length === 0 ? (
                <p>Your cart is empty.</p>
              ) : (
                cart.map((item, idx) => (
                  <p key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.9rem' }}>{item.name} x {item.quantity}</span>
                    <span style={{ fontWeight: 600 }}>Rs. {(item.price * item.quantity).toFixed(2)}</span>
                  </p>
                ))
              )}
            </div>

            <div style={{ marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
              <p style={{ display: 'flex', justifyContent: 'space-between', margin: '5px 0' }}>
                <span>Subtotal:</span> <span id="summary-subtotal">Rs. {subtotal.toFixed(2)}</span>
              </p>
              <p style={{ display: 'flex', justifyContent: 'space-between', margin: '5px 0' }}>
                <span>Shipping:</span> <span>Rs. 200.00</span>
              </p>
              <p style={{ display: 'flex', justifyContent: 'space-between', margin: '5px 0' }}>
                <span>Tax (5%):</span> <span id="summary-tax">Rs. {tax.toFixed(2)}</span>
              </p>
              <hr style={{ border: 0, borderTop: '1px solid #eee', margin: '10px 0' }} />
              <h3 style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', color: '#4b0082' }}>
                Total Bill: <span id="final-total">Rs. {finalTotal.toFixed(2)}</span>
              </h3>
            </div>
          </div>

          <div className="billing-form-box" style={{ flex: 1.5, background: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
            <form id="checkout-form" onSubmit={placeOrder}>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 600 }}>Full Name</label>
                <input
                  type="text" name="name" placeholder="Enter your full name" required
                  value={form.name} onChange={handleChange}
                  style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '6px' }}
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 600 }}>WhatsApp Number</label>
                <input
                  type="text" name="phone" placeholder="e.g. 03001234567" required
                  value={form.phone} onChange={handleChange}
                  style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '6px' }}
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 600 }}>Shipping Address</label>
                <textarea
                  name="address" rows="3" placeholder="Street, City, House No." required
                  value={form.address} onChange={handleChange}
                  style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '6px' }}
                ></textarea>
              </div>

              <div style={{ marginBottom: '25px', padding: '20px', border: '2px dashed #4b0082', borderRadius: '8px', textAlign: 'center', background: '#fdfaff' }}>
                <label style={{ cursor: 'pointer', fontWeight: 600, color: '#4b0082' }}>
                  <i className="fas fa-camera" style={{ fontSize: '24px', display: 'block', marginBottom: '10px' }}></i>
                  Upload Photo to be Framed
                  <input
                    type="file" accept="image/*" required
                    onChange={(e) => setFile(e.target.files[0])}
                    style={{ display: 'block', margin: '10px auto' }}
                  />
                </label>
              </div>

              <button
                type="submit" className="btn btn-primary" disabled={submitting}
                style={{ width: '100%', padding: '15px', fontSize: '18px', fontWeight: 'bold', background: '#4b0082', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
              >
                {submitting ? 'Processing...' : 'CONFIRM ORDER (COD)'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
