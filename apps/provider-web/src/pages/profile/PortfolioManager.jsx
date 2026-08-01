import { useState } from "react";
import API from "../../services/axios";
import toast from "react-hot-toast";
import { Briefcase, Plus } from "lucide-react";

const PortfolioManager = () => {
  const [title, setTitle] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleAdd = async () => {
    try {
      await API.post("/providers/portfolio", { title, url: imageUrl });
      toast.success("Portfolio item added");
      setTitle("");
      setImageUrl("");
    } catch {
      toast.error("Failed to add portfolio item");
    }
  };

  return (
    <div className="profile-card">
      <h2 className="profile-title">
        <Briefcase size={24} />
        Portfolio Showcase
      </h2>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Work Title</label>
        <input
          placeholder="e.g. Kitchen Pipe Installation"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="profile-input"
        />
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Image URL</label>
        <input
          placeholder="https://..."
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          className="profile-input"
        />
      </div>

      <button onClick={handleAdd} className="profile-action-btn btn-teal">
        <Plus size={18} />
        Add to Portfolio
      </button>
    </div>
  );
};

export default PortfolioManager;