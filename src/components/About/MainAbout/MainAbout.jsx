import "./MainAbout.css";
import aboutImage from "../../../assets/images/about.jpg";

const MainAbout = () => {
  return (
    <div className="main-about section">
      <div className="myContainer">
        <div className="section-title">About Us</div>
        <div className="mainAbout-container">
          <div className="mainAbout-photo">
            <img className="img1" src={aboutImage} alt="Fashion" />
          </div>
          <div className="about-details">
            <div className="main-title">Our Fashion Styles</div>
            <div className="title">
              Our varied fashion business is value-driven
            </div>
            <p>
              Our Fashion Styles represent the perfect blend of elegance and
              innovation. From timeless classics to bold modern trends, we
              curate designs that celebrate individuality and help you express
              confidence and personality.
            </p>
            <div className="button-container">
              <button className="button-content">
                <span>Shop Now</span>
                <span className="btn-icon"></span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainAbout;
