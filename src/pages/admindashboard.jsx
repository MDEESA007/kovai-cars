import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import initialCars from "../data/cars";
import "../styles/Admin.css";

const requestKeys = {
  enquiries: [
    "kovaiEnquiries",
    "kovaiContacts",
    "contactMessages",
    "contacts",
  ],
  testDrives: [
    "kovaiTestDrives",
    "testDriveBookings",
    "testDrives",
  ],
  sellRequests: [
    "kovaiSellRequests",
    "sellCarRequests",
    "sellRequests",
  ],
};

function readStorageArray(keys) {
  for (const key of keys) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "null");

      if (Array.isArray(value)) {
        return value;
      }
    } catch {
      // Ignore invalid localStorage data.
    }
  }

  return [];
}

function AdminDashboard() {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("Dashboard");

  const [cars, setCars] = useState(() => {
    try {
      const savedCars = JSON.parse(localStorage.getItem("kovaiCars"));

      return Array.isArray(savedCars) ? savedCars : initialCars;
    } catch {
      return initialCars;
    }
  });

  const [enquiries, setEnquiries] = useState([]);
  const [testDrives, setTestDrives] = useState([]);
  const [sellRequests, setSellRequests] = useState([]);

  const [showCarForm, setShowCarForm] = useState(false);
  const [editingCarId, setEditingCarId] = useState(null);

  const emptyForm = {
    name: "",
    brand: "",
    model: "",
    year: new Date().getFullYear(),
    price: "",
    fuel: "Petrol",
    transmission: "Automatic",
    bodyType: "Sedan",
    km: "",
    image: "",
    tag: "New Arrival",
  };

  const [form, setForm] = useState(emptyForm);

  // LOAD LATEST CUSTOMER REQUESTS
  const refreshRequests = useCallback(() => {
    setEnquiries(readStorageArray(requestKeys.enquiries));
    setTestDrives(readStorageArray(requestKeys.testDrives));
    setSellRequests(readStorageArray(requestKeys.sellRequests));
  }, []);

  useEffect(() => {
    refreshRequests();

    // Refresh when the admin returns to this browser tab.
    window.addEventListener("focus", refreshRequests);

    // Refresh when localStorage changes in another tab.
    window.addEventListener("storage", refreshRequests);

    return () => {
      window.removeEventListener("focus", refreshRequests);
      window.removeEventListener("storage", refreshRequests);
    };
  }, [refreshRequests]);

  // SAVE CAR INVENTORY
  useEffect(() => {
    localStorage.setItem("kovaiCars", JSON.stringify(cars));
  }, [cars]);

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("kovaiAdminLoggedIn");
    navigate("/login");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const openAddForm = () => {
    setEditingCarId(null);
    setForm(emptyForm);
    setShowCarForm(true);
  };

  const openEditForm = (car) => {
    setEditingCarId(car.id);

    setForm({
      ...emptyForm,
      ...car,
      price: car.price ?? "",
      km: car.km ?? "",
    });

    setShowCarForm(true);
  };

  // ADD / UPDATE CAR
  const handleSaveCar = (e) => {
    e.preventDefault();

    if (editingCarId !== null) {
      setCars((previousCars) =>
        previousCars.map((car) =>
          car.id === editingCarId
            ? {
                ...car,
                ...form,
                year: Number(form.year),
                price: Number(form.price),
                km: Number(form.km),
              }
            : car
        )
      );
    } else {
      const newCar = {
        ...form,
        id:
          Math.max(
            0,
            ...cars.map((car) => Number(car.id) || 0)
          ) + 1,
        year: Number(form.year),
        price: Number(form.price),
        km: Number(form.km),
      };

      setCars((previousCars) => [...previousCars, newCar]);
    }

    setShowCarForm(false);
    setEditingCarId(null);
    setForm(emptyForm);
  };

  // DELETE CAR
  const handleDeleteCar = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this car?"
    );

    if (!confirmDelete) return;

    setCars((previousCars) =>
      previousCars.filter((car) => car.id !== id)
    );
  };

  // DASHBOARD STATISTICS
  const stats = [
    {
      title: "Total Cars",
      value: cars.length,
      icon: "🚘",
      color: "blue",
    },
    {
      title: "Customer Enquiries",
      value: enquiries.length,
      icon: "✉",
      color: "gold",
    },
    {
      title: "Test Drive Bookings",
      value: testDrives.length,
      icon: "🔑",
      color: "green",
    },
    {
      title: "Sell Car Requests",
      value: sellRequests.length,
      icon: "📋",
      color: "purple",
    },
  ];

  const sections = [
    { name: "Dashboard", icon: "▦" },
    { name: "Manage Cars", icon: "🚘" },
    { name: "Enquiries", icon: "✉" },
    { name: "Test Drives", icon: "🔑" },
    { name: "Sell Requests", icon: "📋" },
  ];

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // GENERIC REQUEST DISPLAY
  const renderRequests = (items, emptyMessage) => {
    if (!items.length) {
      return <div className="admin-empty">{emptyMessage}</div>;
    }

    return (
      <div className="admin-request-list">
        {items.map((item, index) => (
          <div
            className="admin-request-card"
            key={item.id ?? index}
          >
            {Object.entries(item).map(([key, value]) => (
              <div className="admin-request-field" key={key}>
                <strong>
                  {key.replace(/([A-Z])/g, " $1")}:
                </strong>

                <span>
                  {typeof value === "object"
                    ? JSON.stringify(value)
                    : String(value ?? "-")}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  };

  // TEST DRIVE DISPLAY
  const renderTestDrives = () => {
    if (!testDrives.length) {
      return (
        <div className="admin-empty">
          <h3>No Test Drive Requests Yet</h3>
          <p>
            Customer test drive bookings will appear here
            after they submit the booking form.
          </p>
        </div>
      );
    }

    return (
      <div className="admin-request-list">
        {testDrives
          .slice()
          .reverse()
          .map((booking, index) => (
            <div
              className="admin-request-card"
              key={booking.id ?? index}
            >
              <div className="admin-request-field">
                <strong>Customer Name:</strong>
                <span>{booking.name || "-"}</span>
              </div>

              <div className="admin-request-field">
                <strong>Phone Number:</strong>
                <span>{booking.phone || "-"}</span>
              </div>

              <div className="admin-request-field">
                <strong>Email Address:</strong>
                <span>{booking.email || "-"}</span>
              </div>

              <div className="admin-request-field">
                <strong>Selected Car:</strong>
                <span>{booking.car || "-"}</span>
              </div>

              <div className="admin-request-field">
                <strong>Preferred Date:</strong>
                <span>{formatDate(booking.date)}</span>
              </div>

              <div className="admin-request-field">
                <strong>Preferred Time:</strong>
                <span>{booking.time || "-"}</span>
              </div>

              <div className="admin-request-field">
                <strong>Booking Status:</strong>
                <span className="admin-booking-status">
                  {booking.status || "Pending"}
                </span>
              </div>

              <div className="admin-request-field">
                <strong>Request ID:</strong>
                <span>{booking.id || "-"}</span>
              </div>
            </div>
          ))}
      </div>
    );
  };

  return (
    <div className="admin-dashboard">

      {/* SIDEBAR */}

      <aside className="admin-sidebar">
        <div className="admin-brand">
          KOVAI<span>CARS.</span>
          <small>ADMINISTRATION</small>
        </div>

        <div className="admin-sidebar-heading">
          MAIN MENU
        </div>

        <nav className="admin-sidebar-menu">
          {sections.map((section) => (
            <button
              key={section.name}
              className={
                activeSection === section.name ? "active" : ""
              }
              onClick={() => setActiveSection(section.name)}
            >
              <span>{section.icon}</span>
              {section.name}
            </button>
          ))}
        </nav>

        <button className="admin-logout" onClick={handleLogout}>
          ↪ Logout
        </button>
      </aside>

      {/* MAIN CONTENT */}

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <span className="admin-top-label">
              KOVAI CARS / ADMIN
            </span>
            <h2>{activeSection}</h2>
          </div>

          <div className="admin-profile">
            <div className="admin-profile-icon">A</div>

            <div>
              <strong>Administrator</strong>
              <small>Super Admin</small>
            </div>
          </div>
        </header>

        {/* DASHBOARD */}

        {activeSection === "Dashboard" && (
          <section className="admin-content">
            <div className="admin-welcome">
              <div>
                <span>ADMINISTRATION PANEL</span>
                <h1>Welcome Back, Admin!</h1>
                <p>
                  Manage your vehicle inventory and customer activities.
                </p>
              </div>

              <button
                onClick={() => setActiveSection("Manage Cars")}
              >
                Manage Inventory ↗
              </button>
            </div>

            <div className="admin-stats-grid">
              {stats.map((stat) => (
                <div
                  className="admin-stat-card"
                  key={stat.title}
                >
                  <div className={`admin-stat-icon ${stat.color}`}>
                    {stat.icon}
                  </div>

                  <div>
                    <p>{stat.title}</p>
                    <h2>{stat.value}</h2>
                  </div>
                </div>
              ))}
            </div>

            <div className="admin-panel">
              <div className="admin-panel-heading">
                <div>
                  <h3>Recent Vehicle Inventory</h3>
                  <p>Your current vehicle collection</p>
                </div>

                <button
                  onClick={() => setActiveSection("Manage Cars")}
                >
                  View All
                </button>
              </div>

              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Vehicle</th>
                      <th>Brand</th>
                      <th>Year</th>
                      <th>Fuel</th>
                      <th>Price</th>
                    </tr>
                  </thead>

                  <tbody>
                    {cars.slice(0, 5).map((car) => (
                      <tr key={car.id}>
                        <td>{car.name}</td>
                        <td>{car.brand}</td>
                        <td>{car.year}</td>
                        <td>{car.fuel}</td>
                        <td>
                          ₹
                          {Number(car.price || 0).toLocaleString("en-IN")}
                        </td>
                      </tr>
                    ))}

                    {!cars.length && (
                      <tr>
                        <td colSpan="5">
                          No vehicles available.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* MANAGE CARS */}

        {activeSection === "Manage Cars" && (
          <section className="admin-content">
            <div className="admin-section-heading">
              <div>
                <h1>Vehicle Management</h1>
                <p>
                  Add, edit and manage your vehicle inventory.
                </p>
              </div>

              <button
                className="admin-add-btn"
                onClick={openAddForm}
              >
                + Add New Car
              </button>
            </div>

            <div className="admin-panel">
              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Vehicle</th>
                      <th>Brand</th>
                      <th>Year</th>
                      <th>Price</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {cars.map((car) => (
                      <tr key={car.id}>
                        <td>{car.name}</td>
                        <td>{car.brand}</td>
                        <td>{car.year}</td>
                        <td>
                          ₹
                          {Number(car.price || 0).toLocaleString("en-IN")}
                        </td>

                        <td>
                          <div className="admin-action-buttons">
                            <button
                              className="edit-btn"
                              onClick={() => openEditForm(car)}
                            >
                              Edit
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() => handleDeleteCar(car.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {!cars.length && (
                      <tr>
                        <td colSpan="5">
                          No cars available.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* ENQUIRIES */}

        {activeSection === "Enquiries" && (
          <section className="admin-content">
            <div className="admin-section-heading">
              <div>
                <h1>Customer Enquiries</h1>
                <p>View customer contact submissions.</p>
              </div>
            </div>

            {renderRequests(
              enquiries,
              "No customer enquiries found."
            )}
          </section>
        )}

        {/* TEST DRIVES */}

        {activeSection === "Test Drives" && (
          <section className="admin-content">
            <div className="admin-section-heading">
              <div>
                <h1>Test Drive Bookings</h1>
                <p>
                  View and review customer test drive requests.
                </p>
              </div>

              <button
                className="admin-add-btn"
                onClick={refreshRequests}
              >
                ↻ Refresh Requests
              </button>
            </div>

            {renderTestDrives()}
          </section>
        )}

        {/* SELL REQUESTS */}

        {activeSection === "Sell Requests" && (
          <section className="admin-content">
            <div className="admin-section-heading">
              <div>
                <h1>Sell Car Requests</h1>
                <p>
                  View submitted vehicle selling requests.
                </p>
              </div>
            </div>

            {renderRequests(
              sellRequests,
              "No sell car requests found."
            )}
          </section>
        )}
      </main>

      {/* ADD / EDIT CAR MODAL */}

      {showCarForm && (
        <div className="admin-modal-overlay">
          <div className="admin-car-modal">
            <div className="admin-modal-heading">
              <div>
                <span>VEHICLE INVENTORY</span>
                <h2>
                  {editingCarId !== null
                    ? "Edit Vehicle"
                    : "Add New Vehicle"}
                </h2>
              </div>

              <button
                onClick={() => setShowCarForm(false)}
                className="admin-modal-close"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSaveCar}>
              <div className="admin-form-grid">
                <div>
                  <label>Car Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleInputChange}
                    placeholder="BMW 3 Series"
                    required
                  />
                </div>

                <div>
                  <label>Brand</label>
                  <input
                    name="brand"
                    value={form.brand}
                    onChange={handleInputChange}
                    placeholder="BMW"
                    required
                  />
                </div>

                <div>
                  <label>Model</label>
                  <input
                    name="model"
                    value={form.model}
                    onChange={handleInputChange}
                    placeholder="320d Sport"
                    required
                  />
                </div>

                <div>
                  <label>Year</label>
                  <input
                    type="number"
                    name="year"
                    value={form.year}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div>
                  <label>Price (₹)</label>
                  <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleInputChange}
                    placeholder="4200000"
                    required
                  />
                </div>

                <div>
                  <label>Kilometres Driven</label>
                  <input
                    type="number"
                    name="km"
                    value={form.km}
                    onChange={handleInputChange}
                    placeholder="25000"
                    required
                  />
                </div>

                <div>
                  <label>Fuel</label>
                  <select
                    name="fuel"
                    value={form.fuel}
                    onChange={handleInputChange}
                  >
                    <option>Petrol</option>
                    <option>Diesel</option>
                    <option>Electric</option>
                    <option>Hybrid</option>
                  </select>
                </div>

                <div>
                  <label>Transmission</label>
                  <select
                    name="transmission"
                    value={form.transmission}
                    onChange={handleInputChange}
                  >
                    <option>Automatic</option>
                    <option>Manual</option>
                  </select>
                </div>

                <div>
                  <label>Body Type</label>
                  <select
                    name="bodyType"
                    value={form.bodyType}
                    onChange={handleInputChange}
                  >
                    <option>Sedan</option>
                    <option>SUV</option>
                    <option>Hatchback</option>
                    <option>Coupe</option>
                    <option>Luxury</option>
                  </select>
                </div>

                <div>
                  <label>Tag</label>
                  <input
                    name="tag"
                    value={form.tag}
                    onChange={handleInputChange}
                    placeholder="Featured"
                  />
                </div>

                <div className="admin-full-width">
                  <label>Image URL</label>
                  <input
                    name="image"
                    value={form.image}
                    onChange={handleInputChange}
                    placeholder="Enter vehicle image URL"
                    required
                  />
                </div>
              </div>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  className="admin-cancel-btn"
                  onClick={() => setShowCarForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="admin-save-btn"
                >
                  {editingCarId !== null
                    ? "Update Vehicle"
                    : "Save Vehicle"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;