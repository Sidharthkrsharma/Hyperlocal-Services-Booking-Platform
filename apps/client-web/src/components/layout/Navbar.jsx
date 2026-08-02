import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const token = localStorage.getItem("token");

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        LocalFix
      </Link>

      <div className="navbar-links">
        <Link to="/" className="navbar-link">
          Home
        </Link>
        <Link to="/bookings" className="navbar-link">
          Bookings
        </Link>
        <Link to="/notifications" className="navbar-link">
          Notifications
        </Link>
        <Link to="/providers" className="navbar-link">
          Providers
        </Link>
        <a href="http://localhost:5173" className="navbar-link" target="_blank" rel="noopener noreferrer">
          Provider Portal
        </a>
        <a href="http://localhost:5175" className="navbar-link" target="_blank" rel="noopener noreferrer">
          Admin Portal
        </a>
        
        {token ? (
          <Link to="/dashboard" className="btn-primary">
            Dashboard
          </Link>
        ) : (
          <Link to="/login" className="btn-primary">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;