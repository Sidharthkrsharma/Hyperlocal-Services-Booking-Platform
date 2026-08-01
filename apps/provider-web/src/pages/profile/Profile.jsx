import AvailabilityManager from "./AvailabilityManager";
import EditProfile from "./EditProfile";
import PortfolioManager from "./PortfolioManager";
import PricingManager from "./PricingManager";
import ProfileImageUpload from "./ProfileImageUpload";
import ProviderLayout from "../../components/layout/ProviderLayout";
import "./Profile.css";

const Profile = () => {
  return (
    <ProviderLayout>
      <div className="profile-container animate-slide-up">
        <h1 className="provider-title" style={{ marginBottom: '8px' }}>Provider Dashboard</h1>
        
        <EditProfile />
        <ProfileImageUpload />
        <PricingManager />
        <PortfolioManager />
        <AvailabilityManager />
      </div>
    </ProviderLayout>
  );
};

export default Profile;