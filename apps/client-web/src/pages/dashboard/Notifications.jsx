import {
  Bell,
  CheckCheck,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Truck
} from "lucide-react";
import { useEffect, useState } from "react";
import Navbar from "../../components/layout/Navbar";
import API from "../../services/axios";
import "./Dashboard.css";

// Helper to render contextual icons based on notification type/status
const getNotificationIcon = (type, title = "") => {
  const text = (type || title).toLowerCase();

  if (text.includes("cancel")) return <ShieldAlert size={20} className="icon-cancelled" />;
  if (text.includes("complete")) return <CheckCircle2 size={20} className="icon-completed" />;
  if (text.includes("way") || text.includes("dispatch")) return <Truck size={20} className="icon-active" />;
  if (text.includes("accept") || text.includes("assign")) return <CheckCircle2 size={20} className="icon-active" />;
  
  return <Bell size={20} className="icon-default" />;
};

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
      console.error("Error fetching notifications:", error);
    } finally {
      setLoading(false);
    }
  };

  const markAllAsRead = async () => {
    try {
      await API.put("/notifications/read-all");
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    } catch (error) {
      // Local fallback state update
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const formatTimestamp = (dateStr) => {
    if (!dateStr) return "Just now";
    const d = new Date(dateStr);
    return d.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="dashboard-page-wrapper">
      <Navbar />

      <main className="dashboard-container">
        {/* Header Section */}
        <header className="notifications-header animate-slide-up">
          <div>
            <h1 className="dashboard-title">Notifications & Alerts</h1>
            <p className="dashboard-subtitle">Stay updated on your booking status and service dispatch</p>
          </div>

          {notifications.length > 0 && (
            <div className="notifications-header-actions">
              <span className="unread-count-badge">
                {unreadCount} Unread
              </span>
              {unreadCount > 0 && (
                <button 
                  onClick={markAllAsRead} 
                  className="btn-mark-read"
                  type="button"
                >
                  <CheckCheck size={16} /> Mark all read
                </button>
              )}
            </div>
          )}
        </header>

        {/* Notifications List */}
        {loading ? (
          <div className="loading-state-card">
            <div className="loading-spinner" />
            <p>Fetching your system alerts...</p>
          </div>
        ) : notifications.length > 0 ? (
          <div className="notifications-feed-grid">
            {notifications.map((item, index) => (
              <article
                key={item._id || index}
                className={`notification-item-card animate-slide-up ${!item.read ? "unread" : ""}`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {!item.read && <span className="unread-pulse-dot" />}

                <div className="notification-icon-container">
                  {getNotificationIcon(item.type, item.title)}
                </div>

                <div className="notification-main-content">
                  <div className="notification-meta-header">
                    <h2 className="notification-item-title">{item.title}</h2>
                    <span className="notification-time font-mono">
                      <Clock size={12} /> {formatTimestamp(item.createdAt)}
                    </span>
                  </div>

                  <p className="notification-item-desc">{item.message}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-notifications-card animate-slide-up">
            <div className="empty-icon-circle">
              <Bell size={32} />
            </div>
            <h3>Your Inbox is Empty</h3>
            <p>You don't have any push notifications or systemic dispatch updates right now.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Notifications;