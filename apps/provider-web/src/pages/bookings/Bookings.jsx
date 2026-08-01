import { useEffect, useState } from "react";
import { User, MapPin, Calendar, Briefcase, AlertTriangle } from "lucide-react";
import toast from "react-hot-toast";
import ProviderLayout from "../../components/layout/ProviderLayout";
import API from "../../services/axios";
import socket from "../../services/socket";
import "./Bookings.css";

const statusOptions = [
  "accepted",
  "on_the_way",
  "in_progress",
  "completed",
  "cancelled",
];

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [isAvailable, setIsAvailable] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();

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
      setLoading(true);
      const { data } = await API.get("/bookings/provider");
      setBookings(data.bookings || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (bookingId, status) => {
    try {
      await API.put(`/bookings/${bookingId}/status`, {
        status,
      });
      toast.success("Job status updated successfully");
      fetchBookings();
    } catch (error) {
      toast.error("Status update failed");
    }
  };

  return (
    <ProviderLayout>
      <div className="provider-header-row animate-slide-up">
        <h1 className="provider-title" style={{ marginBottom: 0 }}>My Jobs</h1>

        <div className="provider-header-availability">
          <span className="provider-detail-label" style={{ marginRight: '8px' }}>Work Availability</span>
          <button
            onClick={() => setIsAvailable(!isAvailable)}
            className={`px-5 py-2 rounded-full text-white font-bold transition-all duration-300 ${
              isAvailable ? "bg-green-500" : "bg-red-500"
            }`}
          >
            {isAvailable ? "Online" : "Offline"}
          </button>
        </div>
      </div>

      <div className="provider-bookings-grid">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '64px', color: 'var(--color-text-muted)' }}>
            <p className="animate-pulse text-lg font-medium">Loading assigned jobs...</p>
          </div>
        ) : bookings.length > 0 ? (
          bookings.map((booking, index) => (
            <div
              key={booking._id}
              className="provider-view-card animate-slide-up"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }} className="lg:flex-row">
                {/* LEFT INFO PANEL */}
                <div style={{ flex: 1 }}>
                  <div className="booking-info-section">
                    <h2 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--color-text-main)", display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Briefcase size={22} color="var(--color-primary)" />
                      {booking?.category?.name || "General Service Request"}
                    </h2>
                  </div>

                  <div className="provider-details-list">
                    <div className="provider-detail-item">
                      <span className="provider-detail-label">
                        <User size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-top' }} /> Client
                      </span>
                      <span className="provider-detail-value">{booking?.customer?.name || "N/A"}</span>
                    </div>

                    <div className="provider-detail-item">
                      <span className="provider-detail-label">
                        <MapPin size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-top' }} /> Destination Address
                      </span>
                      <span className="provider-detail-value">{booking.serviceAddress}</span>
                    </div>

                    <div className="provider-detail-item">
                      <span className="provider-detail-label">
                        <Calendar size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-top' }} /> Booking Date
                      </span>
                      <span className="provider-detail-value">{new Date(booking.bookingDate).toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="provider-problem-box">
                    <span className="provider-detail-label">Problem Description</span>
                    <p style={{ color: "#475569", fontSize: "0.95rem", marginTop: "6px", lineHeight: "1.6" }}>
                      {booking.problemDescription || "No specific details provided."}
                    </p>
                  </div>
                </div>

                {/* RIGHT CONTROL PANEL */}
                <div style={{ width: '100%', maxWidth: '320px' }}>
                  <div className="status-box">
                    <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "16px" }}>
                      Update Job Status
                    </h3>

                    <div className="status-badge-container">
                      <span
                        className={`badge ${
                          booking.status === "completed"
                            ? "badge-success"
                            : booking.status === "cancelled"
                            ? "badge-danger"
                            : booking.status === "in_progress"
                            ? "badge-primary"
                            : "badge-warning"
                        }`}
                      >
                        {booking.status.replaceAll("_", " ")}
                      </span>
                    </div>

                    <div style={{ position: 'relative' }}>
                      <select
                        value={booking.status}
                        onChange={(e) => updateStatus(booking._id, e.target.value)}
                        className="status-select"
                      >
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {status.replaceAll("_", " ")}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "16px", marginTop: "24px", fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
                      <span style={{ fontWeight: 600 }}>Booking ID:</span>
                      <p style={{ fontFamily: 'monospace', wordBreak: 'break-all', marginTop: '4px' }}>{booking._id}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="provider-view-card" style={{ textAlign: "center", padding: "64px 32px" }}>
            <AlertTriangle size={48} color="var(--color-text-muted)" style={{ margin: "0 auto 16px auto" }} />
            <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--color-text-muted)" }}>No Jobs Assigned</h2>
            <p style={{ color: "var(--color-text-muted)", marginTop: "8px" }}>
              There are no service bookings currently assigned to your profile.
            </p>
          </div>
        )}
      </div>
    </ProviderLayout>
  );
};

export default Bookings;