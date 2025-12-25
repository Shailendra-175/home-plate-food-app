import React, { useState } from "react";

function CheckoutForm({ onSubmit, loading }) {
  const [form, setForm] = useState({
    fullName: "",
    mobile: "",
    address: "",
    landmark: "",
    city: "",
    state: "",
    pincode: "",
    mapLink: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form); // parent will start Razorpay / order API
  };

  return (
    <form className="checkout-form" onSubmit={handleSubmit}>
      <h2>Delivery Details</h2>

      <label>
        Full Name*
        <input
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Mobile Number*
        <input
          name="mobile"
          type="tel"
          pattern="[0-9]{10}"
          placeholder="10-digit mobile"
          value={form.mobile}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Full Address*
        <textarea
          name="address"
          rows="3"
          placeholder="House / Flat, Street, Area"
          value={form.address}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Landmark
        <input
          name="landmark"
          placeholder="Near park, temple, school etc."
          value={form.landmark}
          onChange={handleChange}
        />
      </label>

      <div className="checkout-row">
        <label>
          City*
          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          State*
          <input
            name="state"
            value={form.state}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Pincode*
          <input
            name="pincode"
            pattern="[0-9]{6}"
            value={form.pincode}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <label>
        Google Map Location (Link)
        <input
          name="mapLink"
          type="url"
          placeholder="Paste Google Maps share link"
          value={form.mapLink}
          onChange={handleChange}
        />
      </label>

      <button type="submit" className="checkout-btn" disabled={loading}>
        {loading ? "Processing..." : "Pay & Confirm Order"}
      </button>
    </form>
  );
}

export default CheckoutForm;
