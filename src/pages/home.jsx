import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CarCard from "../components/cards";
import SearchBar from "../components/searchbar";
import cars from "../data/cars";

import "../styles/Home.css";
import "../styles/HomeVideo.css";

const HERO_VIDEO =
  "https://shotstack-assets.s3.amazonaws.com/footage/luxury-car-1.mp4";

const HERO_POSTER =
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=90";

const TEST_DRIVE_STORAGE_KEY = "kovaiTestDrives";

const IMAGE_DURATION = 2000;
const VIDEO_DURATION = 5000;
const VIDEO_PAUSE_DURATION = 2000;

function getTodayDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

const initialFormData = {
  name: "",
  phone: "",
  email: "",
  car: "",
  date: "",
  time: "",
};

function Home() {
  const videoRef = useRef(null);

  const imageTimerRef = useRef(null);
  const videoTimerRef = useRef(null);
  const pauseTimerRef = useRef(null);

  const [showHeroImage, setShowHeroImage] = useState(true);

  const [showTestDrive, setShowTestDrive] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState(initialFormData);

  const featuredCars = cars.slice(0, 3);

  /* =====================================
     HERO IMAGE + VIDEO LOOP

     IMAGE       = 2 SECONDS
     VIDEO       = 5 SECONDS
     VIDEO PAUSE = 2 SECONDS

     CONTINUOUS LOOP
  ===================================== */

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    let isMounted = true;

    const clearAllTimers = () => {
      clearTimeout(imageTimerRef.current);
      clearTimeout(videoTimerRef.current);
      clearTimeout(pauseTimerRef.current);
    };

    const startVideo = async () => {
      if (!isMounted) return;

      setShowHeroImage(false);

      try {
        video.currentTime = 0;

        await video.play();

        if (!isMounted) {
          video.pause();
          return;
        }

        // Video plays for 5 seconds
        videoTimerRef.current = setTimeout(() => {
          if (!isMounted) return;

          // Stop video
          video.pause();

          // Show image during the 2-second pause
          setShowHeroImage(true);

          // After 2 seconds, play video again
          pauseTimerRef.current = setTimeout(() => {
            if (isMounted) {
              startVideo();
            }
          }, VIDEO_PAUSE_DURATION);

        }, VIDEO_DURATION);

      } catch (error) {
        console.warn("Hero video playback failed:", error);

        if (isMounted) {
          setShowHeroImage(true);
        }
      }
    };

    // Initially show image for 2 seconds
    setShowHeroImage(true);

    imageTimerRef.current = setTimeout(() => {
      if (isMounted) {
        startVideo();
      }
    }, IMAGE_DURATION);

    return () => {
      isMounted = false;

      clearAllTimers();

      video.pause();
    };
  }, []);

  /* =====================================
     FORM HANDLING
  ===================================== */

  const handleChange = (event) => {
    const { name, value } = event.target;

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
    setFormData(initialFormData);
  };

  /* =====================================
     SAVE TEST DRIVE REQUEST
  ===================================== */

  const handleSubmit = (event) => {
    event.preventDefault();

    const phone = formData.phone.trim();

    if (!/^[0-9]{10}$/.test(phone)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    if (formData.date < getTodayDate()) {
      alert("Please select today or a future date.");
      return;
    }

    try {
      const storedRequests = localStorage.getItem(
        TEST_DRIVE_STORAGE_KEY
      );

      const existingRequests = storedRequests
        ? JSON.parse(storedRequests)
        : [];

      if (!Array.isArray(existingRequests)) {
        throw new Error("Invalid test drive request data.");
      }

      const newRequest = {
        id: Date.now(),
        name: formData.name.trim(),
        phone,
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
        TEST_DRIVE_STORAGE_KEY,
        JSON.stringify(updatedRequests)
      );

      setSubmitted(true);

    } catch (error) {
      console.error(
        "Unable to save test drive request:",
        error
      );

      alert(
        "Unable to submit your request. Please try again."
      );
    }
  };

  /* =====================================
     HOME PAGE
  ===================================== */

  return (
    <>
      <Navbar />

      <main>

        {/* =================================
            HERO SECTION
        ================================= */}

        <section className="hero">

          <div className="hero-content">

            <p className="eyebrow">
              <span></span>
              YOUR TRUSTED CAR DESTINATION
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

              <Link
                to="/buy-cars"
                className="primary-btn"
              >
                Explore Cars →
              </Link>

              <Link
                to="/about"
                className="secondary-btn"
              >
                Discover More
              </Link>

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

          {/* HERO IMAGE + VIDEO */}

          <div className="hero-image hero-video-container">

            {/* FIRST SHOW IMAGE */}

            <img
              src={HERO_POSTER}
              alt="Premium Kovai Cars automobile"
              className="hero-showcase-image"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: showHeroImage ? 1 : 0,
                transition: "opacity 0.4s ease",
                zIndex: 2,
                pointerEvents: "none",
              }}
            />

            {/* THEN PLAY VIDEO */}

            <video
              ref={videoRef}
              className="hero-video"
              src={HERO_VIDEO}
              muted
              playsInline
              preload="auto"
              poster={HERO_POSTER}
              aria-label="Premium automobile showcase video"
              style={{
                opacity: showHeroImage ? 0 : 1,
                transition: "opacity 0.4s ease",
              }}
            />

            <div className="hero-video-overlay"></div>

            <div className="image-label">
              ✦ DRIVE WITH CONFIDENCE
            </div>

            <div className="video-indicator">
              <span></span>
              PREMIUM AUTOMOBILES
            </div>

          </div>

        </section>

        {/* =================================
            TEST DRIVE BANNER
        ================================= */}

        <section className="test-drive-banner">

          <div className="test-drive-banner-content">

            <p className="section-label">
              EXPERIENCE YOUR DREAM CAR
            </p>

            <h2>
              Feel the Drive Before You Decide.
            </h2>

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

        {/* =================================
            SEARCH SECTION
        ================================= */}

        <section className="search-section">

          <div className="search-heading">

            <div>
              <p className="section-label">
                FIND YOUR CAR
              </p>

              <h2>
                What Are You Looking For?
              </h2>
            </div>

            <p>
              Choose your preferences and explore available cars.
            </p>

          </div>

          <SearchBar />

        </section>

        {/* =================================
            FEATURED AUTOMOBILES
        ================================= */}

        <section className="cars-section" id="cars">

          <div className="section-heading">

            <div>
              <p className="section-label">
                OUR COLLECTION
              </p>

              <h2>
                Featured Automobiles
              </h2>

              <p className="section-description">
                Explore our carefully presented automobile collection.
              </p>
            </div>

            <Link
              to="/buy-cars"
              className="view-all"
            >
              View All Cars →
            </Link>

          </div>

          <div className="car-grid">

            {featuredCars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
              />
            ))}

          </div>

        </section>

        {/* =================================
            TRAFFIC CHALLAN
        ================================= */}

        <section className="challan-section">

          <div className="challan-icon">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 3L21 19H3L12 3Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />

              <path
                d="M12 9V13"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />

              <circle
                cx="12"
                cy="16"
                r="0.8"
                fill="currentColor"
              />

            </svg>

          </div>

          <div className="challan-content">

            <p className="section-label">
              QUICK VEHICLE CHECK
            </p>

            <h2>
              Check Your Traffic Challan
            </h2>

            <p>
              Visit the official Government eChallan portal
              to check your vehicle challan status.
            </p>

          </div>

          <a
            href="https://echallan.parivahan.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="challan-btn"
          >
            Check Challan <span>↗</span>
          </a>

        </section>

        {/* =================================
            WHY CHOOSE KOVAI CARS
        ================================= */}

        <section className="why-section">

          <div className="why-heading">

            <p className="section-label">
              WHY KOVAI CARS
            </p>

            <h2>
              A Better Way to Find Your Next Car.
            </h2>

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

        {/* =================================
            SELL YOUR CAR
        ================================= */}

        <section className="sell-section">

          <div>

            <p className="section-label">
              SELL WITH KOVAI CARS
            </p>

            <h2>
              Ready for Your Next Journey?
            </h2>

            <p>
              Thinking about selling your current car?
              Connect with our team to explore your options.
            </p>

          </div>

          <Link
            to="/sell-car"
            className="primary-btn"
          >
            Get In Touch →
          </Link>

        </section>

      </main>

      <Footer />

      {/* =================================
          TEST DRIVE MODAL
      ================================= */}

      {showTestDrive && (

        <div
          className="test-drive-overlay"
          onClick={closeTestDrive}
        >

          <div
            className="test-drive-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="test-drive-title"
            onClick={(event) => event.stopPropagation()}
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

                  <p className="section-label">
                    KOVAI CARS
                  </p>

                  <h2 id="test-drive-title">
                    Book Your Test Drive
                  </h2>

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

                    <label htmlFor="test-name">
                      Full Name
                    </label>

                    <input
                      id="test-name"
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      required
                    />

                  </div>

                  <div className="test-drive-field">

                    <label htmlFor="test-phone">
                      Phone Number
                    </label>

                    <input
                      id="test-phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      pattern="[0-9]{10}"
                      maxLength={10}
                      inputMode="numeric"
                      autoComplete="tel"
                      title="Enter a valid 10-digit phone number"
                      required
                    />

                  </div>

                  <div className="test-drive-field">

                    <label htmlFor="test-email">
                      Email Address
                    </label>

                    <input
                      id="test-email"
                      type="email"
                      name="email"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      required
                    />

                  </div>

                  <div className="test-drive-field">

                    <label htmlFor="test-car">
                      Select Car
                    </label>

                    <select
                      id="test-car"
                      name="car"
                      value={formData.car}
                      onChange={handleChange}
                      required
                    >

                      <option value="">
                        Choose a car
                      </option>

                      {cars.map((car) => (

                        <option
                          key={car.id}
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

                        <option value="">
                          Select time
                        </option>

                        <option value="10:00 AM">
                          10:00 AM
                        </option>

                        <option value="11:00 AM">
                          11:00 AM
                        </option>

                        <option value="12:00 PM">
                          12:00 PM
                        </option>

                        <option value="02:00 PM">
                          02:00 PM
                        </option>

                        <option value="03:00 PM">
                          03:00 PM
                        </option>

                        <option value="04:00 PM">
                          04:00 PM
                        </option>

                        <option value="05:00 PM">
                          05:00 PM
                        </option>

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

                <div className="success-icon">
                  ✓
                </div>

                <p className="section-label">
                  REQUEST SUBMITTED
                </p>

                <h2>
                  Thank You, {formData.name}!
                </h2>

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