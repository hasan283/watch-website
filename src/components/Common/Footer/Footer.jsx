import "./Footer.css";
import footerLogo from "../../../assets/images/logo.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="myContainer">
        <div className="footer-container">
          <div className="footer-about">
            <img className="footer-logo" src={footerLogo} alt="Logo" />
            <p>
              Discover the latest collection of stylish and functional ladies
              smart watches. Designed with elegance and technology, these
              watches offer fitness tracking, health monitoring, notifications,
              and premium designs that complement your lifestyle.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Smart Ladies Watch. All Rights
            Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
