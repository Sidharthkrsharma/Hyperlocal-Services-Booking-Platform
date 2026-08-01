import { Zap, Droplet, Sparkles, Paintbrush, Hammer, Snowflake } from "lucide-react";
import "./HomeSections.css";

const categories = [
  { name: "Electrician", icon: <Zap size={32} /> },
  { name: "Plumber", icon: <Droplet size={32} /> },
  { name: "Cleaner", icon: <Sparkles size={32} /> },
  { name: "Painter", icon: <Paintbrush size={32} /> },
  { name: "Carpenter", icon: <Hammer size={32} /> },
  { name: "AC Repair", icon: <Snowflake size={32} /> },
];

const Categories = () => {
  return (
    <section className="categories-section">
      <div className="container">
        <h2 className="section-title">
          Popular Services
        </h2>

        <div className="categories-grid">
          {categories.map((category, index) => (
            <div
              key={index}
              className="category-card animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div style={{ color: 'var(--color-primary)' }}>
                {category.icon}
              </div>
              <div>{category.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;