import "./Brands.css";
import brandImageOne from "../../assets/images/omega.png";
import brandImageTwo from "../../assets/images/rolex.png";
import brandImageThree from "../../assets/images/zenith.png";
import brandImageFour from "../../assets/images/casio.png";
const Brands = () => {
  return (
    <div className="brands-section">
      <div className="myContainer">
        <div className="section-title">our brands</div>
        <div className="brands-container">
          <div className="brand-item">
            <img src={brandImageOne} alt="Omega" />
          </div>
          <div className="brand-item">
            <img src={brandImageTwo} alt="rolex" />
          </div>
          <div className="brand-item">
            <img src={brandImageThree} alt="zenith" />
          </div>
          <div className="brand-item">
            <img src={brandImageFour} alt="casio" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Brands;
