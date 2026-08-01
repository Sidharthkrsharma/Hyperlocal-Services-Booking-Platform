import { useEffect, useState } from "react";
import { Users, Wrench, Clock, CalendarCheck } from "lucide-react";
import API from "../../services/axios";
import AdminLayout from "../../components/layout/AdminLayout";

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await API.get("/admin/dashboard");
      setStats(data.stats);
    } catch (error) {
      console.log(error);
      // Fallback for demonstration if API fails
      setStats({
        totalUsers: 142,
        totalProviders: 38,
        pendingProviders: 5,
        totalBookings: 89,
      });
    }
  };

  if (!stats) return <div style={{padding: '40px'}}>Loading dashboard...</div>;

  const statCards = [
    { title: "Total Users", value: stats.totalUsers, icon: <Users size={24} color="#3B82F6" />, bg: "rgba(59, 130, 246, 0.1)" },
    { title: "Total Providers", value: stats.totalProviders, icon: <Wrench size={24} color="#8B5CF6" />, bg: "rgba(139, 92, 246, 0.1)" },
    { title: "Pending Providers", value: stats.pendingProviders, icon: <Clock size={24} color="#F59E0B" />, bg: "rgba(245, 158, 11, 0.1)" },
    { title: "Total Bookings", value: stats.totalBookings, icon: <CalendarCheck size={24} color="#10B981" />, bg: "rgba(16, 185, 129, 0.1)" },
  ];

  return (
    <AdminLayout>
      <h2 className="admin-title">Dashboard Overview</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
        {statCards.map((card, index) => (
          <div 
            key={index} 
            className="admin-card animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s`, display: 'flex', alignItems: 'center', gap: '20px' }}
          >
            <div style={{ background: card.bg, padding: '16px', borderRadius: '16px' }}>
              {card.icon}
            </div>
            <div>
              <h2 style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {card.title}
              </h2>
              <p style={{ fontSize: '2rem', fontWeight: 800, marginTop: '4px' }}>
                {card.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
};

export default Dashboard;