import { useEffect, useState } from "react";
import { Check, X, Shield, Award, Calendar } from "lucide-react";
import toast from "react-hot-toast";
import API from "../../services/axios";
import AdminLayout from "../../components/layout/AdminLayout";
import "../admin-views.css";

const Providers = () => {
  const [providers, setProviders] = useState([]);

  useEffect(() => {
    fetchProviders();
  }, []);

  const fetchProviders = async () => {
    try {
      const { data } = await API.get("/admin/providers/pending");
      setProviders(data.providers || []);
    } catch (error) {
      console.log(error);
    }
  };

  const approveProvider = async (id) => {
    try {
      await API.put(`/admin/providers/${id}/approve`);
      toast.success("Provider approved successfully");
      fetchProviders();
    } catch (error) {
      toast.error("Approval failed");
    }
  };

  const rejectProvider = async (id) => {
    try {
      await API.put(`/admin/providers/${id}/reject`);
      toast.success("Provider rejected successfully");
      fetchProviders();
    } catch (error) {
      toast.error("Rejection failed");
    }
  };

  return (
    <AdminLayout>
      <div className="admin-header-row animate-slide-up">
        <h1 className="admin-title" style={{ marginBottom: 0 }}>
          Pending Providers
        </h1>

        <div className="admin-header-stat">
          Verification Queue:
          <span className="admin-header-stat-val">{providers.length}</span>
        </div>
      </div>

      {providers.length > 0 ? (
        <div className="admin-view-grid">
          {providers.map((provider, index) => (
            <div
              key={provider._id}
              className="admin-view-card animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="admin-info-section">
                <img
                  src={
                    provider.profileImage ||
                    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
                  }
                  alt="Provider"
                  className="admin-avatar"
                />

                <div>
                  <h2 style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--color-text-main)" }}>
                    {provider?.user?.name || "Professional"}
                  </h2>
                  <p style={{ color: "var(--color-primary)", fontWeight: 600, fontSize: "0.9rem", marginTop: "2px" }}>
                    {provider?.serviceCategory?.name || "Service Provider"}
                  </p>
                  
                  <div className="admin-badge-container">
                    <span className="badge badge-warning" style={{ fontSize: '0.65rem' }}>
                      Pending verification
                    </span>
                  </div>
                </div>
              </div>

              <div className="admin-details-list">
                <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: "1.6", marginBottom: "12px" }}>
                  {provider.description || "No bio description provided."}
                </p>

                <div className="admin-detail-item">
                  <span className="admin-detail-label">Experience</span>
                  <span className="admin-detail-value">{provider.experience || 0} Years</span>
                </div>

                <div style={{ marginTop: "8px" }}>
                  <span className="admin-detail-label" style={{ display: 'block', marginBottom: '8px' }}>Specialized Skills</span>
                  <div className="admin-skills-wrapper">
                    {provider.skills && provider.skills.length > 0 ? (
                      provider.skills.map((skill, index) => (
                        <span key={index} className="admin-skill-tag">
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', fontStyle: 'italic' }}>No skills listed</span>
                    )}
                  </div>
                </div>

                <div style={{ marginTop: "16px" }}>
                  <span className="admin-detail-label" style={{ display: 'block', marginBottom: '8px' }}>Documents Uploaded</span>
                  <div className="admin-docs-list">
                    {provider.documents && provider.documents.length > 0 ? (
                      provider.documents.map((doc, index) => (
                        <a
                          key={index}
                          href={doc.url}
                          target="_blank"
                          rel="noreferrer"
                          className="admin-doc-link"
                        >
                          View Document {index + 1}
                        </a>
                      ))
                    ) : (
                      <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', fontStyle: 'italic' }}>No verification documents</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="admin-actions-bar">
                <button
                  onClick={() => approveProvider(provider._id)}
                  className="btn-admin-success"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                >
                  <Check size={16} />
                  Approve
                </button>

                <button
                  onClick={() => rejectProvider(provider._id)}
                  className="btn-admin-danger"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                >
                  <X size={16} />
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="admin-view-card" style={{ textAlign: "center", padding: "64px 32px", maxWidth: "500px", margin: "40px auto" }}>
          <Shield size={48} color="var(--color-text-muted)" style={{ margin: "0 auto 16px auto" }} />
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--color-text-muted)" }}>Queue Cleared</h2>
          <p style={{ color: "var(--color-text-muted)", marginTop: "8px" }}>
            All pending service provider verifications have been processed!
          </p>
        </div>
      )}
    </AdminLayout>
  );
};

export default Providers;