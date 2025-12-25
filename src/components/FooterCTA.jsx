import React from "react";
import "../App.css"; // or "../Footer/Footer.css" if same folder

function FooterCTA() {
  return (
    <div className="footer-cta">
      <h2>Ready to start your food journey?</h2>
      <p>
        Join thousands of families enjoying fresh, home-cooked meals delivered
        daily.
      </p>
      <div className="cta-buttons">
        <button className="btn-primary">Start 7-Days Trial</button>
        <button className="btn-secondary">Monthly Packages</button>
      </div>
    </div>
  );
}

export default FooterCTA;
