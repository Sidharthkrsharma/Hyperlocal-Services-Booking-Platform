import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Clock,
  FileText,
  MapPin,
  Navigation,
  PlusCircle,
  User
} from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import API from "../../services/axios";
import socket from "../../services/socket";
import "./Dashboard.css";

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

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");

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
      console.error("Error fetching bookings:", error);
      toast.error("Failed to load your bookings");
    } finally {
      setLoading(false);
    }
  };

  const cancelBooking = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;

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

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    const d = new Date(dateStr);
    return `${d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })} at ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  };

  // Filter Logic
  const filteredBookings = bookings.filter((booking) => {
    if (activeFilter === "active") {
      return ["pending", "accepted", "on_the_way", "in_progress"].includes(booking.status);
    }
    if (activeFilter === "completed") return booking.status === "completed";
    if (activeFilter === "cancelled") return booking.status === "cancelled";
    return true;
  });

  return (
    <div className="dashboard-page-wrapper">
      <Navbar />

      <main className="dashboard-container">
        {/* Header Section */}
        <header className="dashboard-header animate-slide-up">
          <div>
            <h1 className="dashboard-title">My Service Bookings</h1>
            <p className="dashboard-subtitle">Track, manage, and view your service dispatch history</p>
          </div>

          <div className="dashboard-stat-box">
            <span className="stat-box-label">Total Bookings</span>
            <span className="dashboard-stat-value">{bookings.length}</span>
          </div>
        </header>

        {/* Filter Tabs */}
        <div className="filter-tabs-bar animate-slide-up" style={{ animationDelay: "0.05s" }}>
          {["all", "active", "completed", "cancelled"].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`filter-tab-btn ${activeFilter === filter ? "active" : ""}`}
              type="button"
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>

        {/* Booking Items List */}
        <div className="booking-list-wrapper">
          {loading ? (
            <div className="loading-state-card">
              <div className="loading-spinner" />
              <p>Fetching your booking records...</p>
            </div>
          ) : filteredBookings.length > 0 ? (
            filteredBookings.map((booking, index) => (
              <article
                key={booking._id}
                className="customer-booking-card animate-slide-up"
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                <div className="booking-card-body">
                  
                  {/* MAIN INFO SECTION */}
                  <div className="booking-info-section">
                    <div className="booking-card-top">
                      <span className="booking-id-text">REF: {booking._id}</span>
                      <h2 className="service-category-name">
                        {booking?.category?.name || "General Service Request"}
                      </h2>
                    </div>

                    <div className="customer-details-grid">
                      <div className="grid-item">
                        <span className="item-label">
                          <User size={14} /> Assigned Professional
                        </span>
                        <span className="item-value highlight-pro">
                          {booking?.provider?.user?.name || "Assigning Specialist..."}
                        </span>
                      </div>

                      <div className="grid-item">
                        <span className="item-label">
                          <Calendar size={14} /> Booking Time
                        </span>
                        <span className="item-value">{formatDate(booking.bookingDate)}</span>
                      </div>

                      <div className="grid-item full-span">
                        <span className="item-label">
                          <MapPin size={14} /> Service Location
                        </span>
                        <span className="item-value">{booking.serviceAddress || "Address not provided"}</span>
                      </div>
                    </div>

                    {/* Problem Description */}
                    <div className="issue-description-box">
                      <span className="item-label">
                        <FileText size={14} /> Description
                      </span>
                      <p className="issue-text">
                        {booking.problemDescription || "No additional problem description provided."}
                      </p>
                    </div>
                  </div>

                  {/* ACTION SIDEBAR */}
                  <div className="booking-action-sidebar">
                    <div className="sidebar-status-header">
                      <span className="sidebar-label">Status</span>
                      <span className={getStatusBadgeClass(booking.status)}>
                        {booking.status ? booking.status.replaceAll("_", " ") : "pending"}
                      </span>
                    </div>

                    <div className="sidebar-btn-group">
                      <Link
                        to={`/booking-tracking/${booking._id}`}
                        className="btn-track-progress"
                      >
                        <Navigation size={15} />
                        <span>Track Progress</span>
                        <ArrowRight size={14} className="arrow-icon" />
                      </Link>
                    </div>

                    <div className="created-at-footer">
                      <Clock size={12} />
                      Requested on {new Date(booking.createdAt).toLocaleDateString()}
                    </div>
                  </div>

                </div>
              </article>
            ))
          ) : (
            <div className="empty-state-card animate-slide-up">
              <AlertCircle size={44} className="empty-icon" />
              <h3>No Bookings Found</h3>
              <p>
                {activeFilter === "all"
                  ? "You haven't placed any service booking requests yet."
                  : `No bookings found matching the "${activeFilter}" filter.`}
              </p>
              <Link to="/services" className="btn-book-now">
                <PlusCircle size={16} /> Book a Service
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Bookings;