import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CheckCircle2, Clock } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import socket from "../../services/socket";
import API from "../../services/axios";
import "./BookingTracking.css";

const statusSteps = [
  { status: "pending", desc: "We are finding the best professional for your request." },
  { status: "accepted", desc: "A professional has accepted your booking." },
  { status: "on_the_way", desc: "The professional is traveling to your location." },
  { status: "in_progress", desc: "The service is currently being delivered." },
  { status: "completed", desc: "The service has been completed successfully." },
];

const BookingTracking = () => {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);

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
  }, []);

  const fetchBooking = async () => {
    try {
      const { data } = await API.get("/bookings/customer");
      const foundBooking = data.bookings.find((item) => item._id === id);
      setBooking(foundBooking);
    } catch (error) {
      console.log(error);
    }
  };

  if (!booking) {
    return (
      <div className="min-h-screen flex justify-center items-center" style={{ backgroundColor: 'var(--color-bg)' }}>
        <h2 className="text-3xl font-bold text-gray-700 animate-pulse">
          Loading Booking Details...
        </h2>
      </div>
    );
  }

  const currentStatusIndex = statusSteps.findIndex(s => s.status === booking.status);

  return (
    <>
      <Navbar />

      <div className="tracking-page">
        <div className="tracking-card">
          <h1 className="tracking-title">Service Tracking</h1>

          <div className="timeline">
            {statusSteps.map((step, index) => {
              const isCompleted = currentStatusIndex > index;
              const isCurrent = currentStatusIndex === index;
              const isActive = isCompleted || isCurrent;

              return (
                <div key={index} className="timeline-item">
                  <div 
                    className={`timeline-dot ${isCompleted ? "active" : ""} ${isCurrent ? "current" : ""}`}
                  />
                  <div className="timeline-content">
                    <h2 
                      className={`timeline-label ${isCompleted ? "active" : ""} ${isCurrent ? "current" : ""}`}
                    >
                      {step.status.replaceAll("_", " ")}
                    </h2>
                    <p className="timeline-desc">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="tracking-status-block">
            <span className="status-label">Current Pipeline Status</span>
            <span className="status-value">
              {booking.status.replaceAll("_", " ")}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookingTracking;