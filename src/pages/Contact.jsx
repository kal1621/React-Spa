import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

const Contact = () => {
  const { incrementVisits, visits } = useAppContext();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    newsletter: false
  });
  const [submitted, setSubmitted] = useState(false);

 useEffect(() => {
  incrementVisits();
}, [incrementVisits]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '', newsletter: false });
  };

  return (
    <div className="page contact">
      <h1>Contact Us</h1>
      <p className="visits">This page has {visits} visits</p>

      <div className="contact-content">
        <div className="contact-info">
          <h2>📬 Contact Information</h2>
          <div className="info-item">
            <h3>Email</h3>
            <p>hello@reactspa.com</p>
          </div>
          <div className="info-item">
            <h3>Phone</h3>
            <p>+1 (555) 123-4567</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="contact-form">
          <h2>Send a Message</h2>
          
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="your.email@example.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
              placeholder="Your message here..."
            />
          </div>

          <div className="form-group checkbox">
            <label>
              <input
                type="checkbox"
                name="newsletter"
                checked={formData.newsletter}
                onChange={handleChange}
              />
              Subscribe to newsletter
            </label>
          </div>

          <button type="submit" className="submit-btn">
            Send Message
          </button>

          {submitted && (
            <div className="success-message">
              ✅ Message sent successfully!
            </div>
          )}
        </form>
      </div>

      <div className="contact-notes">
        <p>We'll respond to your message within 24 hours.</p>
      </div>
    </div>
  );
};

export default Contact;