import React, { useState } from "react";
import "../App.css"; // or create a separate contact.css if needed

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now just log form data
    console.log("Contact form submitted:", formData);
    alert("Thank you! We will get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="contact-page">
      <h1>Contact Us</h1>
      <p>Have questions or suggestions? We'd love to hear from you!</p>

      <div className="contact-container">
        {/* Contact Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Message
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              required
            />
          </label>

          <button type="submit" className="submit-btn">
            Send Message
          </button>
        </form>

        {/* Company Info */}
        <div className="contact-info">
          <h2>Reach Us At</h2>
          <p>
            <strong>Email:</strong> support@homebites.com
          </p>
          <p>
            <strong>Phone:</strong> +91 98765 43210
          </p>
          <p>
            <strong>Address:</strong> 123 Food Street, Hyderabad, India
          </p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
