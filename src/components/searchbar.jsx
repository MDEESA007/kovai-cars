import { useState } from "react";
import { useNavigate } from "react-router-dom";
import cars from "../data/cars";

function SearchBar() {

  const navigate = useNavigate();

  const [brand, setBrand] = useState("");
  const [budget, setBudget] = useState("");
  const [fuel, setFuel] = useState("");

  const brands = [
    ...new Set(cars.map((car) => car.brand))
  ].sort();

  const handleSearch = (e) => {

    e.preventDefault();

    const params = new URLSearchParams();

    if (brand) {
      params.set("brand", brand);
    }

    if (budget) {
      params.set("budget", budget);
    }

    if (fuel) {
      params.set("fuel", fuel);
    }

    navigate(`/buy-cars?${params.toString()}`);

  };

  return (

    <form className="search-box" onSubmit={handleSearch}>

      <div className="search-field">

        <label htmlFor="search-brand">
          BRAND
        </label>

        <select
          id="search-brand"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        >

          <option value="">
            All Brands
          </option>

          {brands.map((item) => (
            <option value={item} key={item}>
              {item}
            </option>
          ))}

        </select>

      </div>

      <div className="search-field">

        <label htmlFor="search-budget">
          YOUR BUDGET
        </label>

        <select
          id="search-budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        >

          <option value="">
            Any Budget
          </option>

          <option value="under10">
            Below ₹10 Lakh
          </option>

          <option value="10to20">
            ₹10 - ₹20 Lakh
          </option>

          <option value="20to40">
            ₹20 - ₹40 Lakh
          </option>

          <option value="above40">
            Above ₹40 Lakh
          </option>

        </select>

      </div>

      <div className="search-field">

        <label htmlFor="search-fuel">
          FUEL TYPE
        </label>

        <select
          id="search-fuel"
          value={fuel}
          onChange={(e) => setFuel(e.target.value)}
        >

          <option value="">
            All Fuel Types
          </option>

          <option value="Petrol">
            Petrol
          </option>

          <option value="Diesel">
            Diesel
          </option>

          <option value="Electric">
            Electric
          </option>

          <option value="Hybrid">
            Hybrid
          </option>

        </select>

      </div>

      <button
        type="submit"
        className="search-btn"
      >
        Search Cars →
      </button>

    </form>

  );
}

export default SearchBar;