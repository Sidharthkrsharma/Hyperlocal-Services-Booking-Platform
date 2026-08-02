import L from "leaflet";
import {
  ArrowLeft,
  ChevronDown,
  FileText,
  Layers,
  MapPin,
  Navigation,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { MapContainer, Marker, TileLayer, useMapEvents } from "react-leaflet";
import { Link, useNavigate, useParams } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import API from "../../services/axios";
import "./CreateBooking.css";

// Fix Leaflet Default Marker Icon in React builds
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

// Helper component for map click and drag events
const LocationPickerMarker = ({ position, onLocationChange }) => {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      onLocationChange(lat, lng);
    },
  });

  return position ? (
    <Marker
      position={position}
      draggable={true}
      eventHandlers={{
        dragend(e) {
          const marker = e.target;
          const { lat, lng } = marker.getLatLng();
          onLocationChange(lat, lng);
        },
      }}
    />
  ) : null;
};

// Reverse geocoding helper using OpenStreetMap Nominatim
const reverseGeocode = async (lat, lng, setAddressCallback) => {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
    );
    const data = await res.json();
    if (data && data.display_name) {
      setAddressCallback(data.display_name);
    }
  } catch (error) {
    console.error("Geocoding failed:", error);
  }
};

const CreateBooking = () => {
  const navigate = useNavigate();
  const { providerId } = useParams();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    category: "",
    bookingDate: "",
    serviceAddress: "",
    longitude: "77.5946",
    latitude: "12.9716",
    problemDescription: "",
  });

  // Numeric Leaflet map center state
  const [mapPosition, setMapPosition] = useState([12.9716, 77.5946]);

  useEffect(() => {
    fetchCategories();
    getUserCurrentLocation();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const { data } = await API.get("/categories");
      const catList = data.categories || data || [];
      setCategories(catList);
      if (catList.length > 0) {
        setFormData((prev) => ({
          ...prev,
          category: catList[0]._id,
        }));
      }
    } catch (error) {
      console.error("Failed to fetch categories:", error);
      const fallbackCats = [
        { _id: "65c3a4f66a2b2c12a8189abc", name: "Electrician" },
        { _id: "65c3a4f66a2b2c12a8189abd", name: "Plumber" },
        { _id: "65c3a4f66a2b2c12a8189abe", name: "Cleaner" },
      ];
      setCategories(fallbackCats);
      setFormData((prev) => ({
        ...prev,
        category: fallbackCats[0]._id,
      }));
    } finally {
      setLoading(false);
    }
  };

  // Detect user GPS Location
  const getUserCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setMapPosition([latitude, longitude]);
          setFormData((prev) => ({
            ...prev,
            latitude: latitude.toString(),
            longitude: longitude.toString(),
          }));
          reverseGeocode(latitude, longitude, (address) => {
            setFormData((prev) => ({ ...prev, serviceAddress: address }));
          });
        },
        () => console.log("User location permission denied")
      );
    }
  };

  // Handler when map is clicked or marker is dragged
  const handleLocationChange = (lat, lng) => {
    setMapPosition([lat, lng]);
    setFormData((prev) => ({
      ...prev,
      latitude: lat.toString(),
      longitude: lng.toString(),
    }));
    reverseGeocode(lat, lng, (address) => {
      setFormData((prev) => ({ ...prev, serviceAddress: address }));
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      await API.post("/bookings", {
        ...formData,
        provider: providerId,
      });

      toast.success("Booking created successfully");
      navigate("/bookings");
    } catch (error) {
      toast.error(error.response?.data?.message || "Booking failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="booking-page-wrapper">
      <Navbar />

      <main className="booking-container">
        {/* Navigation Link */}
        <div className="booking-top-nav">
          <Link to="/providers" className="back-link">
            <ArrowLeft size={16} /> Back to Professionals
          </Link>
        </div>

        {/* Page Title */}
        <header className="booking-header animate-slide-up">
          <span className="booking-badge">
            <Sparkles size={13} /> Direct Booking
          </span>
          <h1 className="booking-page-title">Schedule Service Request</h1>
          <p className="booking-page-subtitle">Fill in details to request a professional visit</p>
        </header>

        {/* Main Grid */}
        <div className="booking-grid-layout animate-slide-up" style={{ animationDelay: "0.05s" }}>
          
          {/* Main Form Body */}
          <form onSubmit={handleSubmit} className="booking-main-panel">
            
            {/* Step 1: Category & Time */}
            <section className="form-section-card">
              <h2 className="section-title">
                <Layers size={18} /> Service Category & Schedule
              </h2>

              <div className="form-row-grid">
                <div className="form-group">
                  <label className="form-label">Service Category *</label>
                  <div className="select-wrapper">
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="form-input"
                      required
                    >
                      {categories.map((cat) => (
                        <option key={cat._id} value={cat._id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="select-icon" size={18} />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Preferred Date & Time *</label>
                  <input
                    type="datetime-local"
                    name="bookingDate"
                    value={formData.bookingDate}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>
              </div>
            </section>

            {/* Step 2: Location & Leaflet Map */}
            <section className="form-section-card">
              <div className="section-title-header">
                <h2 className="section-title">
                  <MapPin size={18} /> Service Location
                </h2>
                <button
                  type="button"
                  onClick={getUserCurrentLocation}
                  className="btn-locate-me"
                >
                  <Navigation size={13} /> Detect My GPS
                </button>
              </div>

              <div className="form-group">
                <label className="form-label">Street Address *</label>
                <input
                  type="text"
                  name="serviceAddress"
                  placeholder="Click map or enter address..."
                  value={formData.serviceAddress}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              {/* Leaflet Interactive Map */}
              <div className="map-wrapper">
                <p className="map-hint">
                  <MapPin size={12} /> Click map or drag marker to set exact location coordinates
                </p>
                <div className="map-container">
                  <MapContainer
                    center={mapPosition}
                    zoom={14}
                    scrollWheelZoom={false}
                    className="leaflet-map-element"
                  >
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <LocationPickerMarker
                      position={mapPosition}
                      onLocationChange={handleLocationChange}
                    />
                  </MapContainer>
                </div>
                <div className="coords-display">
                  <span>Lat: {parseFloat(formData.latitude).toFixed(4)}</span>
                  <span>Lng: {parseFloat(formData.longitude).toFixed(4)}</span>
                </div>
              </div>
            </section>

            {/* Step 3: Description */}
            <section className="form-section-card">
              <h2 className="section-title">
                <FileText size={18} /> Problem Description
              </h2>

              <div className="form-group">
                <label className="form-label">Problem Details *</label>
                <textarea
                  name="problemDescription"
                  placeholder="Describe your issue in detail so the professional can prepare..."
                  rows="4"
                  value={formData.problemDescription}
                  onChange={handleChange}
                  className="form-input form-textarea"
                  required
                />
              </div>

              <button 
                className="confirm-booking-btn" 
                type="submit"
                disabled={submitting}
              >
                {submitting ? "Confirming Booking..." : "Confirm Booking Details"}
              </button>
            </section>

          </form>

          {/* Right Summary Sidebar */}
          <aside className="booking-summary-sidebar">
            <div className="summary-card">
              <h2 className="summary-title">Booking Overview</h2>
              
              <div className="summary-info-stack">
                <div className="summary-info-item">
                  <span className="info-label">Assigned Specialist ID</span>
                  <span className="info-value font-mono">{providerId || "Auto Dispatch"}</span>
                </div>
                <div className="summary-info-item">
                  <span className="info-label">Latitude</span>
                  <span className="info-value">{formData.latitude}</span>
                </div>
                <div className="summary-info-item">
                  <span className="info-label">Longitude</span>
                  <span className="info-value">{formData.longitude}</span>
                </div>
              </div>

              <div className="guarantee-note">
                <ShieldCheck size={16} />
                <span>Backed by LocalFix Service Guarantee</span>
              </div>
            </div>
          </aside>

        </div>
      </main>
    </div>
  );
};

export default CreateBooking;