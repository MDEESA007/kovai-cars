import Navbar from "../components/navbar";
import "../styles/InnerPages.css";

function About() {
  return (
    <>
      <Navbar />

      <section className="inner-hero">
        <span className="gold-label">ABOUT KOVAI CARS</span>
        <h1>Driven by Trust. Defined by Excellence.</h1>
        <p>
          Making your journey towards the perfect automobile
          simple, comfortable and memorable.
        </p>
      </section>

      <section className="content-section">
        <div className="content-grid">
          <div>
            <span className="gold-label">OUR STORY</span>
            <h2>Your Trusted Destination for Premium Cars</h2>
          </div>

          <p>
            Kovai Cars is a customer-focused automobile platform based
            in Coimbatore, Tamil Nadu. We aim to make discovering and
            choosing your next car a smooth and enjoyable experience.

            Our platform brings together a collection of automobiles
            with useful information to help customers make informed
            decisions.
          </p>
        </div>

        <div className="feature-grid">
          <div className="feature-box">
            <h3>Our Mission</h3>
            <p>
              To provide a convenient and transparent automobile
              discovery experience.
            </p>
          </div>

          <div className="feature-box">
            <h3>Our Vision</h3>
            <p>
              To become a trusted destination for customers looking
              for their ideal automobiles.
            </p>
          </div>

          <div className="feature-box">
            <h3>Our Values</h3>
            <p>
              Customer satisfaction, transparency, quality and
              professional service.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;