import React, { useState } from "react";
import "../App.css";
import { FaHome, FaChevronDown } from "react-icons/fa";
import { Link } from "react-router-dom";
import CartBadge from "./CartBadge";  

function Header() {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleDropdown = (menu) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  return (
    <header className="header">
      <div className="logo-section">
        <img
          src="/images/Logo.jpg"
          alt="Logo"
          className="logo"
        />
              </div>

      <nav className="nav-links">
        <ul>
          <li>
            <Link to ="/">
              <FaHome size={20} />
            </Link>
          </li>

          {/* Food Packages Dropdown */}
          <li
            className="dropdown"
            onMouseEnter={() => toggleDropdown("packages")}
            onMouseLeave={() => toggleDropdown(null)}
          >
            <button className="dropbtn">
              Subscriptions <FaChevronDown size={12} />
            </button>
            {activeDropdown === "packages" && (
              <div className="dropdown-content">
               <Link to="/vegpackages">Veg Subscription</Link>
                <Link to="/nvmonthlypackages">Non-Veg Subscription</Link>
                                </div>
            )}
          </li>

          {/* Healthy Snacks Dropdown */}
          <li
            className="dropdown"
            onMouseEnter={() => toggleDropdown("snacks")}
            onMouseLeave={() => toggleDropdown(null)}
          >
            <button className="dropbtn">
              Healthy Snacks for Children <FaChevronDown size={12} />
            </button>
            {activeDropdown === "snacks" && (
              <div className="dropdown-content">
                <Link to ="/proteinsnacks">Protein Snacks</Link>
                <a href="#fruit">Fruit-Based Snacks</a>
                <a href="#baked">Baked Goodies</a>
              </div>
            )}
          </li>

          <li><Link to ="/About">About Us</Link></li>
          <li><Link to ="/Contact">Contact Us</Link></li>
        </ul>
      </nav>

      <div className="header-buttons">
     <CartBadge />
        <button className="signup-btn">Sign Up</button>
      </div>
    </header>
  );
}

export default Header;
