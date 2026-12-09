import { useState } from "react";
import Navbar from "../components/navbar";
import "../styles/InnerPages.css";

function SellCar() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    brand: "",
    model: "",
    year: "",
    fuel: "",
    price: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const requests =
      JSON.parse(localStorage.getItem("kovaiSellRequests")) || [];

    requests.push({
      ...form,
      date: new Date().toLocaleString()
    });

    localStorage.setItem("kovaiSellRequests", JSON.stringify(requests));

    alert("Your car details have been submitted successfully!");

    setForm({
      name: "",
      phone: "",
      brand: "",
      model: "",
      year: "",
      fuel: "",
      price: ""
    });
  };

  return (
    <>
      <Navbar />

      <section className="inner-hero">
        <span className="gold-label">SELL YOUR CAR</span>
        <h1>Ready for Your Next Journey?</h1>
        <p>Share your vehicle details with the Kovai Cars team.</p>
      </section>

      <section className="content-section">
        <div className="contact-form-box sell-form-box">
          <h2>Vehicle Information</h2>
          <p>Fill in the details below to submit your selling enquiry.</p>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <input
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                name="phone"
                type="tel"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                required
              />

              <input
                name="brand"
                placeholder="Car Brand"
                value={form.brand}
                onChange={handleChange}
                required
              />

              <input
                name="model"
                placeholder="Car Model"
                value={form.model}
                onChange={handleChange}
                required
              />

              <input
                name="year"
                type="number"
                placeholder="Manufacturing Year"
                min="1990"
                max={new Date().getFullYear()}
                value={form.year}
                onChange={handleChange}
                required
              />

              <select
                name="fuel"
                value={form.fuel}
                onChange={handleChange}
                required
              >
                <option value="">Select Fuel Type</option>
                <option>Petrol</option>
                <option>Diesel</option>
                <option>Electric</option>
                <option>Hybrid</option>
                <option>CNG</option>
              </select>

              <input
                name="price"
                type="number"
                placeholder="Expected Price (₹)"
                value={form.price}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="primary-btn">
              Submit Car Details
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

export default SellCar;