import React from "react";
import "../App.css";
import heroVideo from "../assets/hero-video.mp4";
import { Link } from "react-router-dom";

function MainContext() {
      return (
    <section className="main-context">
      {/* Left Content */}
      <div className="content">
        <h2 className="tagline">Fresh Home-Cooked Meals</h2>
        <h1 className="headline">Delicious Food Delivered Daily</h1>
        <p className="description">
          Subscribe to our monthly food package plan and enjoy freshly prepared
          breakfast, lunch, and dinner — delivered right to your doorstep.
        </p>

        {/* Start Subscription CTAs */}
        <div className="subscription-cta">
          <p className="subscription-cta-label">Start your subscription:</p>
          <div className="subscription-cta-buttons">
            <Link to="/vegpackages" className="subscribe-btn veg-btn">
              Veg Plan
            </Link>
            <Link to="/nvmonthlypackages" className="subscribe-btn nonveg-btn">
              Non‑Veg Plan
            </Link>
          </div>
        </div>
        {/* Stats Section */}
        <div className="stats">
          <div>
            <h3>500+</h3>
            <p>Happy Families</p>
          </div>
          <div>
            <h3>1000+</h3>
            <p>Meals Delivered</p>
          </div>
          <div>
            <h3>4.8⭐</h3>
            <p>Customer Rating</p>
          </div>
        </div>
      </div>

      {/* Right Video */}
      <div className="video-box">
        <video
          src={heroVideo}
          autoPlay
          muted
          loop
          playsInline
          className="video"
        />
      </div>
    </section>
  );
}

export default MainContext;
