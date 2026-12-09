import { Link } from "react-router-dom";

function formatPrice(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(price);
}

function CarCard({ car }) {
  return (
    <article className="car-card">
      <Link
        to={`/car/${car.id}`}
        className="car-card-link"
        aria-label={`View ${car.name} details`}
      >
        <div className="car-image">
          <img
            src={car.image}
            alt={`${car.name} vehicle`}
            loading="lazy"
          />

          {car.tag && (
            <span className="car-tag">{car.tag}</span>
          )}
        </div>
      </Link>

      <div className="car-info">
        <div className="car-title-row">
          <h3>{car.name}</h3>
          <span className="car-year">{car.year}</span>
        </div>

        <p className="car-model">{car.model}</p>

        <div className="car-specs">
          <span>⛽ {car.fuel}</span>
          <span>⚙ {car.transmission}</span>
          <span>◉ {car.km.toLocaleString("en-IN")} km</span>
        </div>

        <div className="car-bottom">
          <div className="car-price">
            <small>Starting Price</small>
            <h3>{formatPrice(car.price)}</h3>
          </div>

          <Link
            to={`/car/${car.id}`}
            className="view-details-btn"
          >
            VIEW DETAILS
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default CarCard;