
import { useState } from "react";

import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CarCard from "../components/cards";
import SearchBar from "../components/searchbar";
import cars from "../data/cars";

import "../styles/Home.css";

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatPrice(price) {
  if (typeof price === "string") return price;

  if (typeof price === "number") {
    return `₹${(price / 100000).toFixed(2)} Lakh`;
  }

  return "Price on Request";
}

function Home() {
  const [showTestDrive, setShowTestDrive] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    car: "",
    date: "",
    time: "",
  });

  const featuredCars = cars.slice(0, 3).map((car) => ({
    ...car,
    price: formatPrice(car.price),
  }));

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const openTestDrive = () => {
    setSubmitted(false);
    setShowTestDrive(true);
  };

  const closeTestDrive = () => {
    setShowTestDrive(false);
    setSubmitted(false);

    setFormData({
      name: "",
      phone: "",
      email: "",
      car: "",
      date: "",
      time: "",
    });
  };

  // SAVE TEST DRIVE REQUEST
  const handleSubmit = (e) => {
    e.preventDefault();

    try {
      const existingRequests = JSON.parse(
        localStorage.getItem("kovaiTestDrives") || "[]"
      );

      const newRequest = {
        id: Date.now(),
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        car: formData.car,
        date: formData.date,
        time: formData.time,
        status: "Pending",
        submittedAt: new Date().toISOString(),
      };

      const updatedRequests = [
        ...existingRequests,
        newRequest,
      ];

      localStorage.setItem(
        "kovaiTestDrives",
        JSON.stringify(updatedRequests)
      );

      setSubmitted(true);
    } catch (error) {
      console.error("Test drive request could not be saved:", error);
      alert("Unable to submit your request. Please try again.");
    }
  };

  return (
    <>
      <Navbar />

      <main>
        {/* HERO SECTION */}

        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">
              <span></span> YOUR TRUSTED CAR DESTINATION
            </p>

            <h1>
              Find Your
              <br />
              <span>Perfect Drive.</span>
            </h1>

            <p className="hero-description">
              Discover exceptional cars, explore your options,
              and experience a better way to buy your next car
              with Kovai Cars.
            </p>

            <div className="hero-buttons">
              <a href="/buy-cars" className="primary-btn">
                Explore Cars →
              </a>

              <a href="/about" className="secondary-btn">
                Discover More
              </a>
            </div>

            <div className="hero-trust">
              <div>
                <strong>Quality</strong>
                <small>Selected Cars</small>
              </div>

              <div>
                <strong>Trust</strong>
                <small>Customer First</small>
              </div>

              <div>
                <strong>Care</strong>
                <small>Reliable Service</small>
              </div>
            </div>
          </div>

          <div className="hero-image">
            <div className="image-label">
              ✦ DRIVE WITH CONFIDENCE
            </div>
          </div>
        </section>

        {/* TEST DRIVE CTA */}

        <section className="test-drive-banner">
          <div className="test-drive-banner-content">
            <p className="section-label">
              EXPERIENCE YOUR DREAM CAR
            </p>

            <h2>Feel the Drive Before You Decide.</h2>

            <p>
              Choose your favourite car and request a test drive
              with Kovai Cars.
            </p>
          </div>

          <button
            type="button"
            className="test-drive-open-btn"
            onClick={openTestDrive}
          >
            Book a Test Drive <span>→</span>
          </button>
        </section>

        {/* SEARCH SECTION */}

        <section className="search-section">
          <div className="search-heading">
            <div>
              <p className="section-label">FIND YOUR CAR</p>
              <h2>What are you looking for?</h2>
            </div>

            <p>
              Choose your preferences and explore available cars.
            </p>
          </div>

          <SearchBar />
        </section>

        {/* FEATURED CARS */}

        <section className="cars-section" id="cars">
          <div className="section-heading">
            <div>
              <p className="section-label">OUR COLLECTION</p>

              <h2>Featured Automobiles</h2>

              <p className="section-description">
                Explore our sample collection of automobiles.
              </p>
            </div>

            <a href="/buy-cars" className="view-all">
              View All Cars →
            </a>
          </div>

          <div className="car-grid">
            {featuredCars.map((car, index) => (
              <CarCard
                car={car}
                key={car.id || index}
              />
            ))}
          </div>
        </section>

        {/* WHY CHOOSE US */}

        <section className="why-section">
          <div className="why-heading">
            <p className="section-label">WHY KOVAI CARS</p>

            <h2>A Better Way to Find Your Next Car.</h2>

            <p>
              We believe choosing a car should be simple,
              comfortable, and confident.
            </p>
          </div>

          <div className="why-grid">
            <div className="why-card">
              <span>01</span>
              <h3>Quality Selection</h3>
              <p>
                Explore a carefully presented collection
                of automobiles.
              </p>
            </div>

            <div className="why-card">
              <span>02</span>
              <h3>Customer Focus</h3>
              <p>
                We make your car discovery experience
                our priority.
              </p>
            </div>

            <div className="why-card">
              <span>03</span>
              <h3>Easy Experience</h3>
              <p>
                Find and explore cars through a simple
                experience.
              </p>
            </div>
          </div>
        </section>

        {/* SELL YOUR CAR */}

        <section className="sell-section">
          <div>
            <p className="section-label">SELL WITH KOVAI CARS</p>

            <h2>Ready for Your Next Journey?</h2>

            <p>
              Thinking about selling your current car?
              Connect with our team to explore your options.
            </p>
          </div>

          <a href="/sell-car" className="primary-btn">
            Get In Touch →
          </a>
        </section>
      </main>

      <Footer />

      {/* TEST DRIVE POPUP */}

      {showTestDrive && (
        <div
          className="test-drive-overlay"
          onClick={closeTestDrive}
        >
          <div
            className="test-drive-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="test-drive-close"
              onClick={closeTestDrive}
              aria-label="Close test drive form"
            >
              ×
            </button>

            {!submitted ? (
              <>
                <div className="test-drive-modal-heading">
                  <p className="section-label">KOVAI CARS</p>

                  <h2>Book Your Test Drive</h2>

                  <p>
                    Fill in your details and select your preferred
                    car and schedule.
                  </p>
                </div>

                <form
                  className="test-drive-form"
                  onSubmit={handleSubmit}
                >
                  <div className="test-drive-field">
                    <label htmlFor="test-name">Full Name</label>

                    <input
                      id="test-name"
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="test-drive-field">
                    <label htmlFor="test-phone">Phone Number</label>

                    <input
                      id="test-phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      pattern="[0-9]{10}"
                      maxLength="10"
                      title="Enter a valid 10-digit phone number"
                      required
                    />
                  </div>

                  <div className="test-drive-field">
                    <label htmlFor="test-email">Email Address</label>

                    <input
                      id="test-email"
                      type="email"
                      name="email"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="test-drive-field">
                    <label htmlFor="test-car">Select Car</label>

                    <select
                      id="test-car"
                      name="car"
                      value={formData.car}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Choose a car</option>

                      {cars.map((car, index) => (
                        <option
                          key={car.id || index}
                          value={car.name}
                        >
                          {car.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="test-drive-form-row">
                    <div className="test-drive-field">
                      <label htmlFor="test-date">
                        Preferred Date
                      </label>

                      <input
                        id="test-date"
                        type="date"
                        name="date"
                        min={getTodayDate()}
                        value={formData.date}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="test-drive-field">
                      <label htmlFor="test-time">
                        Preferred Time
                      </label>

                      <select
                        id="test-time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select time</option>
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="11:00 AM">11:00 AM</option>
                        <option value="12:00 PM">12:00 PM</option>
                        <option value="02:00 PM">02:00 PM</option>
                        <option value="03:00 PM">03:00 PM</option>
                        <option value="04:00 PM">04:00 PM</option>
                        <option value="05:00 PM">05:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="test-drive-submit"
                  >
                    Submit Request <span>→</span>
                  </button>

                  <p className="test-drive-note">
                    Your test drive request will be saved
                    and displayed in the Admin Dashboard.
                  </p>
                </form>
              </>
            ) : (
              <div className="test-drive-success">
                <div className="success-icon">✓</div>

                <p className="section-label">
                  REQUEST SUBMITTED
                </p>
                <h2>Thank You, {formData.name}!</h2>
                <p>
                  Your test drive request has been saved successfully.
                  Our team can review your request in the admin dashboard.
                </p>

                <div className="success-details">
                  <p>
                    <strong>Car:</strong> {formData.car}
                  </p>

                  <p>
                    <strong>Date:</strong> {formData.date}
                  </p>

                  <p>
                    <strong>Time:</strong> {formData.time}
                  </p>
                </div>

                <button
                  type="button"
                  className="test-drive-submit"
                  onClick={closeTestDrive}
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Home;
