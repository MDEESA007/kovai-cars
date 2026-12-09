import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import Navbar from "../components/navbar";
import Footer from "../components/footer";
import cars from "../data/cars";

import "../styles/cars.css";

function formatPrice(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(price);
}

function CarDetails() {
  const { id } = useParams();

  const car = cars.find(
    (item) => item.id === Number(id)
  );

  const [activeImage, setActiveImage] = useState(0);

  const gallery = car?.gallery?.length
    ? car.gallery.slice(0, 3)
    : [car?.image];

  const interiorGallery = car?.interiorImages?.length
    ? car.interiorImages
    : car?.interior?.length
      ? car.interior
      : [];

  const exteriorViews = [
    { title: "Front View", description: "Front exterior angle" },
    { title: "Side View", description: "Side exterior profile" },
    { title: "Rear View", description: "Rear exterior angle" }
  ];

  const interiorViews = [
    { title: "Dashboard View", description: "Dashboard and cabin controls" },
    { title: "Steering Wheel View", description: "Steering wheel and instrument cluster" },
    { title: "Front Seats", description: "Front seating and cabin space" },
    { title: "Rear Seats", description: "Rear seating and passenger space" }
  ];

  useEffect(() => {
    setActiveImage(0);
  }, [id]);

  useEffect(() => {
    if (!car || gallery.length <= 1) return;

    const interval = setInterval(() => {
      setActiveImage((current) =>
        (current + 1) % gallery.length
      );
    }, 2000);

    return () => clearInterval(interval);
  }, [id, gallery.length]);

  if (!car) {
    return (
      <>
        <Navbar />

        <section className="not-found">
          <h1>Vehicle Not Found</h1>

          <p>
            The vehicle you are looking for is unavailable.
          </p>

          <Link to="/buy-cars">
            Explore Available Cars
          </Link>
        </section>

        <Footer />
      </>
    );
  }

  const changeImage = (direction) => {
    setActiveImage((current) => {
      return (
        current + direction + gallery.length
      ) % gallery.length;
    });
  };

  const enquiryEmail = "info@kovaicars.com";

  const enquirySubject = encodeURIComponent(
    `Vehicle Enquiry - ${car.name}`
  );

  const enquiryBody = encodeURIComponent(
    `Hello Kovai Cars,\n\nI am interested in the following vehicle:\n\nVehicle: ${car.name}\nModel: ${car.model}\nYear: ${car.year}\nPrice: ${formatPrice(car.price)}\n\nPlease contact me with more information.\n\nThank you.`
  );

  const enquiryLink =
    `mailto:${enquiryEmail}?subject=${enquirySubject}&body=${enquiryBody}`;

  const testDriveSubject = encodeURIComponent(
    `Test Drive Request - ${car.name}`
  );

  const testDriveBody = encodeURIComponent(
    `Hello Kovai Cars,\n\nI would like to enquire about a test drive for:\n\nVehicle: ${car.name}\nModel: ${car.model}\nYear: ${car.year}\n\nPlease contact me to arrange a suitable time.\n\nThank you.`
  );

  const testDriveLink =
    `mailto:${enquiryEmail}?subject=${testDriveSubject}&body=${testDriveBody}`;

  return (
    <>
      <Navbar />

      <main className="details-page">

        {/* BREADCRUMB */}

        <div className="details-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/buy-cars">Buy Cars</Link>
          <span>/</span>
          <strong>{car.name}</strong>
        </div>

        {/* MAIN DETAILS */}

        <section className="details-layout">

          <div className="details-main">

            {/* IMAGE GALLERY */}

            <div className="details-gallery">

              <div className="details-image">

                <img
                  key={gallery[activeImage]}
                  src={gallery[activeImage]}
                  alt={`${car.name} gallery view ${activeImage + 1}`}
                />

                <button
                  type="button"
                  className="gallery-arrow gallery-prev"
                  onClick={() => changeImage(-1)}
                  aria-label="Previous image"
                >
                  ‹
                </button>

                <button
                  type="button"
                  className="gallery-arrow gallery-next"
                  onClick={() => changeImage(1)}
                  aria-label="Next image"
                >
                  ›
                </button>

                <span className="gallery-counter">
                  {activeImage + 1} / {gallery.length}
                </span>

                <span className="gallery-auto-label">
                  AUTO GALLERY
                </span>

              </div>

              <div className="gallery-thumbnails">

                {gallery.map((image, index) => (

                  <button
                    type="button"
                    key={index}
                    className={
                      activeImage === index
                        ? "gallery-thumbnail active"
                        : "gallery-thumbnail"
                    }
                    onClick={() => setActiveImage(index)}
                    aria-label={`View image ${index + 1}`}
                  >

                    <img
                      src={image}
                      alt={`${car.name} thumbnail ${index + 1}`}
                    />

                  </button>

                ))}

              </div>

            </div>

            {/* VEHICLE OVERVIEW */}

            <section className="details-overview">

              <div className="details-title-row">

                <div>
                  <span className="gold-label">
                    {car.tag}
                  </span>

                  <h1>{car.name}</h1>

                  <p>{car.model}</p>
                </div>

                <span className="details-year">
                  {car.year}
                </span>

              </div>

              <p className="details-description">
                {car.description}
              </p>

              <div className="details-quick-specs">

                <div>
                  <span>Fuel Type</span>
                  <strong>{car.fuel}</strong>
                </div>

                <div>
                  <span>Transmission</span>
                  <strong>{car.transmission}</strong>
                </div>

                <div>
                  <span>Driven</span>
                  <strong>
                    {car.km.toLocaleString("en-IN")} km
                  </strong>
                </div>

                <div>
                  <span>Body Type</span>
                  <strong>{car.bodyType}</strong>
                </div>

              </div>

            </section>

            {/* SPECIFICATIONS */}

            <section className="specification-section">

              <div className="details-section-heading">
                <span className="gold-label">
                  VEHICLE INFORMATION
                </span>

                <h2>Technical Specifications</h2>
              </div>

              <div className="specification-grid">

                {[
                  ["Brand", car.brand],
                  ["Model", car.model],
                  ["Manufacturing Year", car.year],
                  ["Fuel Type", car.fuel],
                  ["Transmission", car.transmission],
                  ["Kilometres Driven", `${car.km.toLocaleString("en-IN")} km`],
                  ["Engine Capacity", car.engine],
                  ["Engine Type", car.engineType],
                  ["Cylinders", car.cylinders],
                  ["Maximum Power", car.power],
                  ["Maximum Torque", car.torque],
                  ["Seating Capacity", `${car.seats} Seats`],
                  ["Exterior Colour", car.color],
                  ["Ownership", car.owner],
                  ["Vehicle Condition", car.condition],
                  ["Insurance", car.insurance]
                ].map(([label, value]) => (

                  <div className="specification-item" key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>

                ))}

              </div>

            </section>

            {/* ENGINE SECTION */}

            <section className="engine-section">

              <div className="details-section-heading">
                <span className="gold-label">
                  PERFORMANCE
                </span>

                <h2>Engine & Performance</h2>

                <p>
                  Explore the key performance information of this vehicle.
                </p>
              </div>

              <div className="engine-visual">

                <div className="engine-animation">

                  <div className="engine-ring ring-one"></div>
                  <div className="engine-ring ring-two"></div>

                  <div className="engine-core">
                    <span>ENGINE</span>
                    <strong>{car.engine}</strong>
                    <small>{car.fuel}</small>
                  </div>

                  <div className="engine-particle particle-one"></div>
                  <div className="engine-particle particle-two"></div>
                  <div className="engine-particle particle-three"></div>
                  <div className="engine-particle particle-four"></div>

                </div>

                <div className="engine-visual-info">
                  <span className="gold-label">
                    POWERTRAIN
                  </span>

                  <h3>{car.engineType}</h3>

                  <p>
                    {car.cylinders}-cylinder engine configuration
                    with {car.power} maximum power and
                    {` ${car.torque}`} maximum torque.
                  </p>

                  <span className="engine-demo-note">
                    Illustrative CSS animation – not a real
                    mechanical 3D assembly.
                  </span>
                </div>

              </div>

              <div className="engine-spec-grid">

                <div>
                  <span>Engine Capacity</span>
                  <strong>{car.engine}</strong>
                </div>

                <div>
                  <span>Engine Type</span>
                  <strong>{car.engineType}</strong>
                </div>

                <div>
                  <span>Cylinders</span>
                  <strong>{car.cylinders}</strong>
                </div>

                <div>
                  <span>Maximum Power</span>
                  <strong>{car.power}</strong>
                </div>

                <div>
                  <span>Maximum Torque</span>
                  <strong>{car.torque}</strong>
                </div>

                <div>
                  <span>Transmission</span>
                  <strong>{car.transmission}</strong>
                </div>

              </div>

            </section>

            {/* EXTERIOR */}

            <section className="visual-detail-section">

              <div className="details-section-heading">
                <span className="gold-label">
                  EXTERIOR
                </span>

                <h2>Exterior Highlights</h2>
              </div>

              <div className="visual-detail-grid exterior-detail-grid">

                {exteriorViews.map((view, index) => (
                  <div className="visual-detail-card" key={view.title}>
                    <img
                      src={gallery[index]}
                      alt={`${car.brand} ${car.name} ${view.title}`}
                      loading="lazy"
                    />

                    <div>
                      <h3>{view.title}</h3>
                      <p>{view.description}</p>
                    </div>
                  </div>
                ))}

              </div>

            </section>

            {/* INTERIOR */}

            <section className="visual-detail-section">

              <div className="details-section-heading">
                <span className="gold-label">
                  INTERIOR
                </span>

                <h2>Interior & Comfort</h2>

              </div>

              {interiorGallery.length === 4 ? (
                <div className="visual-detail-grid interior-detail-grid">
                  {interiorViews.map((view, index) => (
                    <div className="visual-detail-card" key={view.title}>
                      <img
                        src={interiorGallery[index]}
                        alt={`${car.brand} ${car.name} ${view.title}`}
                        loading="lazy"
                      />

                      <div>
                        <h3>{view.title}</h3>
                        <p>{view.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="interior-placeholder">
                  <h3>Premium Cabin Experience</h3>
                </div>
              )}

            </section>

          </div>

          {/* PRICE SIDEBAR */}

          <aside className="details-sidebar">

            <div className="details-price">

              <span className="gold-label">
                VEHICLE PRICE
              </span>

              <h2>{formatPrice(car.price)}</h2>

              <p>Indicative listed price</p>

              <a
                href={enquiryLink}
                className="enquiry-btn"
              >
                Enquire Now →
              </a>

              <a
                href={testDriveLink}
                className="testdrive-btn"
              >
                Request Test Drive
              </a>

              <div className="details-note">
                <span>✓</span>
                <p>
                  Contact the team for vehicle availability
                  and further information.
                </p>
              </div>

            </div>

            <div className="details-short-specs">

              <h3>Vehicle Summary</h3>

              <div>
                <span>Year</span>
                <strong>{car.year}</strong>
              </div>

              <div>
                <span>Fuel</span>
                <strong>{car.fuel}</strong>
              </div>

              <div>
                <span>Transmission</span>
                <strong>{car.transmission}</strong>
              </div>

              <div>
                <span>Driven</span>
                <strong>
                  {car.km.toLocaleString("en-IN")} km
                </strong>
              </div>

              <div>
                <span>Ownership</span>
                <strong>{car.owner}</strong>
              </div>

            </div>

            <div className="details-contact-card">
              <h3>Need Assistance?</h3>

              <p>
                Contact our team for additional vehicle
                information.
              </p>

              <a href={enquiryLink}>
                Send an Enquiry →
              </a>
            </div>

          </aside>

        </section>

      </main>

      <Footer />
    </>
  );
}

export default CarDetails;