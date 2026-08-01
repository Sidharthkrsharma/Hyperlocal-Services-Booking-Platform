import { useEffect, useState } from "react";
import { UserX, ShieldAlert, Phone, Mail, Award } from "lucide-react";
import toast from "react-hot-toast";
import AdminLayout from "../../components/layout/AdminLayout";
import API from "../../services/axios";
import "../admin-views.css";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("customer");

  const filteredUsers = users.filter(user => user.role === activeTab);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await API.get("/admin/users");
      setUsers(data.users || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const toggleBlock = async (id) => {
    try {
      await API.put(`/admin/users/${id}/block`);
      toast.success("User account status updated");
      fetchUsers();
    } catch (error) {
      toast.error("Action failed");
    }
  };

  return (
    <AdminLayout>
      <div className="admin-header-row animate-slide-up">
        <h1 className="admin-title" style={{ marginBottom: 0 }}>
          Account Management
        </h1>

        <div className="admin-header-stat">
          Total {activeTab === "customer" ? "Customers" : "Providers"}:
          <span className="admin-header-stat-val">{filteredUsers.length}</span>
        </div>
      </div>

      <div className="animate-slide-up" style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
        <button 
          onClick={() => setActiveTab("customer")} 
          style={{ 
            padding: "10px 24px", 
            borderRadius: "12px", 
            border: "none", 
            cursor: "pointer", 
            fontWeight: "600", 
            backgroundColor: activeTab === "customer" ? "#6366F1" : "rgba(255,255,255,0.05)", 
            color: activeTab === "customer" ? "white" : "#94A3B8",
            transition: "all 0.2s"
          }}
        >
          Customers
        </button>
        <button 
          onClick={() => setActiveTab("provider")} 
          style={{ 
            padding: "10px 24px", 
            borderRadius: "12px", 
            border: "none", 
            cursor: "pointer", 
            fontWeight: "600", 
            backgroundColor: activeTab === "provider" ? "#6366F1" : "rgba(255,255,255,0.05)", 
            color: activeTab === "provider" ? "white" : "#94A3B8",
            transition: "all 0.2s"
          }}
        >
          Providers
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '64px', color: 'var(--color-text-muted)' }}>
          <p className="animate-pulse text-lg font-medium">Loading user logs...</p>
        </div>
      ) : filteredUsers.length > 0 ? (
        <div className="admin-view-grid">
          {filteredUsers.map((user, index) => (
            <div
              key={user._id}
              className="admin-view-card animate-slide-up"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="admin-info-section">
                <img
                  src={
                    user.profileImage ||
                    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
                  }
                  alt="User"
                  className="admin-avatar"
                />

                <div>
                  <h2 style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--color-text-main)" }}>
                    {user.name}
                  </h2>
                  <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem", marginTop: "2px", display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Mail size={14} /> {user.email}
                  </p>
                  
                  <div className="admin-badge-container">
                    <span className="badge badge-success" style={{ backgroundColor: 'rgba(59, 130, 246, 0.08)', color: 'var(--color-primary)', fontSize: '0.65rem' }}>
                      {user.role}
                    </span>
                  </div>
                </div>
              </div>

              <div className="admin-details-list">
                <div className="admin-detail-item">
                  <span className="admin-detail-label">
                    <Phone size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-top' }} /> Phone Contact
                  </span>
                  <span className="admin-detail-value">{user.phone || "N/A"}</span>
                </div>

                <div className="admin-detail-item" style={{ marginTop: '8px' }}>
                  <span className="admin-detail-label">Status</span>
                  <span
                    className={`badge ${
                      user.isBlocked ? "badge-danger" : "badge-success"
                    }`}
                    style={{ fontSize: '0.7rem', padding: '4px 10px' }}
                  >
                    {user.isBlocked ? "Blocked" : "Active"}
                  </span>
                </div>
              </div>

              <div className="admin-actions-bar" style={{ marginTop: '24px' }}>
                <button
                  onClick={() => toggleBlock(user._id)}
                  className={user.isBlocked ? "btn-admin-success" : "btn-admin-danger"}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                >
                  <UserX size={16} />
                  {user.isBlocked ? "Unblock User" : "Block Account"}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="admin-view-card" style={{ textAlign: "center", padding: "64px 32px" }}>
          <ShieldAlert size={48} color="var(--color-text-muted)" style={{ margin: "0 auto 16px auto" }} />
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--color-text-muted)" }}>No Users Found</h2>
          <p style={{ color: "var(--color-text-muted)", marginTop: "8px" }}>
            There are no user accounts currently registered in the database.
          </p>
        </div>
      )}
    </AdminLayout>
  );
};

export default Users;