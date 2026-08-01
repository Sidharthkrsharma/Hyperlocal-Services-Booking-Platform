import { useEffect, useState } from "react";
import ProviderCard from "../provider/ProviderCard";
import API from "../../services/axios";
import "./HomeSections.css";

const PopularProviders = () => {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTopProviders = async () => {
      try {
        const { data } = await API.get("/providers/nearby?longitude=77.5946&latitude=12.9716");
        if (data.providers) {
          setProviders(data.providers.slice(0, 3));
        }
      } catch (error) {
        console.error("Failed to fetch top providers", error);
        setProviders([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTopProviders();
  }, []);

  return (
    <section className="providers-section">
      <div className="container">
        <h2 className="section-title">
          Top Rated Professionals
        </h2>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>Loading...</div>
        ) : providers.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
            No providers found nearby right now. Be the first to register!
          </div>
        ) : (
          <div className="providers-grid">
            {providers.map((provider, index) => (
              <div 
                key={provider._id} 
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <ProviderCard provider={provider} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PopularProviders;