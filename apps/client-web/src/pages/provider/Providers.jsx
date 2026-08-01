import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ChevronDown, AlertTriangle } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import ProviderCard from "../../components/provider/ProviderCard";
import API from "../../services/axios";
import "./Providers.css";

const Providers = () => {
  const [providers, setProviders] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const [category, setCategory] = useState("");

  useEffect(() => {
    fetchProviders();
  }, []);

  useEffect(() => {
    filterProviders();
  }, [providers, search, category]);

  const fetchProviders = async () => {
    try {
      const { data } = await API.get(
        "/providers/nearby?longitude=77.5946&latitude=12.9716"
      );
      setProviders(data.providers || []);
    } catch (error) {
      console.log(error);
    }
  };

  const filterProviders = () => {
    let temp = [...providers];

    if (search) {
      temp = temp.filter(
        (provider) =>
          provider.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
          provider.serviceCategory?.name
            ?.toLowerCase()
            .includes(search.toLowerCase())
      );
    }

    if (category) {
      temp = temp.filter(
        (provider) => provider.serviceCategory?.name === category
      );
    }

    setFiltered(temp);
  };

  return (
    <>
      <Navbar />

      <div className="providers-page">
        {/* TOP BAR */}
        <div className="providers-header-bar">
          <div className="providers-header-container">
            <h1 className="providers-page-title">Nearby Professionals</h1>

            <div className="category-select-wrapper">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="category-select"
              >
                <option value="">All Categories</option>
                <option value="Electrician">Electrician</option>
                <option value="Plumber">Plumber</option>
                <option value="Cleaner">Cleaner</option>
                <option value="Painter">Painter</option>
                <option value="Carpenter">Carpenter</option>
                <option value="AC Repair">AC Repair</option>
              </select>
              <ChevronDown size={18} className="category-select-icon" />
            </div>
          </div>
        </div>

        {/* PROVIDERS GRID */}
        <div className="providers-grid-container">
          {filtered.length > 0 ? (
            <div className="providers-grid">
              {filtered.map((provider) => (
                <ProviderCard key={provider._id} provider={provider} />
              ))}
            </div>
          ) : (
            <div className="no-providers-card">
              <AlertTriangle size={48} color="var(--color-text-muted)" style={{ margin: "0 auto 16px auto" }} />
              <h2 className="no-providers-title">No Professionals Found</h2>
              <p style={{ color: "var(--color-text-muted)", marginTop: "8px" }}>
                Try searching for a different category or service name.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Providers;