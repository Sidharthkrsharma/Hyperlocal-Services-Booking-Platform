import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import "./HomeSections.css";

const SearchSection = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/providers?search=${query}`);
    }
  };

  return (
    <section className="search-section">
      <div className="search-container">
        <h2 className="search-title">
          Find Trusted Local Services
        </h2>

        <form onSubmit={handleSearch} className="search-form animate-fade-in">
          <input
            type="text"
            placeholder="Search electricians, plumbers, cleaners..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
          <button className="btn-primary search-btn" type="submit">
            <Search size={20} style={{display: 'inline-block', marginRight: '8px'}} />
            Search
          </button>
        </form>
      </div>
    </section>
  );
};

export default SearchSection;