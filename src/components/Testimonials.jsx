import React from "react";
import { FaStar } from "react-icons/fa";
import "../App.css"; // we'll add grid styling here

const testimonials = [
  {
    name: "Priya R.",
    city: "Hyderabad",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    feedback:
      "Home Bites has made our daily meals effortless and tasty! The freshness and timely delivery make a huge difference.",
    rating: 5,
  },
  {
    name: "Rohit S.",
    city: "Bangalore",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    feedback:
      "I love their variety and quality. The food feels truly homemade — just like mom’s cooking!",
    rating: 4,
  },
  {
    name: "Anjali M.",
    city: "Pune",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    feedback:
      "Great taste, great service, and affordable plans. I’ve already recommended Home Bites to my friends.",
    rating: 5,
  },
];

function Testimonials() {
  return (
    <section className="testimonials-section">
      <h2 className="testimonials-title">What Our Customers Say</h2>
      <p className="testimonials-subtitle">Join thousands of satisfied families</p>

      <div className="testimonials-grid">
        {testimonials.map((t, index) => (
          <div key={index} className="testimonial-card">
            <img src={t.image} alt={t.name} className="reviewer-img" />
            <p className="testimonial-text">“{t.feedback}”</p>
            <h4 className="reviewer-name">
              {t.name} <span className="reviewer-city">— {t.city}</span>
            </h4>
            <div className="stars">
              {[...Array(t.rating)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
