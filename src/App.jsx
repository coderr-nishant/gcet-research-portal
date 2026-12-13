import { Routes, Route } from "react-router-dom";

// Layout Components
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

// Authentication
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import ProtectedRoute from "./components/auth/ProtectedRoute";

// Home
import Home from "./pages/Home/Home";

// Equipment
import Equipment from "./pages/Equipment/Equipment";
import EquipmentDetails from "./pages/Equipment/EquipmentDetails";

// Laboratories
import Laboratories from "./pages/Laboratories/Laboratories";
import LaboratoryDetails from "./pages/Laboratories/LaboratoryDetails";

// Other Pages
import Software from "./pages/Software/Software";
import Booking from "./pages/Booking/Booking";
import Documents from "./pages/Documents/Documents";
import Services from "./pages/Services/Services";
import Collaboration from "./pages/Collaboration/Collaboration";

// Dashboards
import UserDashboard from "./pages/UserDashboard/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard/AdminDashboard";

// Reports
import Reports from "./pages/Reports/Reports";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />

        {/* Equipment */}
        <Route path="/equipment" element={<Equipment />} />
        <Route path="/equipment/:id" element={<EquipmentDetails />} />

        {/* Laboratories */}
        <Route path="/laboratories" element={<Laboratories />} />
        <Route
          path="/laboratories/:id"
          element={<LaboratoryDetails />}
        />

        {/* Other Public Pages */}
        <Route path="/software" element={<Software />} />
        <Route path="/documents" element={<Documents />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes - Login Required */}
        <Route
          path="/booking"
          element={
            <ProtectedRoute>
              <Booking />
            </ProtectedRoute>
          }
        />

        <Route
          path="/services"
          element={
            <ProtectedRoute>
              <Services />
            </ProtectedRoute>
          }
        />

        <Route
          path="/collaboration"
          element={
            <ProtectedRoute>
              <Collaboration />
            </ProtectedRoute>
          }
        />

        {/* User Dashboard - User Role Only */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRole="user">
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin Dashboard - Admin Role Only */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Reports - Admin Role Only */}
        <Route
          path="/reports"
          element={
            <ProtectedRoute allowedRole="admin">
              <Reports />
            </ProtectedRoute>
          }
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;