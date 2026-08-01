import { useState } from "react";
import API from "../../services/axios";
import toast from "react-hot-toast";
import { DollarSign, Save } from "lucide-react";

const PricingManager = () => {
  const [pricing, setPricing] = useState({
    visitingCharge: "",
    minimumCharge: "",
    hourlyRate: "",
    emergencyCharge: "",
  });

  const handleSave = async () => {
    try {
      await API.put("/providers/pricing", pricing);
      toast.success("Pricing updated successfully");
    } catch {
      toast.error("Failed to update pricing");
    }
  };

  return (
    <div className="profile-card">
      <h2 className="profile-title">
        <DollarSign size={24} />
        Pricing Strategy
      </h2>

      <div className="profile-form-grid">
        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Visiting Charge ($)</label>
          <input
            type="number"
            placeholder="e.g. 20"
            className="profile-input"
            onChange={(e) => setPricing({ ...pricing, visitingCharge: e.target.value })}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Minimum Charge ($)</label>
          <input
            type="number"
            placeholder="e.g. 50"
            className="profile-input"
            onChange={(e) => setPricing({ ...pricing, minimumCharge: e.target.value })}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Hourly Rate ($)</label>
          <input
            type="number"
            placeholder="e.g. 35"
            className="profile-input"
            onChange={(e) => setPricing({ ...pricing, hourlyRate: e.target.value })}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Emergency Callout Charge ($)</label>
          <input
            type="number"
            placeholder="e.g. 100"
            className="profile-input"
            onChange={(e) => setPricing({ ...pricing, emergencyCharge: e.target.value })}
          />
        </div>
      </div>

      <button onClick={handleSave} className="profile-action-btn btn-indigo">
        <Save size={18} />
        Update Pricing
      </button>
    </div>
  );
};

export default PricingManager;