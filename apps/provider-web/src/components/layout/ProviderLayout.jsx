import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import "./ProviderLayout.css";

const ProviderLayout = ({ children }) => {
  return (
    <div className="provider-layout">
      <Sidebar />
      <div className="provider-main">
        <Topbar />
        <div className="provider-content-wrapper">
          {children}
        </div>
      </div>
    </div>
  );
};

export default ProviderLayout;