import { useEffect, useState } from "react";
import { Bell, AlertCircle } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import API from "../../services/axios";
import "./Dashboard.css";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const { data } = await API.get("/notifications");
      setNotifications(data.notifications || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <h1 className="dashboard-title" style={{ marginBottom: '40px' }}>Notifications</h1>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '48px', color: 'var(--color-text-muted)' }}>
            Loading notifications list...
          </div>
        ) : notifications.length > 0 ? (
          <div className="notifications-grid">
            {notifications.map((item, index) => (
              <div
                key={item._id}
                className="notification-card animate-slide-up"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="notification-icon-wrapper">
                  <Bell size={20} />
                </div>
                <div className="notification-content">
                  <h2 className="notification-title">{item.title}</h2>
                  <p className="notification-desc">{item.message}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="dashboard-card" style={{ textAlign: 'center', padding: '64px 32px' }}>
            <AlertCircle size={48} color="var(--color-text-muted)" style={{ margin: '0 auto 16px auto' }} />
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-text-muted)' }}>Inbox Empty</h2>
            <p style={{ color: 'var(--color-text-muted)', marginTop: '8px' }}>
              You don't have any push notifications or system alerts at this time.
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default Notifications;