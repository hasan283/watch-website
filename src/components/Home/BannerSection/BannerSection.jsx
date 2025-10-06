import "./BannerSection.css";
const BannerSection = () => {
  return (
    <div className="banner">
      <div className="myContainer">
        <div className="banner-container">
          <h1>
            Timeless Fashion <br /> <span>for Modern Women</span>
          </h1>
          <p>
            Discover timeless elegance with collections designed to inspire
            confidence and sophistication.
          </p>
          <div className="button-container">
            <button className="button-content">
              <span>Shop Now</span> <span className="btn-icon"></span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BannerSection;
