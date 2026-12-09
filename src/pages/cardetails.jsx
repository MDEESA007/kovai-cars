import { useParams, Link } from "react-router-dom";

import Navbar from "../components/navbar";
import Footer from "../components/footer";
import cars from "../data/cars";

import "../styles/cars.css";

function CarDetails() {

  const { id } = useParams();

  const car = cars.find((item) => item.id === Number(id));

  if (!car) {
    return (
      <>
        <Navbar />

        <div className="not-found">
          <h2>Car Not Found</h2>
          <Link to="/buy-cars">Back to Cars</Link>
        </div>

        <Footer />
      </>
    );
  }

  const price = "₹" + (car.price / 100000).toFixed(2) + " Lakh";

  return (
    <>
      <Navbar />

      <main className="details-page">

        <div className="details-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/buy-cars">Buy Cars</Link>
          <span>/</span>
          <span>{car.name}</span>
        </div>

        <div className="details-layout">

          <div className="details-main">

            <div className="details-image">
              <img src={car.image} alt={car.name} />
              <span>{car.tag}</span>
            </div>

            <div className="details-overview">
              <p className="section-label">VEHICLE OVERVIEW</p>

              <h2>About This Car</h2>

              <p>{car.description}</p>
            </div>

            <div className="specification-section">

              <h2>Specifications</h2>

              <div className="specification-grid">

                <div>
                  <small>Brand</small>
                  <strong>{car.brand}</strong>
                </div>

                <div>
                  <small>Model</small>
                  <strong>{car.model}</strong>
                </div>

                <div>
                  <small>Manufacturing Year</small>
                  <strong>{car.year}</strong>
                </div>

                <div>
                  <small>Fuel Type</small>
                  <strong>{car.fuel}</strong>
                </div>

                <div>
                  <small>Transmission</small>
                  <strong>{car.transmission}</strong>
                </div>

                <div>
                  <small>Kilometres Driven</small>
                  <strong>{car.km.toLocaleString("en-IN")} km</strong>
                </div>

                <div>
                  <small>Engine</small>
                  <strong>{car.engine}</strong>
                </div>

                <div>
                  <small>Seating Capacity</small>
                  <strong>{car.seats} Seats</strong>
                </div>

                <div>
                  <small>Ownership</small>
                  <strong>{car.owner}</strong>
                </div>

                <div>
                  <small>Colour</small>
                  <strong>{car.color}</strong>
                </div>

              </div>

            </div>

          </div>

          <aside className="details-sidebar">

            <p className="section-label">KOVAI CARS COLLECTION</p>

            <h1>{car.name}</h1>

            <p className="details-model">{car.model}</p>

            <div className="details-price">
              <small>Listed Price</small>
              <h2>{price}</h2>
            </div>

            <div className="details-short-specs">
              <p>{car.year} Model</p>
              <p>{car.fuel}</p>
              <p>{car.transmission}</p>
              <p>{car.km.toLocaleString("en-IN")} km Driven</p>
            </div>

            <button
              className="enquiry-btn"
              onClick={() =>
                window.location.href =
                  "mailto:info@kovaicars.com?subject=Car Enquiry - " +
                  encodeURIComponent(car.name)
              }
            >
              Enquire Now →
            </button>

            <button
              className="testdrive-btn"
              onClick={() =>
                window.location.href =
                  "mailto:info@kovaicars.com?subject=Test Drive - " +
                  encodeURIComponent(car.name)
              }
            >
              Request Test Drive
            </button>

            <p className="details-note">
              Sample vehicle information for frontend demonstration.
              Contact information will be updated after confirmation.
            </p>

          </aside>

        </div>

      </main>

      <Footer />
    </>
  );
}

export default CarDetails;