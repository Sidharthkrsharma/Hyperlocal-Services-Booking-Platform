import {
  Route,
  Routes,
} from "react-router-dom";

import Home from "./pages/home/Home";

import Login from "./pages/auth/Login";

import Register from "./pages/auth/Register";

import Dashboard from "./pages/dashboard/Dashboard";

import Bookings from "./pages/dashboard/Bookings";

import Notifications from "./pages/dashboard/Notifications";

import Providers from "./pages/provider/Providers";

import ProviderDetails from "./pages/provider/ProviderDetails";

import CreateBooking from "./pages/booking/CreateBooking";

import ProtectedRoute from "./pages/misc/ProtectedRoute";

import BookingTracking from "./pages/booking/BookingTracking";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={
          <Register />
        }
      />

      <Route
        path="/providers"
        element={
          <Providers />
        }
      />

      <Route
        path="/providers/:id"
        element={
          <ProviderDetails />
        }
      />

      <Route
        path="/booking/:providerId"
        element={
          <ProtectedRoute>
            <CreateBooking />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/bookings"
        element={
          <ProtectedRoute>
            <Bookings />
          </ProtectedRoute>
        }
      />

      <Route
        path="/notifications"
        element={
          <ProtectedRoute>
            <Notifications />
          </ProtectedRoute>
        }
      />

      <Route
        path="/booking-tracking/:id"
        element={
          <ProtectedRoute>
            <BookingTracking />
          </ProtectedRoute>
        }
      />


    </Routes>

    
  );
}

export default App;