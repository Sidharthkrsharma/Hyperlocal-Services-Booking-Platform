import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, ShieldAlert } from "lucide-react";
import API from "../../services/axios";
import toast from "react-hot-toast";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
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
      const { data } = await API.post("/auth/login", formData);

      if (data.user.role !== "admin") {
        return toast.error("Unauthorized");
      }

      localStorage.setItem("adminToken", data.token);
      toast.success("Admin login successful");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="login-container">
      <div className="login-background-glow"></div>
      
      <div className="login-card">
        <div className="login-logo">
          <ShieldAlert size={32} color="white" />
        </div>
        
        <h1 className="login-title">Admin Portal</h1>
        <p className="login-subtitle">Sign in to manage the LocalFix platform</p>
        
        <form onSubmit={handleSubmit}>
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
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;