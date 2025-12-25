import React from "react";
import "../App.css"; // or create a separate about.css if you prefer

function About() {
  return (
    <section className="about-page">
      {/* Hero Section */}
      <div className="about-hero">
        <h1>About Us</h1>
        <p>
          We believe every family deserves fresh, healthy, and home-cooked meals
          every day. Our mission is to make nutritious food convenient and
          accessible for everyone — especially children.
        </p>
      </div>

      {/* Mission Section */}
      <div className="about-mission">
        <h2>Our Mission</h2>
        <p>
          At <strong>Home Bites</strong>, we prepare wholesome meals and snacks
          using locally sourced ingredients. From breakfast to dinner — and now
          our new <strong>Healthy Snacks for Kids</strong> — everything is made
          with love, freshness, and care.
        </p>
      </div>

      {/* Stats Section */}
      <div className="about-stats">
        <div className="stat-box">
          <h3>500+</h3>
          <p>Happy Families</p>
        </div>
        <div className="stat-box">
          <h3>1000+</h3>
          <p>Meals Delivered</p>
        </div>
        <div className="stat-box">
          <h3>4.8★</h3>
          <p>Customer Rating</p>
        </div>
      </div>

      {/* Team / Philosophy Section */}
      <div className="about-team">
        <h2>Why We Care</h2>
        <p>
          We started as parents who struggled to find healthy food options for
          our kids. Today, we deliver meals and snacks that bring both nutrition
          and taste to your doorstep — crafted by experienced chefs and
          nutritionists.
        </p>
      </div>
    </section>
  );
}

export default About;
