import React from "react";
import "../App.css";
import { Zap } from "lucide-react";

function FooterMain() {
  return (
    <footer className="footer">
      {/* Main Footer Content */}
      <div className="footer-main">
        <div className="footer-brand">
          <h3>🍴 HomeBites</h3>
          <p>
            Bringing the warmth of home-cooked meals to your doorstep, one
            delivery at a time.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li>About Us</li>
            <li>Menu</li>
            <li>Pricing</li>
            <li>Contact</li>
            <li>Support</li>
            <li>FAQ</li>
            <li>Help Center</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact Info</h4>
          <p>📞 +1 (555) 123-4567</p>
          <p>✉️ hello@homebites.com</p>
          <p>📍 123 Food Street, City</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>
          © 2025 <span>HomeBites</span>. All rights reserved. Made with{" "}
         <Zap size={16} className="inline-block text-yellow-400 ml-1" /> by{" "}
          <strong>Shailendra Reddy</strong>
        </p>
      </div>
    </footer>
  );
}

export default FooterMain;
