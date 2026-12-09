import React, { useState } from 'react';

function ContactInfo() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="a1-contact" className="a1-section">
      <h2 className="a1-section-title">Contact Information</h2>
      <p className="a1-section-desc">
        Reach out for engineering collaborations, internship opportunities, or technical inquiries.
      </p>

      <div className="a1-contact-grid">
        <div className="a1-contact-details">
          <div className="a1-contact-row">
            <div className="a1-contact-label">Email Address</div>
            <div className="a1-contact-value">ananya.deshmukh@example.edu</div>
          </div>
          <div className="a1-contact-row">
            <div className="a1-contact-label">Phone</div>
            <div className="a1-contact-value tabular-nums">+91 98450 21490</div>
          </div>
          <div className="a1-contact-row">
            <div className="a1-contact-label">GitHub &amp; LinkedIn</div>
            <div className="a1-contact-value">
              github.com/ananya-dev · linkedin.com/in/ananya-deshmukh
            </div>
          </div>
        </div>

        <form className="a1-contact-form" onSubmit={handleSubmit}>
          <div className="a1-field">
            <label htmlFor="a1-name">Full Name</label>
            <input
              id="a1-name"
              type="text"
              className="a1-input"
              placeholder="Enter your name"
              value={formData.name}
              onChange={(e) => {
                setSubmitted(false);
                setFormData({ ...formData, name: e.target.value });
              }}
              required
            />
          </div>

          <div className="a1-field">
            <label htmlFor="a1-email">Email</label>
            <input
              id="a1-email"
              type="email"
              className="a1-input"
              placeholder="name@company.com"
              value={formData.email}
              onChange={(e) => {
                setSubmitted(false);
                setFormData({ ...formData, email: e.target.value });
              }}
              required
            />
          </div>

          <div className="a1-field">
            <label htmlFor="a1-msg">Message</label>
            <textarea
              id="a1-msg"
              rows={3}
              className="a1-textarea"
              placeholder="Write a brief message..."
              value={formData.message}
              onChange={(e) => {
                setSubmitted(false);
                setFormData({ ...formData, message: e.target.value });
              }}
              required
            />
          </div>

          {submitted && (
            <div className="a1-form-success">
              Message recorded. Thank you for reaching out.
            </div>
          )}

          <button type="submit" className="a1-btn-primary">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default ContactInfo;
