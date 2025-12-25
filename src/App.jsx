import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import MainContext from "./components/MainContext";
import Testimonials from "./components/Testimonials";
import WhyChoose from "./components/WhyChoose";
import FooterCTA from "./components/FooterCTA";
import FooterMain from "./components/FooterMain";
import HealthySnacks from "./components/HealthySnacks";
import Home from "./pages/Home";
import Snacks from "./pages/Snacks";
import About from "./pages/About";
import Cart from "./pages/Cart";
import Contact from "./pages/Contact";
import NvmonthlyPackages from "./pages/NvmonthlyPackages";
import ProteinSnacksCart from "./pages/ProteinSnacks";
import VegPackages from "./pages/VegPackages";
import { CartProvider } from "./context/CartContext";
import CheckoutPage from "./pages/CheckoutPage";
import CheckoutDetails from "./components/CheckoutDetails";
import PaymentGateway from "./pages/PaymentGateway";
import OrderConfirmation from "./pages/OrderConfirmation";

function App() {
  return (
    <CartProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={
              <>
                <MainContext />
                <HealthySnacks />
                <WhyChoose />
                <Testimonials />
                <FooterCTA />
                <FooterMain />
              </>} />

            {/* 🍎 Healthy Snacks Page */}
            <Route path="/cart" element={<Cart />} />
            {/* 🧠 About Page */}
            <Route path="/about" element={<About />} />
            {/* 📞 Contact Page */}
            <Route path="/contact" element={<Contact />} />
            <Route path="/proteinsnacks" element={<ProteinSnacksCart />} />
            <Route path="/nvmonthlypackages" element={<NvmonthlyPackages />} />

            <Route path="/vegpackages" element={<VegPackages />} />
            <Route path="/checkout" element={
              user ? <CheckoutPage /> : <LoginPrompt />
            } />
            <Route path="/order-confirmation" element={<OrderConfirmation />} />
            <Route path="/payment" element={
              user ? <PaymentGateway /> : <LoginPrompt />
            } />


          </Routes>
        </Layout>

      </Router>
    </CartProvider>
  );
}

export default App;
