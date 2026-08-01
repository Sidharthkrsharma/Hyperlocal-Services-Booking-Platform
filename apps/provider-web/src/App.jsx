import {
  Route,
  Routes,
} from "react-router-dom";

import Login from "./pages/auth/Login";

import Dashboard from "./pages/dashboard/Dashboard";

import Bookings from "./pages/bookings/Bookings";

import ProtectedRoute from "./routes/ProtectedRoute";

import Register from "./pages/auth/Register";

function App() {
  return (
    <Routes>      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/"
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
    </Routes>
  );
}

export default App;