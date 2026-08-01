import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "../../components/layout/Navbar";
import API from "../../services/axios";
import "./CreateBooking.css";

const CreateBooking = () => {
  const navigate = useNavigate();
  const { providerId } = useParams();

  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    category: "",
    bookingDate: "",
    serviceAddress: "",
    longitude: "77.5946",
    latitude: "12.9716",
    problemDescription: "",
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data } = await API.get("/categories");
      setCategories(data.categories || data || []);
      if ((data.categories || data || []).length > 0) {
        setFormData((prev) => ({
          ...prev,
          category: (data.categories || data || [])[0]._id,
        }));
      }
    } catch (error) {
      console.error("Failed to fetch categories:", error);
      // Predefined fallbacks if endpoint fails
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
    }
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
      await API.post("/bookings", {
        ...formData,
        provider: providerId,
      });

      toast.success("Booking created successfully");
      navigate("/bookings");
    } catch (error) {
      toast.error(error.response?.data?.message || "Booking failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="booking-page">
        <div className="booking-form-card">
          <h1 className="booking-form-title">Book Service</h1>
          <p className="booking-form-subtitle">Fill in details to request a professional visit</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Service Category</label>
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
              <label className="form-label">Preferred Date & Time</label>
              <input
                type="datetime-local"
                name="bookingDate"
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Service Address</label>
              <input
                type="text"
                name="serviceAddress"
                placeholder="Full address for service delivery"
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Problem Description</label>
              <textarea
                name="problemDescription"
                placeholder="Describe your issue in detail so the professional can prepare..."
                rows="5"
                onChange={handleChange}
                className="form-input form-textarea"
                required
              />
            </div>

            <button className="confirm-booking-btn" type="submit">
              Confirm Booking Details
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default CreateBooking;