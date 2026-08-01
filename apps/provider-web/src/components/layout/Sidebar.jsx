import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, CalendarCheck, Briefcase } from "lucide-react";

const Sidebar = () => {
  const location = useLocation();

  const links = [
    { name: "Dashboard", path: "/", icon: <LayoutDashboard size={20} /> },
    { name: "Bookings", path: "/bookings", icon: <CalendarCheck size={20} /> },
  ];

  return (
    <div className="provider-sidebar">
      <div className="provider-sidebar-header">
        <div style={{ background: 'var(--gradient-accent)', padding: '6px', borderRadius: '8px' }}>
          <Briefcase size={24} color="white" />
        </div>
        <h1 className="provider-sidebar-brand">LocalFix</h1>
      </div>

      <div className="provider-sidebar-nav">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`provider-sidebar-link ${location.pathname === link.path ? "active" : ""}`}
          >
            {link.icon}
            <span>{link.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;