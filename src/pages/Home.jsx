import React from "react";
import MainContext from "../components/MainContext"; // import your hero section
import "../App.css";

function Home() {
  return (
    <main className="home-page">
      {/* Main Hero Section */}
      <MainContext />

      {/* Optional future sections */}
      {/* <FeaturedSnacks /> */}
      {/* <Testimonials /> */}
      {/* <Footer /> */}
    </main>
  );
}

export default Home;
