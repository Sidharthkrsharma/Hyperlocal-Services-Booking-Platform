import { useEffect, useState } from "react";
import { Briefcase, CheckCircle2, Clock } from "lucide-react";
import ProviderLayout from "../../components/layout/ProviderLayout";
import API from "../../services/axios";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalBookings: 0,
    completedBookings: 0,
    pendingBookings: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await API.get("/providers/dashboard");
      setStats(data.stats);
    } catch (error) {
      console.log(error);
      // Fallback data for preview/demonstration if API is offline
      setStats({
        totalBookings: 24,
        completedBookings: 18,
        pendingBookings: 6,
      });
    }
  };

  const statCards = [
    { title: "Total Jobs", value: stats.totalBookings, icon: <Briefcase size={24} color="#6366F1" />, bg: "rgba(99, 102, 241, 0.1)" },
    { title: "Completed", value: stats.completedBookings, icon: <CheckCircle2 size={24} color="#10B981" />, bg: "rgba(16, 185, 129, 0.1)" },
    { title: "Pending", value: stats.pendingBookings, icon: <Clock size={24} color="#F59E0B" />, bg: "rgba(245, 158, 11, 0.1)" },
  ];

  return (
    <ProviderLayout>
      <h2 className="provider-title">Dashboard Overview</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        {statCards.map((card, index) => (
          <div 
            key={index} 
            className="provider-card animate-slide-up"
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
    </ProviderLayout>
  );
};

export default Dashboard;