import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-background-blob"></div>
      
      <div className="hero-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hero-content"
        >
          <h1 className="hero-title">
            Trusted Home <br />
            <span className="hero-title-highlight">Services</span> At Your Doorstep
          </h1>

          <p className="hero-subtitle">
            Book verified electricians, plumbers, cleaners and more with real-time tracking and premium quality assurance.
          </p>

          <div className="hero-cta">
            <Link to="/providers">
              <button className="btn-primary">
                Explore Services
              </button>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="hero-image-wrapper animate-float"
        >
          <img
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070&auto=format&fit=crop"
            alt="Professional service worker"
            className="hero-image"
          />
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="hero-badge"
          >
            <ShieldCheck size={28} className="hero-badge-icon" />
            <div>
              <div style={{fontSize: "0.85rem", color: "var(--color-text-muted)"}}>100% Verified</div>
              <div style={{fontSize: "1rem"}}>Professionals</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;