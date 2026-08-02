import { Lock, Mail, Phone, User, Wrench } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import API from "../../services/axios";
import "./Login.css";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "customer",
  });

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
      toast.success("Registration successful");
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
        
        <h1 className="login-title">Create Account</h1>
        <p className="login-subtitle">Join LocalFix to find nearby services</p>
        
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