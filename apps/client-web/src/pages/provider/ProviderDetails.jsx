import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Star, Briefcase, ShieldCheck, Globe, CheckCircle } from "lucide-react";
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
      <div className="min-h-screen flex justify-center items-center" style={{ backgroundColor: 'var(--color-bg)' }}>
        <h2 className="text-3xl font-bold text-gray-700 animate-pulse">
          Loading Profile...
        </h2>
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center gap-4" style={{ backgroundColor: 'var(--color-bg)' }}>
        <h2 className="text-3xl font-bold text-gray-850">Provider Not Found</h2>
        <Link to="/" className="btn-primary">
          Return to home
        </Link>
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <div className="details-page">
        <div className="details-container">
          <div className="details-card">
            {/* COVER IMAGE */}
            <img
              src={
                provider.profileImage?.url ||
                provider.profileImage ||
                "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop"
              }
              alt="Provider"
              className="details-cover"
            />

            <div className="details-content">
              <div className="details-layout">
                {/* LEFT COLUMN */}
                <div className="details-main">
                  {/* NAME & BADGES */}
                  <div className="details-header">
                    <div className="details-badges">
                      {provider.isFeatured && (
                        <span className="badge-featured">Featured</span>
                      )}
                      {provider.isVerified && (
                        <span className="badge-verified">Verified</span>
                      )}
                    </div>
                    <h1 className="details-title">{provider.user?.name}</h1>
                    <p className="details-category">{provider.serviceCategory?.name}</p>
                  </div>

                  {/* STATS */}
                  <div className="details-stats-bar">
                    <span className="stat-pill stat-pill-star">
                      <Star size={18} fill="#D97706" color="#D97706" /> {provider.rating || "New"}
                    </span>

                    <span className="stat-pill stat-pill-jobs">
                      <Briefcase size={18} /> {provider.completedJobs || 0} Jobs Completed
                    </span>

                    <span className="stat-pill stat-pill-badge">
                      <ShieldCheck size={18} /> Verified Professional
                    </span>
                  </div>

                  {/* ABOUT */}
                  <div style={{ marginTop: '40px' }}>
                    <h2 className="details-section-title">About</h2>
                    <p className="details-about-text">{provider.description || "Experienced provider offering professional quality and quick completion times."}</p>
                  </div>

                  {/* SKILLS */}
                  {provider.skills?.length > 0 && (
                    <div style={{ marginTop: '40px' }}>
                      <h2 className="details-section-title">Skills</h2>
                      <div className="pill-grid">
                        {provider.skills.map((skill, index) => (
                          <span key={index} className="details-pill">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* LANGUAGES */}
                  {provider.languages?.length > 0 && (
                    <div style={{ marginTop: '40px' }}>
                      <h2 className="details-section-title">Languages</h2>
                      <div className="pill-grid">
                        {provider.languages.map((language, index) => (
                          <span key={index} className="details-pill details-pill-blue">
                            <Globe size={16} style={{ display: 'inline-block', marginRight: '6px', verticalAlign: 'text-bottom' }} />
                            {language}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* PRICING */}
                  <div style={{ marginTop: '40px' }}>
                    <h2 className="details-section-title">Pricing & Rates</h2>
                    <div className="pricing-grid">
                      <div className="pricing-card">
                        <span className="pricing-label">Visiting Charge</span>
                        <span className="pricing-value">₹{provider.pricing?.visitingCharge || 0}</span>
                      </div>
                      <div className="pricing-card">
                        <span className="pricing-label">Minimum Charge</span>
                        <span className="pricing-value">₹{provider.pricing?.minimumCharge || 0}</span>
                      </div>
                      <div className="pricing-card">
                        <span className="pricing-label">Hourly Rate</span>
                        <span className="pricing-value">₹{provider.pricing?.hourlyRate || 0}</span>
                      </div>
                      <div className="pricing-card">
                        <span className="pricing-label">Emergency Charge</span>
                        <span className="pricing-value">₹{provider.pricing?.emergencyCharge || 0}</span>
                      </div>
                    </div>
                  </div>

                  {/* CONTACT & LOCATION */}
                  <div style={{ marginTop: '40px' }}>
                    <h2 className="details-section-title">Contact & Location</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', background: 'var(--color-bg-secondary)', padding: '24px', borderRadius: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                          <Globe size={18} />
                        </div>
                        <div>
                          <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '2px' }}>Address</p>
                          <p style={{ fontWeight: 500, color: 'var(--color-text-main)' }}>{provider.address || "No address provided"}</p>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                          <Globe size={18} />
                        </div>
                        <div>
                          <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '2px' }}>Email</p>
                          <p style={{ fontWeight: 500, color: 'var(--color-text-main)' }}>{provider.user?.email || "Hidden"}</p>
                        </div>
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                          <Globe size={18} />
                        </div>
                        <div>
                          <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '2px' }}>Phone</p>
                          <p style={{ fontWeight: 500, color: 'var(--color-text-main)' }}>{provider.user?.phone || "Hidden"}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* RIGHT SIDEBAR */}
                <div className="details-sidebar">
                  <div className="booking-box">
                    <h2 className="details-section-title" style={{ marginBottom: '24px' }}>Book Service</h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div className="booking-info-row">
                        <span className="booking-info-label">Experience</span>
                        <span className="booking-info-value">{provider.experience || 0} Years</span>
                      </div>

                      <div className="booking-info-row">
                        <span className="booking-info-label">Availability</span>
                        <span
                          className="booking-info-value"
                          style={{ color: provider.isAvailable ? "var(--color-success)" : "var(--color-danger)" }}
                        >
                          {provider.isAvailable ? "Available" : "Unavailable"}
                        </span>
                      </div>

                      <div className="booking-info-row">
                        <span className="booking-info-label">Service Radius</span>
                        <span className="booking-info-value">{provider.serviceRadius || 10} KM</span>
                      </div>
                    </div>

                    <Link to={`/booking/${provider._id}`} className="booking-btn">
                      Book Professional
                    </Link>
                  </div>
                </div>
              </div>

              {/* PORTFOLIO */}
              {provider.portfolioImages?.length > 0 && (
                <div style={{ marginTop: '64px', borderTop: '1px solid var(--color-border)', paddingTop: '40px' }}>
                  <h2 className="details-section-title">Work Portfolio</h2>
                  <div className="portfolio-grid">
                    {provider.portfolioImages.map((image) => (
                      <div key={image._id} className="portfolio-card">
                        <img
                          src={image.url}
                          alt={image.title}
                          className="portfolio-img"
                        />
                        <div className="portfolio-title">{image.title}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* REVIEWS */}
              <div style={{ marginTop: '64px', borderTop: '1px solid var(--color-border)', paddingTop: '40px' }}>
                <Reviews reviews={reviews} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProviderDetails;