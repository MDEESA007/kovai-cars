function SearchBar() {
  const handleSearch = () => {
    document.getElementById("cars")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <div className="search-box">

      <div className="search-field">
        <label>BRAND</label>
        <select>
          <option>All Brands</option>
          <option>BMW</option>
          <option>Mercedes-Benz</option>
          <option>Audi</option>
          <option>Toyota</option>
          <option>Hyundai</option>
        </select>
      </div>

      <div className="search-field">
        <label>YOUR BUDGET</label>
        <select>
          <option>Select Budget</option>
          <option>Below ₹5 Lakh</option>
          <option>₹5 - ₹10 Lakh</option>
          <option>₹10 - ₹25 Lakh</option>
          <option>Above ₹25 Lakh</option>
        </select>
      </div>

      <div className="search-field">
        <label>FUEL TYPE</label>
        <select>
          <option>All Fuel Types</option>
          <option>Petrol</option>
          <option>Diesel</option>
          <option>Electric</option>
          <option>Hybrid</option>
        </select>
      </div>

      <button className="search-btn" onClick={handleSearch}>
        Search Cars →
      </button>

    </div>
  );
}

export default SearchBar;