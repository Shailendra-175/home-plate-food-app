import React from "react";
import Header from "./Header";
import FooterMain from "./FooterMain";
import "../App.css";

function Layout({ children }) {
  return (
    <>
      {/* Fixed Header */}
      <Header />

      {/* Main Content Wrapper */}
      <main className="main-content">{children}</main>

      {/* Optional Footer */}
      
      
      
    </>
  );
}

export default Layout;
