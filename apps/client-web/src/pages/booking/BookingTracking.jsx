import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  Sparkles,
  Truck,
  User,
  Wrench,
  XCircle
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import API from "../../services/axios";
import socket from "../../services/socket";
import "./BookingTracking.css";

const STATUS_STEPS = [
  { 
    status: "pending", 
    label: "Pending Dispatch",
    desc: "We are matching your request with the best nearby specialist.",
    icon: Clock 
  },
  { 
    status: "accepted", 
    label: "Accepted",
    desc: "A service specialist has accepted and confirmed your booking.",
    icon: ShieldCheck 
  },
  { 
    status: "on_the_way", 
    label: "On The Way",
    desc: "The specialist is en route to your service address.",
    icon: Truck 
  },
  { 
    status: "in_progress", 
    label: "In Progress",
    desc: "Service delivery is currently underway at your location.",
    icon: Wrench 
  },
  { 
    status: "completed", 
    label: "Completed",
    desc: "Service has been completed successfully.",
    icon: CheckCircle2 
  },
];

const BookingTracking = () => {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooking();

    socket.on("bookingStatusChanged", (updatedBooking) => {
      if (updatedBooking._id === id) {
        setBooking(updatedBooking);
      }
    });

    return () => {
      socket.off("bookingStatusChanged");
    };
  }, [id]);

  const fetchBooking = async () => {
    try {
      setLoading(true);
      const { data } = await API.get("/bookings/customer");
      const foundBooking = data.bookings.find((item) => item._id === id);
      setBooking(foundBooking || null);
    } catch (error) {
      console.error("Failed to load booking details:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="tracking-page-wrapper">
        <Navbar />
        <div className="tracking-loading-state">
          <div className="loading-spinner" />
          <p>Fetching real-time tracking data...</p>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="tracking-page-wrapper">
        <Navbar />
        <div className="tracking-container">
          <div className="tracking-error-card">
            <XCircle size={48} className="error-icon" />
            <h2>Booking Not Found</h2>
            <p>We couldn't retrieve the specified booking record.</p>
            <Link to="/bookings" className="btn-back-link">
              <ArrowLeft size={16} /> Back to My Bookings
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isCancelled = booking.status === "cancelled";
  const currentStatusIndex = STATUS_STEPS.findIndex(s => s.status === booking.status);

  return (
    <div className="tracking-page-wrapper">
      <Navbar />

      <main className="tracking-container">
        {/* Back Link */}
        <div className="tracking-top-nav">
          <Link to="/bookings" className="back-link">
            <ArrowLeft size={16} /> Back to Bookings
          </Link>
          <span className="tracking-id-badge">ID: {booking._id}</span>
        </div>

        {/* Header Hero */}
        <header className="tracking-header-card animate-slide-up">
          <div>
            <span className="service-category-tag">
              <Sparkles size={13} /> {booking?.category?.name || "Service Request"}
            </span>
            <h1 className="tracking-main-title">Live Dispatch Tracking</h1>
          </div>

          <div className="live-status-pill-container">
            <span className={`live-status-pill ${isCancelled ? "cancelled" : "active"}`}>
              <span className="pulse-dot" />
              {booking.status ? booking.status.replaceAll("_", " ") : "Pending"}
            </span>
          </div>
        </header>

        {/* Main Grid */}
        <div className="tracking-grid-layout animate-slide-up" style={{ animationDelay: "0.08s" }}>
          
          {/* LEFT: TIMELINE STEPPER */}
          <section className="tracking-card timeline-card">
            <h2 className="section-heading">Fulfillment Progress</h2>

            {isCancelled ? (
              <div className="cancellation-banner">
                <XCircle size={24} />
                <div>
                  <h3>This Service Was Cancelled</h3>
                  <p>
                    {booking.cancelledBy ? `Cancelled by ${booking.cancelledBy}.` : "Request was cancelled."}
                    {booking.cancellationReason && ` Reason: "${booking.cancellationReason}"`}
                  </p>
                </div>
              </div>
            ) : (
              <div className="stepper-timeline">
                {STATUS_STEPS.map((step, index) => {
                  const isCompleted = currentStatusIndex > index;
                  const isCurrent = currentStatusIndex === index;
                  const StepIcon = step.icon;

                  return (
                    <div 
                      key={step.status} 
                      className={`stepper-item ${isCompleted ? "completed" : ""} ${isCurrent ? "current" : ""}`}
                    >
                      <div className="stepper-left">
                        <div className="stepper-icon-wrapper">
                          <StepIcon size={18} />
                        </div>
                        {index < STATUS_STEPS.length - 1 && <div className="stepper-connector" />}
                      </div>

                      <div className="stepper-content">
                        <div className="stepper-title-row">
                          <h3 className="stepper-title">{step.label}</h3>
                          {isCurrent && <span className="active-step-badge">In Progress</span>}
                        </div>
                        <p className="stepper-desc">{step.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* RIGHT: BOOKING & SPECIALIST SUMMARY */}
          <aside className="tracking-card summary-card">
            <h2 className="section-heading">Order Details</h2>

            {/* Specialist Card */}
            <div className="specialist-box">
              <div className="specialist-avatar">
                {booking?.provider?.user?.name ? booking.provider.user.name.charAt(0) : <User size={20} />}
              </div>
              <div className="specialist-info">
                <span className="box-sublabel">Assigned Specialist</span>
                <h3 className="specialist-name">
                  {booking?.provider?.user?.name || "Assigning Pro..."}
                </h3>
              </div>
            </div>

            {/* Key Information List */}
            <div className="summary-info-list">
              <div className="info-row">
                <span className="info-label">
                  <Calendar size={14} /> Scheduled Date
                </span>
                <span className="info-value">
                  {new Date(booking.bookingDate).toLocaleDateString(undefined, { 
                    month: 'short', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}
                </span>
              </div>

              <div className="info-row">
                <span className="info-label">
                  <Clock size={14} /> Scheduled Time
                </span>
                <span className="info-value">
                  {new Date(booking.bookingDate).toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </span>
              </div>

              <div className="info-row full-width">
                <span className="info-label">
                  <MapPin size={14} /> Service Location
                </span>
                <span className="info-value">{booking.serviceAddress}</span>
              </div>
            </div>

            {/* Issue Description */}
            <div className="problem-summary-box">
              <span className="info-label">Problem Context</span>
              <p className="problem-summary-text">
                {booking.problemDescription || "No specific details provided."}
              </p>
            </div>
          </aside>

        </div>
      </main>
    </div>
  );
};

export default BookingTracking;