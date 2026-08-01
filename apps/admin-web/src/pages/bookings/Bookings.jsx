import { useEffect, useState } from "react";
import { User, Calendar, MapPin, ClipboardList, Info } from "lucide-react";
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

  return (
    <AdminLayout>
      <div className="admin-header-row animate-slide-up">
        <h1 className="admin-title" style={{ marginBottom: 0 }}>
          Booking Management
        </h1>

        <div className="admin-header-stat">
          Total Bookings:
          <span className="admin-header-stat-val">{bookings.length}</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        {isLoading ? (
          <div style={{ textAlign: 'center', padding: '64px', color: 'var(--color-text-muted)' }}>
            <p className="animate-pulse text-lg font-medium">Loading systemic booking logs...</p>
          </div>
        ) : bookings.length > 0 ? (
          bookings.map((booking, index) => (
            <div
              key={booking._id}
              className="admin-view-card animate-slide-up"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }} className="lg:flex-row">
                
                {/* LEFT DETAIL PANEL */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-border)', paddingBottom: '16px', marginBottom: '20px' }}>
                    <h2 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--color-text-main)" }}>
                      {booking?.category?.name || "General Service Request"}
                    </h2>
                    <span className="badge badge-warning" style={{ backgroundColor: 'rgba(99, 102, 241, 0.08)', color: '#4F46E5', textTransform: 'uppercase', fontSize: '0.65rem' }}>
                      Priority: {booking.priority || "medium"}
                    </span>
                  </div>

                  <div className="booking-details-grid">
                    <div className="booking-detail-row">
                      <span className="booking-detail-label">
                        <User size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-top' }} /> Customer
                      </span>
                      <span className="booking-detail-val">{booking?.customer?.name || "N/A"}</span>
                    </div>

                    <div className="booking-detail-row">
                      <span className="booking-detail-label">
                        <User size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-top' }} /> Assigned Professional
                      </span>
                      <span className="booking-detail-val">{booking?.provider?.user?.name || "Unassigned"}</span>
                    </div>

                    <div className="booking-detail-row" style={{ gridColumn: 'span 2' }}>
                      <span className="booking-detail-label">
                        <MapPin size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-top' }} /> Service Location
                      </span>
                      <span className="booking-detail-val">{booking.serviceAddress}</span>
                    </div>

                    <div className="booking-detail-row">
                      <span className="booking-detail-label">Appointment Time</span>
                      <span className="booking-detail-val">{new Date(booking.bookingDate).toLocaleString()}</span>
                    </div>

                    <div className="booking-detail-row">
                      <span className="booking-detail-label">Timestamp</span>
                      <span className="booking-detail-val">{new Date(booking.createdAt).toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="booking-problem-box" style={{ background: '#F8FAFC' }}>
                    <span className="booking-detail-label">
                      <ClipboardList size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-top' }} /> Problem Details
                    </span>
                    <p style={{ color: "#475569", fontSize: "0.95rem", marginTop: "6px", lineHeight: "1.6" }}>
                      {booking.problemDescription || "No issue details provided by the customer."}
                    </p>
                  </div>
                </div>

                {/* RIGHT CONTROL PANEL */}
                <div style={{ width: '100%', maxWidth: '320px' }}>
                  <div className="status-box" style={{ background: '#F8FAFC' }}>
                    <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "16px" }}>
                      Dispatch Operations
                    </h3>

                    {/* Status Badge */}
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

                    {/* Status control */}
                    <div style={{ marginBottom: "16px" }}>
                      <label className="booking-detail-label" style={{ display: 'block', marginBottom: '6px' }}>
                        Modify Pipeline Status
                      </label>
                      <div className="select-wrapper">
                        <select
                          value={booking.status}
                          onChange={(e) => updateStatus(booking._id, e.target.value)}
                          className="category-input"
                          style={{ marginBottom: 0, padding: '12px', fontSize: '0.9rem' }}
                        >
                          {STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status}>
                              {status.replaceAll("_", " ")}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Dispatch Selector */}
                    <div style={{ marginBottom: "16px" }}>
                      <label className="booking-detail-label" style={{ display: 'block', marginBottom: '6px' }}>
                        Assign Dispatch Agent
                      </label>
                      <div className="select-wrapper">
                        <select
                          value={booking?.provider?._id || booking?.assignedProvider || ""}
                          onChange={(e) => assignProvider(booking._id, e.target.value)}
                          className="category-input"
                          style={{ marginBottom: 0, padding: '12px', fontSize: '0.9rem' }}
                        >
                          <option value="">Select Professional</option>
                          {providers.map((p) => (
                            <option key={p._id} value={p._id}>
                              {p.user?.name} ({p.serviceCategory?.name})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "16px", fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
                      <span style={{ fontWeight: 600 }}>System ID:</span>
                      <p style={{ fontFamily: 'monospace', wordBreak: 'break-all', marginTop: '4px' }}>{booking._id}</p>
                    </div>

                    {/* Cancellation warning detail */}
                    {booking.cancelledBy && (
                      <div style={{ marginTop: "16px", padding: "12px", background: "rgba(239, 68, 68, 0.05)", border: "1px solid rgba(239, 68, 68, 0.15)", borderRadius: "12px", color: "var(--color-danger)" }}>
                        <span style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: 'uppercase', display: 'block', letterSpacing: '0.05em' }}>
                          Cancellation Details
                        </span>
                        <p style={{ fontSize: "0.8rem", marginTop: "4px" }}>
                          By: <span style={{ fontWeight: 600 }}>{booking.cancelledBy}</span>
                        </p>
                        <p style={{ fontSize: "0.8rem", fontStyle: "italic", marginTop: "2px" }}>
                          "{booking.cancellationReason || "No context given"}"
                        </p>
                      </div>
                    )}

                  </div>
                </div>

              </div>
            </div>
          ))
        ) : (
          <div className="admin-view-card" style={{ textAlign: "center", padding: "64px 32px" }}>
            <Info size={48} color="var(--color-text-muted)" style={{ margin: "0 auto 16px auto" }} />
            <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--color-text-muted)" }}>No Active Bookings</h2>
            <p style={{ color: "var(--color-text-muted)", marginTop: "8px" }}>
              There are no current booking records in the LocalFix database logs.
            </p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default Bookings;