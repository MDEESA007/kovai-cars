import { useState } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import "../styles/InnerPages.css";

function SellCar() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    brand: "",
    model: "",
    year: "",
    km: "",
    fuel: "",
    transmission: "",
    owners: "",
    price: "",
    engine: "",
    condition: "",
    insurance: "",
    registration: "",
    description: "",
  });

  const [exteriorImage, setExteriorImage] = useState(null);
  const [interiorImage, setInteriorImage] = useState(null);
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e, type) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (type === "exterior") {
      setExteriorImage(file);
    } else {
      setInteriorImage(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const requests = JSON.parse(
      localStorage.getItem("kovaiSellRequests") || "[]"
    );

    const newRequest = {
      id: Date.now(),
      ...formData,
      exteriorImage: exteriorImage?.name || "",
      interiorImage: interiorImage?.name || "",
      date: new Date().toLocaleString(),
      status: "Pending",
    };

    requests.push(newRequest);

    localStorage.setItem(
      "kovaiSellRequests",
      JSON.stringify(requests)
    );

    setSuccess("Your vehicle details have been submitted successfully!");

    setFormData({
      name: "",
      phone: "",
      email: "",
      brand: "",
      model: "",
      year: "",
      km: "",
      fuel: "",
      transmission: "",
      owners: "",
      price: "",
      engine: "",
      condition: "",
      insurance: "",
      registration: "",
      description: "",
    });

    setExteriorImage(null);
    setInteriorImage(null);

    e.target.reset();
  };

  return (
    <>
      <Navbar />

      <main className="sell-page">
        <section className="inner-hero sell-hero">
          <div className="inner-hero-content">
            <span className="gold-label">SELL YOUR CAR WITH CONFIDENCE</span>

            <h1>
              Your Car Deserves
              <br />
              The Right Buyer.
            </h1>

            <p>
              Share your vehicle details with Kovai Cars.
              Our team will review your submission and contact you.
            </p>
          </div>
        </section>

        <section className="sell-content">
          <div className="sell-intro">
            <span className="gold-label">SELL WITH KOVAI CARS</span>
            <h2>List Your Vehicle</h2>
            <p>
              Enter your vehicle information accurately to help us
              understand your car and its condition.
            </p>
          </div>

          <div className="sell-layout">
            <div className="sell-info-panel">
              <div className="sell-info-image">
                <img
                  src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85"
                  alt="Premium automobile"
                />
              </div>

              <span className="gold-label">KOVAI CARS</span>

              <h2>Make Your Selling Experience Simple.</h2>

              <p>
                Submit your vehicle information and our team will
                get in touch to discuss the next steps.
              </p>

              <div className="sell-benefit">
                <span>01</span>
                <div>
                  <h4>Share Vehicle Details</h4>
                  <p>Provide accurate information about your car.</p>
                </div>
              </div>

              <div className="sell-benefit">
                <span>02</span>
                <div>
                  <h4>Team Review</h4>
                  <p>Our team will review your submitted details.</p>
                </div>
              </div>

              <div className="sell-benefit">
                <span>03</span>
                <div>
                  <h4>Get Contacted</h4>
                  <p>We will contact you to discuss your vehicle.</p>
                </div>
              </div>
            </div>

            <div className="sell-form-box">
              <div className="sell-form-heading">
                <h2>Vehicle Submission Form</h2>
                <p>Fields marked with * are required.</p>
              </div>

              {success && (
                <div className="sell-success">
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <h3 className="form-section-title">
                  Personal Information
                </h3>

                <div className="form-grid">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Enter phone number"
                      pattern="[0-9]{10}"
                      maxLength="10"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group full-width">
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <h3 className="form-section-title">
                  Vehicle Information
                </h3>

                <div className="form-grid">
                  <div className="form-group">
                    <label>Brand *</label>
                    <input
                      type="text"
                      name="brand"
                      placeholder="Example: BMW"
                      value={formData.brand}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Model *</label>
                    <input
                      type="text"
                      name="model"
                      placeholder="Example: 3 Series"
                      value={formData.model}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Manufacturing Year *</label>
                    <input
                      type="number"
                      name="year"
                      placeholder="Example: 2023"
                      min="1990"
                      max="2026"
                      value={formData.year}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Kilometres Driven *</label>
                    <input
                      type="number"
                      name="km"
                      placeholder="Example: 25000"
                      min="0"
                      value={formData.km}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Fuel Type *</label>
                    <select
                      name="fuel"
                      value={formData.fuel}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Fuel</option>
                      <option value="Petrol">Petrol</option>
                      <option value="Diesel">Diesel</option>
                      <option value="Electric">Electric</option>
                      <option value="Hybrid">Hybrid</option>
                      <option value="CNG">CNG</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Transmission *</label>
                    <select
                      name="transmission"
                      value={formData.transmission}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Transmission</option>
                      <option value="Manual">Manual</option>
                      <option value="Automatic">Automatic</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Number of Previous Owners *</label>
                    <select
                      name="owners"
                      value={formData.owners}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Owners</option>
                      <option value="1st Owner">1st Owner</option>
                      <option value="2nd Owner">2nd Owner</option>
                      <option value="3rd Owner">3rd Owner</option>
                      <option value="4th Owner">4th Owner</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Engine Capacity (CC)</label>
                    <input
                      type="number"
                      name="engine"
                      placeholder="Example: 1998"
                      value={formData.engine}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label>Expected Price (₹) *</label>
                    <input
                      type="number"
                      name="price"
                      placeholder="Enter expected price"
                      min="1"
                      value={formData.price}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Vehicle Condition *</label>
                    <select
                      name="condition"
                      value={formData.condition}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Condition</option>
                      <option value="Excellent">Excellent</option>
                      <option value="Very Good">Very Good</option>
                      <option value="Good">Good</option>
                      <option value="Average">Average</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Insurance Status</label>
                    <select
                      name="insurance"
                      value={formData.insurance}
                      onChange={handleChange}
                    >
                      <option value="">Select Status</option>
                      <option value="Valid">Valid</option>
                      <option value="Expired">Expired</option>
                      <option value="Not Available">Not Available</option>
                    </select>
                  </div>

                  <div className="form-group full-width">
                    <label>Registration Number</label>
                    <input
                      type="text"
                      name="registration"
                      placeholder="Example: TN 00 AB 1234"
                      value={formData.registration}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <h3 className="form-section-title">
                  Vehicle Photos
                </h3>

                <div className="form-grid">
                  <div className="form-group">
                    <label>Exterior Photo</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleImageChange(e, "exterior")
                      }
                    />

                    {exteriorImage && (
                      <small>{exteriorImage.name}</small>
                    )}
                  </div>

                  <div className="form-group">
                    <label>Interior Photo</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleImageChange(e, "interior")
                      }
                    />

                    {interiorImage && (
                      <small>{interiorImage.name}</small>
                    )}
                  </div>
                </div>

                <div className="form-group full-width">
                  <label>Additional Information</label>
                  <textarea
                    name="description"
                    rows="5"
                    placeholder="Describe your vehicle, service history, features, etc."
                    value={formData.description}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="sell-submit-btn">
                  Submit Vehicle Details <span>→</span>
                </button>

                <p className="sell-form-note">
                  Your information will be stored as a local demo
                  submission. Permanent photo storage requires backend
                  upload integration.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default SellCar;