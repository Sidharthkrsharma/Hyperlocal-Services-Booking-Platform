import {
  AlertCircle,
  ChevronDown,
  Filter,
  MapPin,
  RefreshCw,
  Search,
  X
} from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import ProviderCard from "../../components/provider/ProviderCard";
import API from "../../services/axios";
import "./Providers.css";

const CATEGORY_OPTIONS = [
  "Electrician",
  "Plumber",
  "Cleaner",
  "Painter",
  "Carpenter",
  "AC Repair"
];

const Providers = () => {
  const [providers, setProviders] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  
  const search = searchParams.get("search") || "";
  const [searchInput, setSearchInput] = useState(search);
  const [category, setCategory] = useState("");

  useEffect(() => {
    fetchProviders();
  }, []);

  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  useEffect(() => {
    filterProviders();
  }, [providers, search, category]);

  const fetchProviders = async () => {
    try {
      setLoading(true);
      const { data } = await API.get(
        "/providers/nearby?longitude=77.5946&latitude=12.9716"
      );
      setProviders(data.providers || []);
    } catch (error) {
      console.error("Error fetching providers:", error);
    } finally {
      setLoading(false);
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

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchInput(val);
    if (val) {
      setSearchParams({ search: val });
    } else {
      setSearchParams({});
    }
  };

  const clearFilters = () => {
    setCategory("");
    setSearchInput("");
    setSearchParams({});
  };

  return (
    <div className="providers-page-wrapper">
      <Navbar />

      <main className="providers-page">
        {/* HERO FILTER BAR */}
        <section className="providers-hero-section">
          <div className="hero-content-container">
            <div className="hero-title-group">
              <span className="location-badge">
                <MapPin size={13} /> Nearby Specialists
              </span>
              <h1 className="providers-page-title">
                Find Certified Local Professionals
              </h1>
              <p className="providers-page-subtitle">
                Book top-rated, background-verified specialists in your immediate location.
              </p>
            </div>

            {/* Controls Bar */}
            <div className="filter-controls-card">
              {/* Search Field */}
              <div className="search-input-wrapper">
                <Search size={18} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search by specialist name or skill..."
                  value={searchInput}
                  onChange={handleSearchChange}
                  className="search-input"
                />
                {searchInput && (
                  <button 
                    onClick={() => { setSearchInput(""); setSearchParams({}); }}
                    className="clear-search-btn"
                    type="button"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              {/* Category Dropdown */}
              <div className="category-select-wrapper">
                <Filter size={16} className="category-filter-icon" />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="category-select"
                >
                  <option value="">All Categories</option>
                  {CATEGORY_OPTIONS.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <ChevronDown size={18} className="category-select-icon" />
              </div>
            </div>

            {/* Quick Category Pills */}
            <div className="quick-category-pills">
              <button
                type="button"
                className={`category-pill ${category === "" ? "active" : ""}`}
                onClick={() => setCategory("")}
              >
                All
              </button>
              {CATEGORY_OPTIONS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`category-pill ${category === cat ? "active" : ""}`}
                  onClick={() => setCategory(cat === category ? "" : cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Active Filters Bar */}
            {(search || category) && (
              <div className="active-filters-row">
                <span className="active-filters-label">Active Filters:</span>
                {category && (
                  <span className="filter-chip">
                    Category: <strong>{category}</strong>
                    <X size={12} onClick={() => setCategory("")} />
                  </span>
                )}
                {search && (
                  <span className="filter-chip">
                    Search: <strong>"{search}"</strong>
                    <X size={12} onClick={() => { setSearchInput(""); setSearchParams({}); }} />
                  </span>
                )}
                <button onClick={clearFilters} className="btn-reset-filters" type="button">
                  Clear All
                </button>
              </div>
            )}

          </div>
        </section>

        {/* PROVIDERS RESULTS SECTION */}
        <section className="providers-grid-container">
          <div className="results-header-bar">
            <span className="results-count">
              Showing <strong>{filtered.length}</strong> {filtered.length === 1 ? "Professional" : "Professionals"}
            </span>
          </div>

          {loading ? (
            <div className="providers-loading-state">
              <div className="loading-spinner" />
              <p>Locating verified specialists near you...</p>
            </div>
          ) : filtered.length > 0 ? (
            <div className="providers-grid">
              {filtered.map((provider) => (
                <ProviderCard key={provider._id} provider={provider} />
              ))}
            </div>
          ) : (
            <div className="no-providers-card animate-slide-up">
              <div className="no-providers-icon-wrapper">
                <AlertCircle size={36} />
              </div>
              <h2 className="no-providers-title">No Specialists Found</h2>
              <p className="no-providers-subtitle">
                We couldn't find any service professionals matching your current filters.
              </p>
              <button onClick={clearFilters} className="btn-clear-empty" type="button">
                <RefreshCw size={15} /> Reset Search Filters
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default Providers;