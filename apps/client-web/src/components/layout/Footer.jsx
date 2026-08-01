import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <h2 className="footer-brand">LocalFix</h2>
          <p className="footer-desc">
            Trusted Hyperlocal Services Platform. Connecting you with verified professionals in your area for all your home service needs.
          </p>
          <div className="footer-links">
            <a href="#">About Us</a>
            <a href="#">Contact</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} LocalFix. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;