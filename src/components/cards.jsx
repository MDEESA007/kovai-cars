function CarCard({ car }) {
  return (
    <div className="car-card">

      <div className="car-image">
        <img src={car.image} alt={car.name} />
        <span className="car-tag">{car.tag}</span>
      </div>

      <div className="car-info">

        <h3>{car.name}</h3>

        <div className="car-specs">
          <span>{car.year}</span>
          <span>{car.fuel}</span>
          <span>{car.transmission}</span>
        </div>

        <div className="car-bottom">

          <div>
            <small>Price</small>
            <h3>{car.price}</h3>
          </div>

          <button className="arrow-btn" aria-label={`View ${car.name}`}>
            ↗
          </button>

        </div>

      </div>
    </div>
  );
}

export default CarCard;