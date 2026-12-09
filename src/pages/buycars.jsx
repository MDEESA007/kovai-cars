import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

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

function BuyCars() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState("");

  const [brand, setBrand] = useState(
    searchParams.get("brand") || ""
  );

  const [fuel, setFuel] = useState(
    searchParams.get("fuel") || ""
  );

  const [budget, setBudget] = useState(
    searchParams.get("budget") || ""
  );

  const [transmission, setTransmission] = useState("");
  const [bodyType, setBodyType] = useState("");
  const [year, setYear] = useState("");
  const [kmDriven, setKmDriven] = useState("");
  const [sort, setSort] = useState("featured");

  const brands = [...new Set(cars.map((car) => car.brand))].sort();

  const years = [...new Set(cars.map((car) => car.year))]
    .sort((a, b) => b - a);

  // =====================================
  // FILTER INDIVIDUAL CAR LISTINGS
  // =====================================

  const filteredCars = useMemo(() => {
    let result = [...cars];

    if (search.trim()) {
      const keyword = search.toLowerCase();

      result = result.filter((car) =>
        `${car.name} ${car.brand} ${car.model}`
          .toLowerCase()
          .includes(keyword)
      );
    }

    if (brand) {
      result = result.filter((car) => car.brand === brand);
    }

    if (fuel) {
      result = result.filter((car) => car.fuel === fuel);
    }

    if (transmission) {
      result = result.filter(
        (car) => car.transmission === transmission
      );
    }

    if (bodyType) {
      result = result.filter(
        (car) => car.bodyType === bodyType
      );
    }

    if (year) {
      result = result.filter(
        (car) => car.year === Number(year)
      );
    }

    if (kmDriven === "under10") {
      result = result.filter((car) => car.km < 10000);
    } else if (kmDriven === "10to20") {
      result = result.filter(
        (car) => car.km >= 10000 && car.km <= 20000
      );
    } else if (kmDriven === "20to30") {
      result = result.filter(
        (car) => car.km > 20000 && car.km <= 30000
      );
    } else if (kmDriven === "above30") {
      result = result.filter((car) => car.km > 30000);
    }

    if (budget === "under10") {
      result = result.filter((car) => car.price < 1000000);
    } else if (budget === "10to20") {
      result = result.filter(
        (car) => car.price >= 1000000 && car.price <= 2000000
      );
    } else if (budget === "20to40") {
      result = result.filter(
        (car) => car.price > 2000000 && car.price <= 4000000
      );
    } else if (budget === "above40") {
      result = result.filter((car) => car.price > 4000000);
    }

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "newest") {
      result.sort((a, b) => b.year - a.year);
    } else if (sort === "km") {
      result.sort((a, b) => a.km - b.km);
    }

    return result;
  }, [
    search,
    brand,
    fuel,
    transmission,
    bodyType,
    year,
    kmDriven,
    budget,
    sort
  ]);

  // =====================================
  // GROUP CARS BY BRAND + MODEL NAME
  // =====================================

  const groupedCars = useMemo(() => {
    const groups = new Map();

    filteredCars.forEach((car) => {
      const groupKey = `${car.brand}__${car.name}`;

      if (!groups.has(groupKey)) {
        groups.set(groupKey, {
          brand: car.brand,
          name: car.name,
          listings: []
        });
      }

      groups.get(groupKey).listings.push(car);
    });

    return Array.from(groups.values());
  }, [filteredCars]);

  // =====================================
  // URL SEARCH
  // =====================================

  const updateHomeSearch = (key, value) => {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    setSearchParams(params);
  };

  // =====================================
  // CLEAR FILTERS
  // =====================================

  const clearFilters = () => {
    setSearch("");
    setBrand("");
    setFuel("");
    setBudget("");
    setTransmission("");
    setBodyType("");
    setYear("");
    setKmDriven("");
    setSort("featured");

    setSearchParams({});
  };

  return (
    <>
      <Navbar />

      <main className="buy-page">

        {/* PAGE BANNER */}

        <section className="buy-banner">
          <div className="buy-banner-content">

            <span className="gold-label">
              KOVAI CARS COLLECTION
            </span>

            <h1>
              Find Your Perfect
              <span> Drive.</span>
            </h1>

            <p>
              Explore our curated collection of premium automobiles
              and discover the vehicle that matches your lifestyle.
            </p>

            <div className="banner-stats">

              <div>
                <strong>{groupedCars.length}+</strong>
                <span>Car Models</span>
              </div>

              <div>
                <strong>Premium</strong>
                <span>Collection</span>
              </div>

              <div>
                <strong>Easy</strong>
                <span>Discovery</span>
              </div>

            </div>
          </div>
        </section>

        {/* INVENTORY */}

        <section className="inventory-section">

          <div className="inventory-heading">

            <div>
              <span className="gold-label">
                EXPLORE OUR INVENTORY
              </span>

              <h2>Available Car Models</h2>

              <p>
                Explore our collection and scroll through available
                cars under each model.
              </p>
            </div>

            <div className="inventory-count">
              <strong>{groupedCars.length}</strong>
              <span>Models Found</span>
            </div>

          </div>

          <div className="inventory-layout">

            {/* FILTER SIDEBAR */}

            <aside className="filter-panel">

              <div className="filter-heading">

                <h3>Filters</h3>

                <button
                  type="button"
                  onClick={clearFilters}
                >
                  Clear All
                </button>

              </div>

              <div className="filter-group">

                <label htmlFor="inventory-search">
                  Search Vehicle
                </label>

                <input
                  id="inventory-search"
                  type="search"
                  placeholder="Search car or model..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

              </div>

              <div className="filter-group">

                <label htmlFor="brand-filter">
                  Brand
                </label>

                <select
                  id="brand-filter"
                  value={brand}
                  onChange={(e) => {
                    setBrand(e.target.value);
                    updateHomeSearch("brand", e.target.value);
                  }}
                >

                  <option value="">All Brands</option>

                  {brands.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}

                </select>

              </div>

              <div className="filter-group">

                <label htmlFor="budget-filter">
                  Price Range
                </label>

                <select
                  id="budget-filter"
                  value={budget}
                  onChange={(e) => {
                    setBudget(e.target.value);
                    updateHomeSearch("budget", e.target.value);
                  }}
                >

                  <option value="">Any Budget</option>
                  <option value="under10">Below ₹10 Lakh</option>
                  <option value="10to20">₹10 – ₹20 Lakh</option>
                  <option value="20to40">₹20 – ₹40 Lakh</option>
                  <option value="above40">Above ₹40 Lakh</option>

                </select>

              </div>

              <div className="filter-group">

                <label htmlFor="fuel-filter">
                  Fuel Type
                </label>

                <select
                  id="fuel-filter"
                  value={fuel}
                  onChange={(e) => {
                    setFuel(e.target.value);
                    updateHomeSearch("fuel", e.target.value);
                  }}
                >

                  <option value="">All Fuel Types</option>
                  <option value="Petrol">Petrol</option>
                  <option value="Diesel">Diesel</option>
                  <option value="Electric">Electric</option>
                  <option value="Hybrid">Hybrid</option>

                </select>

              </div>

              <div className="filter-group">

                <label htmlFor="transmission-filter">
                  Transmission
                </label>

                <select
                  id="transmission-filter"
                  value={transmission}
                  onChange={(e) =>
                    setTransmission(e.target.value)
                  }
                >

                  <option value="">All Transmissions</option>
                  <option value="Manual">Manual</option>
                  <option value="Automatic">Automatic</option>

                </select>

              </div>

              <div className="filter-group">

                <label htmlFor="body-filter">
                  Body Type
                </label>

                <select
                  id="body-filter"
                  value={bodyType}
                  onChange={(e) =>
                    setBodyType(e.target.value)
                  }
                >

                  <option value="">All Body Types</option>
                  <option value="SUV">SUV</option>
                  <option value="Sedan">Sedan</option>
                  <option value="Hatchback">Hatchback</option>

                </select>

              </div>

              <div className="filter-group">

                <label htmlFor="year-filter">
                  Manufacturing Year
                </label>

                <select
                  id="year-filter"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                >

                  <option value="">All Years</option>

                  {years.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}

                </select>

              </div>

              <div className="filter-group">

                <label htmlFor="km-filter">
                  Kilometres Driven
                </label>

                <select
                  id="km-filter"
                  value={kmDriven}
                  onChange={(e) => setKmDriven(e.target.value)}
                >

                  <option value="">Any Distance</option>
                  <option value="under10">Below 10,000 km</option>
                  <option value="10to20">10,000 – 20,000 km</option>
                  <option value="20to30">20,000 – 30,000 km</option>
                  <option value="above30">Above 30,000 km</option>

                </select>

              </div>

            </aside>

            {/* MODEL COLLECTION */}

            <div className="inventory-content">

              <div className="inventory-toolbar">

                <p>
                  Showing{" "}
                  <strong>{groupedCars.length}</strong>{" "}
                  models
                </p>

                <select
                  aria-label="Sort vehicles"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >

                  <option value="featured">Featured</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="newest">Newest First</option>
                  <option value="km">Lowest Kilometres</option>

                </select>

              </div>

              {groupedCars.length > 0 ? (

                <div className="inventory-grid">

                  {groupedCars.map((group) => {

                    const listings = group.listings;

                    const startingPrice = Math.min(
                      ...listings.map((car) => car.price)
                    );

                    const firstCar = listings[0];

                    return (

                      <article
                        className="inventory-card model-inventory-card"
                        key={`${group.brand}-${group.name}`}
                      >

                        {/* MODEL CARD HEADING */}

                        <div className="model-card-heading">

                          <div>
                            <span className="model-brand">
                              {group.brand}
                            </span>

                            <h3>{group.name}</h3>

                            <p>
                              {listings.length} Available Listings
                            </p>
                          </div>

                          <span className="model-year">
                            {Math.max(
                              ...listings.map((car) => car.year)
                            )}
                          </span>

                        </div>

                        {/* SAME MODEL CAR IMAGE SCROLL */}

                        <div className="model-image-scroll">

                          <div className="model-image-track">

                            {listings.map((car, index) => (

                              <Link
                                to={`/car/${car.id}`}
                                className="model-image-slide"
                                key={car.id}
                                title={`${car.brand} ${car.name} - ${car.color}`}
                              >

                                <img
                                  src={
                                    car.image ||
                                    car.gallery?.[0] ||
                                    ""
                                  }
                                  alt={`${car.brand} ${car.name} ${car.color || ""}`}
                                  loading="lazy"
                                />

                                <span className="model-image-number">
                                  {index + 1}
                                </span>

                              </Link>

                            ))}

                          </div>

                        </div>

                        {/* SCROLL HINT */}

                        {listings.length > 1 && (
                          <div className="model-scroll-hint">
                            <span>←</span>
                            Scroll to explore available cars
                            <span>→</span>
                          </div>
                        )}

                        {/* MODEL INFORMATION */}

                        <div className="inventory-card-content">

                          <div className="model-card-specs">

                            <span>
                              ⛽ {firstCar.fuel}
                            </span>

                            <span>
                              ⚙ {firstCar.transmission}
                            </span>

                            <span>
                              ◈ {firstCar.bodyType}
                            </span>

                          </div>

                          <div className="inventory-card-bottom">

                            <div>
                              <small>Starting Price</small>

                              <h3>
                                {formatPrice(startingPrice)}
                              </h3>
                            </div>

                            <Link
                              to={`/car/${firstCar.id}`}
                              className="inventory-view-btn"
                            >
                              Explore Cars ↗
                            </Link>

                          </div>

                        </div>

                      </article>

                    );

                  })}

                </div>

              ) : (

                <div className="no-cars-found">

                  <div>⌕</div>

                  <h3>No Models Found</h3>

                  <p>
                    No car models match your current filters.
                    Try adjusting your search criteria.
                  </p>

                  <button
                    type="button"
                    onClick={clearFilters}
                  >
                    Clear Filters
                  </button>

                </div>

              )}

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}

export default BuyCars;