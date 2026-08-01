import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import Navbar from "../../components/layout/Navbar";
import "./Dashboard.css";

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <div className="dashboard-card animate-slide-up">
          <h1 className="dashboard-title" style={{ marginBottom: '12px' }}>
            Welcome back, {user?.name}
          </h1>

          <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', marginBottom: '32px' }}>
            Manage your hyperlocal services, booking requests, notifications, and account credentials.
          </p>

          <button
            onClick={logout}
            className="btn-danger"
            style={{ width: 'auto', padding: '12px 24px', borderRadius: '10px' }}
          >
            Sign Out
          </button>
        </div>
      </div>
    </>
  );
};

export default Dashboard;