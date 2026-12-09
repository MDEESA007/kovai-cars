import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import Navbar from "../components/navbar";
import Footer from "../components/footer";
import cars from "../data/cars";

import "../styles/cars.css";

function BuyCars() {
  // Read filters passed from the Home page SearchBar
  const [searchParams, setSearchParams] = useSearchParams();

  // Search and filter states
  const [search, setSearch] = useState("");

  const [brand, setBrand] = useState(
    searchParams.get("brand") || "All"
  );

  const [fuel, setFuel] = useState(
    searchParams.get("fuel") || "All"
  );

  const [budget, setBudget] = useState(
    searchParams.get("budget") || "All"
  );
  const [transmission, setTransmission] = useState("All");
  const [bodyType, setBodyType] = useState("All");
  const [sort, setSort] = useState("default");
  // Generate filters automatically from car data
  const brands = [
    ...new Set(cars.map((car) => car.brand)),
  ].sort();

  const fuels = [
    ...new Set(cars.map((car) => car.fuel)),
  ].sort();

  const transmissions = [
    ...new Set(cars.map((car) => car.transmission)),
  ].sort();

  const bodyTypes = [
    ...new Set(cars.map((car) => car.bodyType)),
  ].sort();

  // Price formatting
  const formatPrice = (price) => {
    return "₹" + (price / 100000).toFixed(2) + " Lakh";
  };
  // Filter and sort cars
  const filteredCars = useMemo(() => {
    let result = cars.filter((car) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        car.name.toLowerCase().includes(searchText) ||
        car.brand.toLowerCase().includes(searchText) ||
        car.model.toLowerCase().includes(searchText);

      const matchesBrand =
        brand === "All" || car.brand === brand;

      const matchesFuel =
        fuel === "All" || car.fuel === fuel;

      const matchesTransmission =
        transmission === "All" ||
        car.transmission === transmission;

      const matchesBody =
        bodyType === "All" || car.bodyType === bodyType;

      // Budget filtering
      let matchesBudget = true;

      if (budget === "under10") {
        matchesBudget = car.price < 1000000;
      } else if (budget === "10to20") {
        matchesBudget =
          car.price >= 1000000 &&
          car.price <= 2000000;
      } else if (budget === "20to40") {
        matchesBudget =
          car.price > 2000000 &&
          car.price <= 4000000;
      } else if (budget === "above40") {
        matchesBudget = car.price > 4000000;
      }
      return (
        matchesSearch &&
        matchesBrand &&
        matchesFuel &&
        matchesTransmission &&
        matchesBody &&
        matchesBudget
      );
    });
    // Sorting
    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "new") {
      result.sort((a, b) => b.year - a.year);
    }
    return result;
  }, [
    search,
    brand,
    fuel,
    transmission,
    bodyType,
    budget,
    sort,
  ]);
  // Reset all filters
  const resetFilters = () => {
    setSearch("");
    setBrand("All");
    setFuel("All");
    setTransmission("All");
    setBodyType("All");
    setBudget("All");
    setSort("default");
    // Clear URL search parameters
    setSearchParams({});
  };
  return (
    <>
      <Navbar />
      <main className="buy-page">
        {/* PAGE BANNER */}
        <section className="buy-banner">
          <div>
            <p>THE KOVAI CARS COLLECTION</p>
            <h1>
              Find the Car
              <br />
              <span>That Moves You.</span>
            </h1>
            <p className="banner-description">
              Explore our collection and discover
              your next driving experience.
            </p>
          </div>
          <div className="banner-stat">
            <span>{cars.length}+</span>
            <small>Sample Vehicles</small>
          </div>
        </section>
        {/* INVENTORY */}
        <section className="inventory-section">

          <div className="inventory-heading">
            <div>
              <p className="section-label">
                EXPLORE INVENTORY
              </p>
              <h2>Available Cars</h2>
            </div>
            <div className="inventory-search">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search by car name, brand or model..."
                value={search}
                onChange={(e) => setSearch(e.target.value)} />
            </div>
          </div>
          <div className="inventory-layout">
            {/* FILTER SIDEBAR */}
            <aside className="filter-panel">
              <div className="filter-heading">
                <h3>Filters</h3>
                <button
                  type="button"
                  onClick={resetFilters}
                >
                  Reset
                </button>
              </div>
              {/* BRAND FILTER */}
              <div className="filter-group">
                <label>BRAND</label>
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                >
                  <option value="All">All Brands</option>

                  {brands.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              {/* BUDGET FILTER */}
              <div className="filter-group">
                <label>PRICE RANGE</label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                >
                  <option value="All">Any Budget</option>
                  <option value="under10">Below ₹10 Lakh</option>
                  <option value="10to20">₹10 - ₹20 Lakh</option>
                  <option value="20to40">₹20 - ₹40 Lakh</option>
                  <option value="above40">Above ₹40 Lakh</option>
                </select>
              </div>
              {/* FUEL FILTER */}
              <div className="filter-group">
                <label>FUEL TYPE</label>
                <select
                  value={fuel}
                  onChange={(e) => setFuel(e.target.value)}
                >
                  <option value="All">All Fuel Types</option>
                  {fuels.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              {/* TRANSMISSION FILTER */}
              <div className="filter-group">
                <label>TRANSMISSION</label>
                <select
                  value={transmission}
                  onChange={(e) =>
                    setTransmission(e.target.value)
                  }
                >
                  <option value="All">
                    All Transmissions
                  </option>

                  {transmissions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              {/* BODY TYPE FILTER */}
              <div className="filter-group">
                <label>BODY TYPE</label>
                <select
                  value={bodyType}
                  onChange={(e) =>
                    setBodyType(e.target.value)
                  }
                >
                  <option value="All">
                    All Body Types
                  </option>
                  {bodyTypes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </aside>
            {/* CAR RESULTS */}
            <div className="inventory-results">
              <div className="results-top">
                <p>
                  Showing{" "}
                  <strong>{filteredCars.length}</strong>{" "}
                  cars
                </p>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value="default">
                    Sort: Recommended
                  </option>
                  <option value="low">
                    Price: Low to High
                  </option>
                  <option value="high">
                    Price: High to Low
                  </option>
                  <option value="new">
                    Newest First
                  </option>
                </select>
              </div>
              {/* CAR GRID */}
              <div className="inventory-grid">

                {filteredCars.length > 0 ? (

                  filteredCars.map((car) => (

                    <article
                      className="inventory-card"
                      key={car.id} >
                      <Link
                        to={`/car/${car.id}`}
                        className="inventory-image"
                      >
                        <img
                          src={car.image}
                          alt={car.name}
                          loading="lazy"/>
                        <span className="inventory-tag">
                          {car.tag}
                        </span>
                      </Link>
                      <div className="inventory-info">
                        <p className="inventory-year">
                          {car.year} MODEL
                        </p>
                        <h3>{car.name}</h3>

                        <p className="inventory-variant">
                          {car.model}
                        </p>

                        <div className="inventory-specs">
                          <span>⛽ {car.fuel}</span>
                          <span>⚙ {car.transmission}</span>
                          <span>
                            ◷ {car.km.toLocaleString("en-IN")} km
                          </span>
                        </div>
                        <div className="inventory-price">
                          <div>
                            <small>Listed Price</small>
                            <h2>
                              {formatPrice(car.price)}
                            </h2>
                          </div>
                          <Link
                            to={`/car/${car.id}`}
                            className="details-btn"
                          >
                            View Details →
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))
                ) : (
                  <div className="no-results">
                    <span>⌕</span>
                    <h3>No cars found</h3>
                    <p>
                      Try changing your search or filters.
                    </p>
                    <button
                      type="button"
                      onClick={resetFilters}>
                      Clear Filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default BuyCars;