import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Users, Wrench, CalendarCheck, FolderTree } from "lucide-react";

const Sidebar = () => {
  const location = useLocation();

  const links = [
    { name: "Dashboard", path: "/", icon: <LayoutDashboard size={20} /> },
    { name: "Providers", path: "/providers", icon: <Wrench size={20} /> },
    { name: "Bookings", path: "/bookings", icon: <CalendarCheck size={20} /> },
    { name: "Users", path: "/users", icon: <Users size={20} /> },
    { name: "Categories", path: "/categories", icon: <FolderTree size={20} /> },
  ];

  return (
    <div className="admin-sidebar">
      <div className="admin-sidebar-header">
        <div style={{ background: 'var(--gradient-accent)', padding: '6px', borderRadius: '8px' }}>
           <Wrench size={24} color="white" />
        </div>
        <h1 className="admin-sidebar-brand">LocalFix</h1>
      </div>

      <div className="admin-sidebar-nav">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`admin-sidebar-link ${location.pathname === link.path ? "active" : ""}`}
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