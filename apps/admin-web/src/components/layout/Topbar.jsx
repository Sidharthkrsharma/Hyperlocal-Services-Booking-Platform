import { LogOut } from "lucide-react";

const Topbar = () => {
  return (
    <div className="admin-topbar">
      <h2 className="admin-topbar-title">Overview</h2>

      <button
        onClick={() => {
          localStorage.removeItem("adminToken");
          window.location.href = "/login";
        }}
        className="btn-danger"
        style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
      >
        <LogOut size={16} />
        Logout
      </button>
    </div>
  );
};

export default Topbar;