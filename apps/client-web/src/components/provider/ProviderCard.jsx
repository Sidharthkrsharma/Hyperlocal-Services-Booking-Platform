import { Link } from "react-router-dom";
import { Star, MapPin } from "lucide-react";
import "./ProviderCard.css";

const ProviderCard = ({ provider }) => {
  return (
    <div className="provider-card">
      <div style={{overflow: 'hidden'}}>
        <img
          src={provider?.profileImage?.url || provider?.profileImage || "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop"}
          alt="Provider"
          className="provider-img"
        />
      </div>

      <div className="provider-info">
        <h3 className="provider-name">
          {provider?.user?.name || "Professional"}
        </h3>

        <p className="provider-category">
          {provider?.serviceCategory?.name || "Service Provider"}
        </p>

        <p className="provider-desc">
          {provider?.description ? provider.description.substring(0, 80) + '...' : "Experienced professional delivering high-quality services to local customers."}
        </p>

        <div className="provider-footer">
          <span className="provider-rating">
            <Star size={18} fill="#F59E0B" color="#F59E0B" /> 
            {provider?.rating ? provider.rating.toFixed(1) : "New"}
          </span>

          <Link
            to={`/providers/${provider._id}`}
            className="btn-primary btn-small"
          >
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProviderCard;