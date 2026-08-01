import { LogOut } from "lucide-react";

const Topbar = () => {
  return (
    <div className="provider-topbar">
      <h2 className="provider-topbar-title">Overview</h2>

      <button
        onClick={() => {
          localStorage.removeItem("providerToken");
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