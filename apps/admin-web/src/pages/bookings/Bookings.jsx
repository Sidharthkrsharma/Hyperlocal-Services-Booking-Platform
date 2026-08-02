import {
  Calendar,
  ClipboardList,
  Clock,
  Info,
  MapPin,
  ShieldAlert,
  User,
  UserCheck
} from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import AdminLayout from "../../components/layout/AdminLayout";
import API from "../../services/axios";
import socket from "../../services/socket";
import "../admin-views.css";

const STATUS_OPTIONS = [
  "pending",
  "accepted",
  "on_the_way",
  "in_progress",
  "completed",
  "cancelled",
];

const getStatusBadgeClass = (status) => {
  switch (status) {
    case "completed":
      return "status-badge status-completed";
    case "cancelled":
      return "status-badge status-cancelled";
    case "in_progress":
      return "status-badge status-in-progress";
    case "on_the_way":
    case "accepted":
      return "status-badge status-active";
    default:
      return "status-badge status-pending";
  }
};

const getPriorityBadgeClass = (priority) => {
  switch (priority?.toLowerCase()) {
    case "high":
    case "urgent":
      return "priority-badge priority-high";
    case "low":
      return "priority-badge priority-low";
    default:
      return "priority-badge priority-medium";
  }
};

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [providers, setProviders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchBookings(), fetchProviders()]).finally(() =>
      setIsLoading(false)
    );

    socket.on("bookingStatusChanged", (updatedBooking) => {
      setBookings((prev) =>
        prev.map((booking) =>
          booking._id === updatedBooking._id ? updatedBooking : booking
        )
      );
    });

    return () => {
      socket.off("bookingStatusChanged");
    };
  }, []);

  const fetchBookings = async () => {
    try {
      const { data } = await API.get("/admin/bookings");
      setBookings(data.bookings || []);
    } catch (error) {
      console.error("Failed fetching bookings:", error);
      toast.error("Could not load booking records");
    }
  };

  const fetchProviders = async () => {
    try {
      const { data } = await API.get("/admin/providers");
      setProviders(data.providers || []);
    } catch (error) {
      console.error("Failed fetching providers:", error);
    }
  };

  const updateStatus = async (bookingId, status) => {
    try {
      await API.put(`/bookings/${bookingId}/status`, { status });
      toast.success("Booking status updated");
      setBookings((prev) =>
        prev.map((b) => (b._id === bookingId ? { ...b, status } : b))
      );
    } catch (error) {
      toast.error("Status update failed");
    }
  };

  const assignProvider = async (bookingId, providerId) => {
    try {
      await API.put(`/admin/bookings/${bookingId}/assign`, {
        providerId,
      });
      toast.success("Provider assignment saved");

      const chosenProvider = providers.find((p) => p._id === providerId);

      setBookings((prev) =>
        prev.map((b) =>
          b._id === bookingId
            ? {
                ...b,
                provider: chosenProvider || null,
                assignedProvider: providerId || null,
              }
            : b
        )
      );
    } catch (error) {
      toast.error("Assignment operation failed");
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    const d = new Date(dateStr);
    return `${d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })} at ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  };

  return (
    <AdminLayout>
      {/* Header Bar */}
      <div className="admin-page-header animate-slide-up">
        <div>
          <h1 className="admin-page-title">Booking Management</h1>
          <p className="admin-page-subtitle">Monitor, assign, and update service dispatches</p>
        </div>

        <div className="admin-stat-card">
          <span className="admin-stat-label">Total Bookings</span>
          <span className="admin-stat-value">{bookings.length}</span>
        </div>
      </div>

      {/* Main List Area */}
      <div className="booking-list-container">
        {isLoading ? (
          <div className="admin-loading-state">
            <div className="loading-spinner"></div>
            <p>Loading systemic booking logs...</p>
          </div>
        ) : bookings.length > 0 ? (
          bookings.map((booking, index) => (
            <div
              key={booking._id}
              className="booking-card animate-slide-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="booking-card-grid">
                
                {/* LEFT DETAIL PANEL */}
                <div className="booking-main-content">
                  
                  {/* Card Header */}
                  <div className="booking-card-header">
                    <div>
                      <span className="booking-id-tag">ID: {booking._id}</span>
                      <h2 className="booking-category-title">
                        {booking?.category?.name || "General Service Request"}
                      </h2>
                    </div>
                    <span className={getPriorityBadgeClass(booking.priority)}>
                      Priority: {booking.priority || "medium"}
                    </span>
                  </div>

                  {/* Details Grid */}
                  <div className="booking-details-grid">
                    <div className="detail-item">
                      <span className="detail-label">
                        <User size={15} /> Customer
                      </span>
                      <span className="detail-value">{booking?.customer?.name || "N/A"}</span>
                    </div>

                    <div className="detail-item">
                      <span className="detail-label">
                        <UserCheck size={15} /> Assigned Pro
                      </span>
                      <span className="detail-value highlight-pro">
                        {booking?.provider?.user?.name || "Unassigned"}
                      </span>
                    </div>

                    <div className="detail-item full-width">
                      <span className="detail-label">
                        <MapPin size={15} /> Service Location
                      </span>
                      <span className="detail-value">{booking.serviceAddress || "No address specified"}</span>
                    </div>

                    <div className="detail-item">
                      <span className="detail-label">
                        <Calendar size={15} /> Appointment Time
                      </span>
                      <span className="detail-value">{formatDate(booking.bookingDate)}</span>
                    </div>

                    <div className="detail-item">
                      <span className="detail-label">
                        <Clock size={15} /> Created At
                      </span>
                      <span className="detail-value">{formatDate(booking.createdAt)}</span>
                    </div>
                  </div>

                  {/* Problem Description */}
                  <div className="problem-description-box">
                    <span className="detail-label">
                      <ClipboardList size={15} /> Issue Description
                    </span>
                    <p className="problem-text">
                      {booking.problemDescription || "No specific issue details provided by the customer."}
                    </p>
                  </div>
                </div>

                {/* RIGHT CONTROL PANEL */}
                <div className="booking-side-panel">
                  <div className="dispatch-panel">
                    <h3 className="dispatch-title">Dispatch Operations</h3>

                    {/* Current Status Pill */}
                    <div className="status-display">
                      <span className="status-display-label">Current Pipeline:</span>
                      <span className={getStatusBadgeClass(booking.status)}>
                        {booking.status ? booking.status.replaceAll("_", " ") : "pending"}
                      </span>
                    </div>

                    {/* Status Select */}
                    <div className="form-group">
                      <label className="form-label" htmlFor={`status-${booking._id}`}>
                        Modify Pipeline Status
                      </label>
                      <select
                        id={`status-${booking._id}`}
                        value={booking.status}
                        onChange={(e) => updateStatus(booking._id, e.target.value)}
                        className="form-select"
                      >
                        {STATUS_OPTIONS.map((status) => (
                          <option key={status} value={status}>
                            {status.replaceAll("_", " ")}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Provider Select */}
                    <div className="form-group">
                      <label className="form-label" htmlFor={`provider-${booking._id}`}>
                        Assign Dispatch Agent
                      </label>
                      <select
                        id={`provider-${booking._id}`}
                        value={booking?.provider?._id || booking?.assignedProvider || ""}
                        onChange={(e) => assignProvider(booking._id, e.target.value)}
                        className="form-select"
                      >
                        <option value="">Select Professional</option>
                        {providers.map((p) => (
                          <option key={p._id} value={p._id}>
                            {p.user?.name} ({p.serviceCategory?.name || "General"})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Cancellation Details Box */}
                    {booking.cancelledBy && (
                      <div className="cancellation-alert">
                        <div className="cancellation-header">
                          <ShieldAlert size={14} /> Cancellation Logged
                        </div>
                        <p className="cancellation-by">
                          Cancelled by: <strong>{booking.cancelledBy}</strong>
                        </p>
                        {booking.cancellationReason && (
                          <p className="cancellation-reason">
                            "{booking.cancellationReason}"
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </div>
          ))
        ) : (
          <div className="admin-empty-state">
            <Info size={40} className="empty-icon" />
            <h3>No Active Bookings</h3>
            <p>There are no current booking records in the database logs.</p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default Bookings;