import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/home";
import BuyCars from "./pages/buycars";
import CarDetails from "./pages/cardetails";
import Login from "./pages/login";
import Signup from "./pages/signup";
import AdminLogin from "./pages/adminlogin";
import AdminDashboard from "./pages/admindashboard";
import ProtectedRoute from "./components/ProtectedRoute";

import About from "./pages/about";
import Contact from "./pages/contact";
import Services from "./pages/services";
import SellCar from "./pages/sellcar";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/buy-cars" element={<BuyCars />} />
        <Route path="/car/:id" element={<CarDetails />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/admin-login" element={<AdminLogin />} />

        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/sell-car" element={<SellCar />} />

        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;