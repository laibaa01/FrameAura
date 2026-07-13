import { useState } from 'react';
import { supabase } from '../supabaseClient.js';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  frameType: '',
  size: '',
  notes: '',
};

export default function CustomDesign() {
  const [form, setForm] = useState(initialForm);
  const [imageFile, setImageFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ text: '', color: 'green' });

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage({ text: '', color: 'green' });

    try {
      let photoUrl = null;

      if (imageFile) {
        const fileName = `custom_${Date.now()}_${imageFile.name}`;
        const { error: uploadError } = await supabase.storage.from('order-images').upload(fileName, imageFile);
        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage.from('order-images').getPublicUrl(fileName);
        photoUrl = urlData.publicUrl;
      }

      const { error: dbError } = await supabase.from('Customized orders').insert([
        {
          customer_name: form.name,
          email: form.email,
          whatsapp_number: form.phone,
          frame_type: form.frameType,
          size: form.size,
          requirements: form.notes,
          photo_url: photoUrl,
        },
      ]);
      if (dbError) throw dbError;

      setMessage({ text: 'Thank you! Your custom design request has been saved.', color: 'green' });
      setForm(initialForm);
      setImageFile(null);
    } catch (error) {
      console.error('Supabase Error:', error);
      setMessage({ text: 'Error: ' + error.message, color: 'red' });
    } finally {
      setSubmitting(false);
      setTimeout(() => setMessage({ text: '', color: 'green' }), 5000);
    }
  };

  return (
    <section className="custom-section">
      <div className="container">
        <h2 className="section-heading">Create Your Dream Frame</h2>

        <div className="form-container">
          <p style={{ textAlign: 'center', marginBottom: '25px', color: '#555' }}>
            Fill out the form below to submit your custom framing request. We will contact you with a quote within 24 hours.
          </p>

          <form id="custom-design-form" onSubmit={handleSubmit}>
            <h3>Your Contact Details</h3>
            <label htmlFor="c-name">Your Full Name <span style={{ color: 'red' }}>*</span></label>
            <input type="text" id="c-name" name="name" required placeholder="Enter your full name" value={form.name} onChange={handleChange} />

            <label htmlFor="c-email">Email Address <span style={{ color: 'red' }}>*</span></label>
            <input type="email" id="c-email" name="email" required placeholder="Your contact email" value={form.email} onChange={handleChange} />

            <label htmlFor="c-phone">Phone Number</label>
            <input type="text" id="c-phone" name="phone" placeholder="Optional but recommended" value={form.phone} onChange={handleChange} />

            <hr style={{ margin: '25px 0', borderColor: 'var(--secondary-color)' }} />

            <h3>Frame Details</h3>

            <label htmlFor="frame-type">Desired Frame Material/Type <span style={{ color: 'red' }}>*</span></label>
            <select id="frame-type" name="frameType" required value={form.frameType} onChange={handleChange}>
              <option value="">Select Type</option>
              <option value="wooden-matte">Wooden (Matte Finish)</option>
              <option value="metal-sleek">Metal (Sleek/Modern)</option>
              <option value="vintage-ornate">Vintage (Ornate/Carved)</option>
              <option value="acrylic">Clear Acrylic</option>
              <option value="other">Other (Specify in notes)</option>
            </select>

            <label htmlFor="c-size">Approximate Size (e.g., A3, 16x20 inches)</label>
            <input type="text" id="c-size" name="size" placeholder="e.g., 12x18 inches" value={form.size} onChange={handleChange} />

            <label htmlFor="c-image">Upload Your Design/Photo (Max 5MB)</label>
            <input
              type="file" id="c-image" accept="image/*,.pdf" style={{ padding: '10px' }}
              onChange={(e) => setImageFile(e.target.files[0])}
            />
            <small style={{ color: '#666' }}>*You can upload the image you want framed or a reference design.</small>

            <label htmlFor="c-notes">Additional Notes / Specifications <span style={{ color: 'red' }}>*</span></label>
            <textarea id="c-notes" name="notes" required placeholder="Describe your custom requirements: color, finish, mounting, etc." value={form.notes} onChange={handleChange}></textarea>

            <button type="submit" className="btn btn-primary" disabled={submitting}>
              <i className="fas fa-paper-plane"></i> {submitting ? 'Sending...' : 'Submit Custom Request'}
            </button>
            <div
              id="form-message"
              style={{ marginTop: '15px', textAlign: 'center', fontWeight: 600, color: message.color, display: message.text ? 'block' : 'none' }}
            >
              {message.text}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
