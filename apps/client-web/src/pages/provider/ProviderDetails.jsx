import {
  ArrowLeft,
  Award,
  Briefcase,
  Calendar,
  Globe,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import Reviews from "../../components/provider/Reviews";
import API from "../../services/axios";
import "./ProviderDetails.css";

const ProviderDetails = () => {
  const { id } = useParams();
  const [provider, setProvider] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProviderData = async () => {
      try {
        setLoading(true);
        const providerRes = await API.get(`/providers/${id}`);
        setProvider(providerRes.data.provider || providerRes.data);
        const reviewRes = await API.get(`/reviews/provider/${id}`);
        setReviews(reviewRes.data.reviews || []);
      } catch (error) {
        console.error("Error fetching provider details:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProviderData();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="provider-details-wrapper">
        <Navbar />
        <div className="details-loading-state">
          <div className="loading-spinner" />
          <p>Loading professional profile...</p>
        </div>
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="provider-details-wrapper">
        <Navbar />
        <div className="details-error-card">
          <h2>Professional Not Found</h2>
          <p>The profile you are trying to view doesn't exist or was removed.</p>
          <Link to="/providers" className="btn-primary-link">
            <ArrowLeft size={16} /> Return to Specialists
          </Link>
        </div>
      </div>
    );
  }

  const profileImgUrl =
    provider.profileImage?.url ||
    provider.profileImage ||
    "https://cdn.corenexis.com/f/xzpJ84BGgnb.png";

  return (
    <div className="provider-details-wrapper">
      <Navbar />

      <main className="details-container">
        {/* Top Back Navigation */}
        <div className="details-top-nav">
          <Link to="/providers" className="back-link">
            <ArrowLeft size={16} /> Back to Professionals
          </Link>
        </div>

        {/* Profile Card Container */}
        <div className="details-main-card">
          {/* COVER & AVATAR HERO HEADER */}
          <div className="hero-header-banner">
            <div className="cover-image-container">
              <img
                src={profileImgUrl}
                alt={provider.user?.name || "Provider Cover"}
                className="cover-bg-image"
              />
              <div className="cover-overlay-gradient" />
            </div>

            <div className="header-info-content">
              <div className="avatar-wrapper">
                <img
                  src={profileImgUrl}
                  alt={provider.user?.name}
                  className="avatar-image"
                />
              </div>

              <div className="header-text-group">
                <div className="details-badges">
                  {provider.isFeatured && (
                    <span className="badge-featured">
                      <Sparkles size={12} /> Featured
                    </span>
                  )}
                  {provider.isVerified && (
                    <span className="badge-verified">
                      <ShieldCheck size={12} /> Verified Pro
                    </span>
                  )}
                </div>

                <h1 className="details-title">{provider.user?.name}</h1>
                <p className="details-category">{provider.serviceCategory?.name || "General Specialist"}</p>
              </div>
            </div>
          </div>

          {/* STATS BAR */}
          <div className="details-stats-bar">
            <div className="stat-pill stat-pill-star">
              <Star size={18} fill="#f59e0b" color="#f59e0b" />
              <span className="stat-text">
                <strong>{provider.rating || "New"}</strong> Rating
              </span>
            </div>

            <div className="stat-pill stat-pill-jobs">
              <Briefcase size={18} />
              <span className="stat-text">
                <strong>{provider.completedJobs || 0}</strong> Jobs Completed
              </span>
            </div>

            <div className="stat-pill stat-pill-exp">
              <Award size={18} />
              <span className="stat-text">
                <strong>{provider.experience || 0} Years</strong> Experience
              </span>
            </div>
          </div>

          {/* MAIN CONTENT & SIDEBAR LAYOUT */}
          <div className="details-content-body">
            <div className="details-grid-layout">
              
              {/* LEFT COLUMN: ABOUT, SKILLS, PRICING, CONTACT */}
              <div className="details-left-column">
                
                {/* ABOUT */}
                <section className="details-section-card">
                  <h2 className="details-section-title">About Specialist</h2>
                  <p className="details-about-text">
                    {provider.description || "Experienced provider offering professional quality and quick completion times for all your home repair and maintenance needs."}
                  </p>
                </section>

                {/* SKILLS */}
                {provider.skills?.length > 0 && (
                  <section className="details-section-card">
                    <h2 className="details-section-title">Core Skills</h2>
                    <div className="pill-grid">
                      {provider.skills.map((skill, index) => (
                        <span key={index} className="details-pill">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </section>
                )}

                {/* LANGUAGES */}
                {provider.languages?.length > 0 && (
                  <section className="details-section-card">
                    <h2 className="details-section-title">Languages Spoken</h2>
                    <div className="pill-grid">
                      {provider.languages.map((language, index) => (
                        <span key={index} className="details-pill details-pill-blue">
                          <Globe size={14} />
                          {language}
                        </span>
                      ))}
                    </div>
                  </section>
                )}

                {/* PRICING */}
                <section className="details-section-card">
                  <h2 className="details-section-title">Pricing & Service Rates</h2>
                  <div className="pricing-cards-grid">
                    <div className="pricing-card">
                      <span className="pricing-label">Visiting Charge</span>
                      <span className="pricing-value">₹{provider.pricing?.visitingCharge || 100}</span>
                    </div>
                    <div className="pricing-card">
                      <span className="pricing-label">Minimum Charge</span>
                      <span className="pricing-value">₹{provider.pricing?.minimumCharge || 50}</span>
                    </div>
                    <div className="pricing-card">
                      <span className="pricing-label">Hourly Rate</span>
                      <span className="pricing-value">₹{provider.pricing?.hourlyRate || 70}</span>
                    </div>
                    <div className="pricing-card">
                      <span className="pricing-label">Emergency Charge</span>
                      <span className="pricing-value">₹{provider.pricing?.emergencyCharge || 150}</span>
                    </div>
                  </div>
                </section>

                {/* CONTACT & LOCATION */}
                <section className="details-section-card">
                  <h2 className="details-section-title">Contact & Location</h2>
                  <div className="contact-info-list">
                    <div className="contact-info-item">
                      <div className="contact-icon-wrapper">
                        <MapPin size={18} />
                      </div>
                      <div>
                        <span className="contact-sublabel">Service Address</span>
                        <p className="contact-main-text">{provider.address || "Location specified upon booking"}</p>
                      </div>
                    </div>

                    <div className="contact-info-item">
                      <div className="contact-icon-wrapper">
                        <Mail size={18} />
                      </div>
                      <div>
                        <span className="contact-sublabel">Email Address</span>
                        <p className="contact-main-text">{provider.user?.email || "Protected/Hidden"}</p>
                      </div>
                    </div>

                    <div className="contact-info-item">
                      <div className="contact-icon-wrapper">
                        <Phone size={18} />
                      </div>
                      <div>
                        <span className="contact-sublabel">Phone Number</span>
                        <p className="contact-main-text">{provider.user?.phone || "Protected/Hidden"}</p>
                      </div>
                    </div>
                  </div>
                </section>

              </div>

              {/* RIGHT SIDEBAR: BOOKING CARD */}
              <aside className="details-right-sidebar">
                <div className="booking-sticky-card">
                  <h2 className="booking-sidebar-title">Book Service</h2>

                  <div className="booking-info-stack">
                    <div className="booking-info-row">
                      <span className="booking-info-label">Experience</span>
                      <span className="booking-info-value">{provider.experience || 0} Years</span>
                    </div>

                    <div className="booking-info-row">
                      <span className="booking-info-label">Status</span>
                      <span className="booking-info-value availability-status">
                        <span className={`status-dot ${provider.isAvailable ? "available" : "unavailable"}`} />
                        {provider.isAvailable ? "Available Now" : "Currently Unavailable"}
                      </span>
                    </div>

                    <div className="booking-info-row">
                      <span className="booking-info-label">Service Radius</span>
                      <span className="booking-info-value">{provider.serviceRadius || 10} KM</span>
                    </div>
                  </div>

                  <Link 
                    to={`/booking/${provider._id}`} 
                    className={`btn-book-action ${!provider.isAvailable ? "disabled" : ""}`}
                  >
                    <Calendar size={18} /> Book Professional
                  </Link>

                  <p className="booking-guarantee-note">
                    <ShieldCheck size={14} /> Backed by LocalFix Service Guarantee
                  </p>
                </div>
              </aside>

            </div>

            {/* PORTFOLIO SECTION */}
            {provider.portfolioImages?.length > 0 && (
              <section className="portfolio-section">
                <h2 className="details-section-title">Work Portfolio</h2>
                <div className="portfolio-grid">
                  {provider.portfolioImages.map((image) => (
                    <div key={image._id} className="portfolio-card">
                      <img
                        src={image.url}
                        alt={image.title || "Portfolio work"}
                        className="portfolio-img"
                      />
                      <div className="portfolio-title-overlay">{image.title || "Work Sample"}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* REVIEWS SECTION */}
            <section className="reviews-section">
              <Reviews reviews={reviews} />
            </section>

          </div>
        </div>
      </main>
    </div>
  );
};

export default ProviderDetails;