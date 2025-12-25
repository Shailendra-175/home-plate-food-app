import React from "react";
import "../App.css";
import { Leaf, Clock, HandCoins, ShieldCheck } from "lucide-react"; // Icons

function WhyChoose() {
  const reasons = [
    {
      icon: <Leaf size={36} strokeWidth={1.6} />,
      title: "Fresh Ingredients",
      desc: "Every meal is prepared using hand-picked, locally sourced ingredients.",
    },
    {
      icon: <Clock size={36} strokeWidth={1.6} />,
      title: "On-Time Delivery",
      desc: "Your meals reach you fresh and hot, exactly when you expect them.",
    },
    {
      icon: <HandCoins size={36} strokeWidth={1.6} />,
      title: "Affordable Plans",
      desc: "Enjoy delicious food without breaking your budget—monthly or weekly options available.",
    },
    {
      icon: <ShieldCheck size={36} strokeWidth={1.6} />,
      title: "Quality & Hygiene",
      desc: "Every dish is prepared with strict hygiene standards and love.",
    },
  ];

  return (
    <section className="why-choose">
      <h2>
        Why Choose <span>Home Plates</span>?
      </h2>

      <div className="reasons-grid">
        {reasons.map((item, index) => (
          <div key={index} className="reason-card">
            <div className="icon-wrapper">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChoose;
