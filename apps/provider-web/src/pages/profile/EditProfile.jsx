import { useEffect, useState } from "react";
import API from "../../services/axios";
import toast from "react-hot-toast";
import { User, Save } from "lucide-react";

const EditProfile = () => {
  const [form, setForm] = useState({
    description: "",
    experience: "",
    skills: "",
    languages: "",
    serviceRadius: "",
    serviceAreas: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data } = await API.get("/providers/profile");
      const provider = data.provider;
      setForm({
        description: provider.description || "",
        experience: provider.experience || "",
        skills: provider.skills?.join(", ") || "",
        languages: provider.languages?.join(", ") || "",
        serviceRadius: provider.serviceRadius || "",
        serviceAreas: provider.serviceAreas?.join(", ") || "",
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put("/providers/profile", {
        ...form,
        skills: form.skills.split(",").map((item) => item.trim()),
        languages: form.languages.split(",").map((item) => item.trim()),
        serviceAreas: form.serviceAreas.split(",").map((item) => item.trim()),
      });
      toast.success("Profile updated");
    } catch (error) {
      toast.error("Update failed");
    }
  };

  return (
    <div className="profile-card">
      <h2 className="profile-title">
        <User size={24} />
        Edit Profile
      </h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Professional Bio</label>
          <textarea
            placeholder="Tell clients about your expertise..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="profile-input"
          />
        </div>

        <div className="profile-form-grid">
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Years of Experience</label>
            <input
              type="number"
              placeholder="e.g. 5"
              value={form.experience}
              onChange={(e) => setForm({ ...form, experience: e.target.value })}
              className="profile-input"
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Skills (Comma Separated)</label>
            <input
              type="text"
              placeholder="e.g. Plumbing, Pipe fitting"
              value={form.skills}
              onChange={(e) => setForm({ ...form, skills: e.target.value })}
              className="profile-input"
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Languages Spoken</label>
            <input
              type="text"
              placeholder="e.g. English, Spanish"
              value={form.languages}
              onChange={(e) => setForm({ ...form, languages: e.target.value })}
              className="profile-input"
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Service Radius (Miles)</label>
            <input
              type="number"
              placeholder="e.g. 15"
              value={form.serviceRadius}
              onChange={(e) => setForm({ ...form, serviceRadius: e.target.value })}
              className="profile-input"
            />
          </div>

          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Service Areas (Comma Separated)</label>
            <input
              type="text"
              placeholder="e.g. Downtown, Uptown, Westside"
              value={form.serviceAreas}
              onChange={(e) => setForm({ ...form, serviceAreas: e.target.value })}
              className="profile-input"
            />
          </div>
        </div>

        <button className="profile-action-btn btn-indigo">
          <Save size={18} />
          Save Profile Details
        </button>
      </form>
    </div>
  );
};

export default EditProfile;