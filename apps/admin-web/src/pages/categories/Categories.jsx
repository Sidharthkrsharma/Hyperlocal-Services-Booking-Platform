import { useEffect, useState } from "react";
import { Plus, Trash2, FolderPlus, Folder } from "lucide-react";
import toast from "react-hot-toast";
import AdminLayout from "../../components/layout/AdminLayout";
import API from "../../services/axios";
import "../admin-views.css";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const { data } = await API.get("/categories");
      setCategories(data.categories || data || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/categories", formData);
      toast.success("Category added successfully");
      setFormData({
        name: "",
        description: "",
      });
      fetchCategories();
    } catch (error) {
      toast.error("Failed to add category");
    }
  };

  const deleteCategory = async (id) => {
    try {
      await API.delete(`/categories/${id}`);
      toast.success("Category deleted");
      fetchCategories();
    } catch (error) {
      toast.error("Delete operation failed");
    }
  };

  return (
    <AdminLayout>
      <div className="admin-header-row animate-slide-up">
        <h1 className="admin-title" style={{ marginBottom: 0 }}>
          Category Management
        </h1>

        <div className="admin-header-stat">
          Total Categories:
          <span className="admin-header-stat-val">{categories.length}</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* ADD CATEGORY FORM */}
        <div className="admin-view-card animate-slide-up" style={{ height: "fit-content" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "24px", display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-main)' }}>
            <FolderPlus size={22} color="var(--color-primary)" /> Add Category
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group" style={{ marginBottom: '16px' }}>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Category Name (e.g., Plumber)"
                className="category-input"
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: '24px' }}>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Brief category description details..."
                rows="5"
                className="category-input"
                style={{ resize: 'vertical', minHeight: '120px' }}
                required
              />
            </div>

            <button
              className="btn-primary"
              type="submit"
              style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: '14px' }}
            >
              <Plus size={18} />
              Add Category
            </button>
          </form>
        </div>

        {/* CATEGORY LISTINGS */}
        <div className="lg:col-span-2 space-y-6">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '64px', color: 'var(--color-text-muted)' }}>
              <p className="animate-pulse text-lg font-medium">Loading service categories...</p>
            </div>
          ) : categories.length > 0 ? (
            categories.map((category, index) => (
              <div
                key={category._id}
                className="admin-view-card animate-slide-up"
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  animationDelay: `${index * 0.06}s`,
                  padding: "24px 32px"
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <div style={{ background: 'rgba(59, 130, 246, 0.08)', padding: '12px', borderRadius: '12px', color: 'var(--color-primary)' }}>
                    <Folder size={22} />
                  </div>
                  <div>
                    <h2 style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--color-text-main)" }}>
                      {category.name}
                    </h2>
                    <p style={{ color: "var(--color-text-muted)", marginTop: "4px", fontSize: "0.95rem", lineHeight: "1.5" }}>
                      {category.description || "No description provided."}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => deleteCategory(category._id)}
                  className="btn-delete-cat"
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            ))
          ) : (
            <div className="admin-view-card" style={{ textAlign: "center", padding: "64px 32px" }}>
              <Folder size={48} color="var(--color-text-muted)" style={{ margin: "0 auto 16px auto" }} />
              <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--color-text-muted)" }}>Empty Categories</h2>
              <p style={{ color: "var(--color-text-muted)", marginTop: "8px" }}>
                Add your first service categorization on the left form!
              </p>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default Categories;