import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, Wrench } from "lucide-react";
import toast from "react-hot-toast";
import API from "../../services/axios";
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

      if (data.user.role !== "provider") {
        return toast.error("Unauthorized");
      }

      localStorage.setItem("providerToken", data.token);
      toast.success("Login successful");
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
          <Wrench size={32} color="white" />
        </div>
        
        <h1 className="login-title">Provider Portal</h1>
        <p className="login-subtitle">Sign in to manage your services and jobs</p>
        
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

        <p className="login-footer">
          Don't have an account?{" "}
          <Link to="/register" className="login-link">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;