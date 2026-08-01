import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { User, Mail, Phone, Lock, Wrench, Briefcase, MapPin, FileText, Settings, FileCheck } from "lucide-react";
import API from "../../services/axios";
import "./Login.css";

const Register = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    serviceCategory: "",
    experience: "",
    address: "",
    description: "",
    idProofUrl: "",
    role: "provider",
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await API.get("/categories");
        setCategories(data.categories);
      } catch (error) {
        toast.error("Failed to load categories");
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/register", formData);
      toast.success("Registration successful! You can now log in.");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="login-container">
      <div className="login-background-glow"></div>
      
      <div className="login-card">
        <div className="login-logo">
          <Wrench size={32} color="white" />
        </div>
        
        <h1 className="login-title">Become a Provider</h1>
        <p className="login-subtitle">Join LocalFix and start offering your services</p>
        
        <form onSubmit={handleSubmit}>
          <div className="login-input-group">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              className="login-input"
              required
            />
            <User className="login-input-icon" size={20} />
          </div>

          <div className="login-input-group">
            <input
              type="email"
              name="email"
              placeholder="Email address"
              onChange={handleChange}
              className="login-input"
              required
            />
            <Mail className="login-input-icon" size={20} />
          </div>

          <div className="login-input-group">
            <input
              type="text"
              name="phone"
              placeholder="Phone number"
              onChange={handleChange}
              className="login-input"
              required
            />
            <Phone className="login-input-icon" size={20} />
          </div>

          <div className="login-input-group">
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className="login-input"
              required
            />
            <Lock className="login-input-icon" size={20} />
          </div>

          <div className="login-input-group">
            <select
              name="serviceCategory"
              onChange={handleChange}
              className="login-input"
              required
              style={{ appearance: "none" }}
            >
              <option value="" disabled selected>Select Service Category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
            <Settings className="login-input-icon" size={20} />
          </div>

          <div className="login-input-group">
            <input
              type="number"
              name="experience"
              placeholder="Years of Experience (Optional)"
              onChange={handleChange}
              className="login-input"
              min="0"
            />
            <Briefcase className="login-input-icon" size={20} />
          </div>

          <div className="login-input-group">
            <input
              type="text"
              name="address"
              placeholder="Your Address (Optional)"
              onChange={handleChange}
              className="login-input"
            />
            <MapPin className="login-input-icon" size={20} />
          </div>

          <div className="login-input-group">
            <textarea
              name="description"
              placeholder="Brief Description (Optional)"
              onChange={handleChange}
              className="login-input"
              style={{ resize: "none", height: "80px" }}
            />
            <FileText className="login-input-icon" size={20} />
          </div>

          <div className="login-input-group">
            <input
              type="url"
              name="idProofUrl"
              placeholder="ID Proof Document URL (Required)"
              onChange={handleChange}
              className="login-input"
              required
            />
            <FileCheck className="login-input-icon" size={20} />
          </div>

          <button className="login-submit-btn" type="submit">
            Create Account
          </button>
        </form>

        <p className="login-footer">
          Already have an account?{" "}
          <Link to="/login" className="login-link">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
