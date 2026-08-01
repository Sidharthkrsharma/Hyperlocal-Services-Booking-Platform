import { useState } from "react";
import API from "../../services/axios";
import toast from "react-hot-toast";
import { Clock, CheckCircle } from "lucide-react";

const AvailabilityManager = () => {
  const [available, setAvailable] = useState(true);

  const save = async () => {
    try {
      await API.put("/providers/availability", { isAvailable: available });
      toast.success("Work availability status updated");
    } catch {
      toast.error("Failed to update status");
    }
  };

  return (
    <div className="profile-card">
      <h2 className="profile-title">
        <Clock size={24} />
        Availability Schedule
      </h2>

      <label className="availability-toggle">
        <input
          type="checkbox"
          checked={available}
          onChange={() => setAvailable(!available)}
        />
        <span style={{ fontWeight: 600, color: 'var(--color-text-main)' }}>
          Currently taking new booking requests
        </span>
      </label>

      <button onClick={save} className="profile-action-btn btn-indigo">
        <CheckCircle size={18} />
        Save Availability
      </button>
    </div>
  );
};

export default AvailabilityManager;