import {
  ArrowRight,
  Bell,
  Calendar,
  CheckCircle,
  LogOut,
  PlusCircle,
  Shield
} from "lucide-react";
import { useContext } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import {
  AuthContext
} from "../../context/AuthContext";
import "./Dashboard.css";

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="dashboard-page-wrapper">
      <Navbar />

      <main className="dashboard-container">
        {/* Welcome Banner */}
        <section className="dashboard-banner animate-slide-up">
          <div className="banner-content">
            <div className="user-avatar-badge">
              {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
            </div>
            <div>
              <div className="banner-meta">
                <span className="role-pill">
                  <Shield size={12} />
                  {user?.role ? user.role.toUpperCase() : "CUSTOMER"}
                </span>
                <span className="status-pill">
                  <CheckCircle size={12} /> Active Account
                </span>
              </div>
              <h1 className="dashboard-title">
                Welcome back, {user?.name || "User"}
              </h1>
              <p className="dashboard-subtitle">
                Manage your hyperlocal services, active booking requests, notifications, and account credentials.
              </p>
            </div>
          </div>

          <button onClick={logout} className="logout-btn" title="Sign Out">
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </section>

        {/* Quick Stats Grid */}
        <section className="stats-grid animate-slide-up" style={{ animationDelay: "0.05s" }}>
          <div className="stat-card">
            <span className="stat-label">Active Bookings</span>
            <span className="stat-value">3</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Unread Alerts</span>
            <span className="stat-value">2</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Saved Addresses</span>
            <span className="stat-value">1</span>
          </div>
        </section>

        {/* Action Hub */}
        <section className="action-grid animate-slide-up" style={{ animationDelay: "0.1s" }}>
          {/* Action 1: Book Service */}
          <div className="action-card highlight-card">
            <div className="action-icon-wrapper primary-icon">
              <PlusCircle size={22} />
            </div>
            <div className="action-body">
              <h3>Book a Service</h3>
              <p>Find local professionals for plumbing, electrical, cleaning, and more.</p>
            </div>
            <Link to="/providers" className="action-link">
              Browse Categories <ArrowRight size={16} />
            </Link>
          </div>

          {/* Action 2: Manage Bookings */}
          <div className="action-card">
            <div className="action-icon-wrapper">
              <Calendar size={22} />
            </div>
            <div className="action-body">
              <h3>My Bookings</h3>
              <p>Track live statuses, reschedule appointments, or view history.</p>
            </div>
            <Link to="/bookings" className="action-link">
              View History <ArrowRight size={16} />
            </Link>
          </div>

          {/* Action 3: Notifications */}
          <div className="action-card">
            <div className="action-icon-wrapper">
              <Bell size={22} />
            </div>
            <div className="action-body">
              <h3>Notifications</h3>
              <p>Check dispatch updates, messages from providers, and offers.</p>
            </div>
            <Link to="/notifications" className="action-link">
              View Alerts <ArrowRight size={16} />
            </Link>
          </div>

          {/* Action 4: Account Settings */}
        </section>
      </main>
    </div>
  );
};

export default Dashboard;