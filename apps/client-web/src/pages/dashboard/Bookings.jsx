import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Calendar, MapPin, User, FileText, AlertTriangle } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import API from "../../services/axios";
import socket from "../../services/socket";
import "./Dashboard.css";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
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
      const { data } = await API.get("/bookings/customer");
      setBookings(data.bookings || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const cancelBooking = async (id) => {
    try {
      await API.put(`/bookings/${id}/status`, {
        status: "cancelled",
      });
      toast.success("Booking cancelled successfully");
      fetchBookings();
    } catch (error) {
      toast.error("Cancellation failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <div className="dashboard-header animate-slide-up">
          <h1 className="dashboard-title">My Bookings</h1>

          <div className="dashboard-stat-box">
            Total Bookings:
            <span className="dashboard-stat-value">{bookings.length}</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '48px', color: 'var(--color-text-muted)' }}>
              Loading bookings list...
            </div>
          ) : bookings.length > 0 ? (
            bookings.map((booking, index) => (
              <div
                key={booking._id}
                className="dashboard-card animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="booking-item-layout">
                  {/* LEFT INFO PANEL */}
                  <div className="booking-main">
                    <h2 className="booking-title">
                      {booking?.category?.name || "General Service Request"}
                    </h2>

                    <div className="booking-details-grid">
                      <div className="booking-detail-row">
                        <span className="booking-detail-label">
                          <User size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-top' }} /> Professional
                        </span>
                        <span className="booking-detail-val">
                          {booking?.provider?.user?.name || "Assigning Tech..."}
                        </span>
                      </div>

                      <div className="booking-detail-row">
                        <span className="booking-detail-label">
                          <Calendar size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-top' }} /> Booking Date
                        </span>
                        <span className="booking-detail-val">
                          {new Date(booking.bookingDate).toLocaleString()}
                        </span>
                      </div>

                      <div className="booking-detail-row" style={{ gridColumn: 'span 2' }}>
                        <span className="booking-detail-label">
                          <MapPin size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-top' }} /> Service Location
                        </span>
                        <span className="booking-detail-val">
                          {booking.serviceAddress}
                        </span>
                      </div>
                    </div>

                    <div className="booking-problem-box">
                      <span className="booking-detail-label">
                        <FileText size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-top' }} /> Problem Description
                      </span>
                      <p style={{ color: '#475569', fontSize: '0.95rem', marginTop: '6px', lineHeight: '1.6' }}>
                        {booking.problemDescription || "No additional description details provided."}
                      </p>
                    </div>
                  </div>

                  {/* RIGHT ACTION PANEL */}
                  <div className="booking-sidebar">
                    <div className="status-box">
                      <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>Status Log</h3>
                      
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

                      <div className="btn-group">
                        <Link
                          to={`/booking-tracking/${booking._id}`}
                          className="btn-primary"
                          style={{ textAlign: 'center', display: 'block' }}
                        >
                          Track Progress
                        </Link>

                        {booking.status !== "completed" && booking.status !== "cancelled" && (
                          <button
                            onClick={() => cancelBooking(booking._id)}
                            className="btn-danger-outline"
                          >
                            Cancel Request
                          </button>
                        )}
                      </div>

                      <div style={{ marginTop: '24px', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                        <span style={{ fontWeight: 600 }}>Booking ID:</span>
                        <p style={{ fontFamily: 'monospace', wordBreak: 'break-all', marginTop: '4px' }}>{booking._id}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="dashboard-card" style={{ textAlign: 'center', padding: '64px 32px' }}>
              <AlertTriangle size={48} color="var(--color-text-muted)" style={{ margin: '0 auto 16px auto' }} />
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-text-muted)' }}>No Bookings Yet</h2>
              <p style={{ color: 'var(--color-text-muted)', marginTop: '8px' }}>
                You haven't requested any service bookings yet.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Bookings;