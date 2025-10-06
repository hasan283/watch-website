import "./FashionAbout.css";
import watchAboutImage from "../../../assets/images/homeAbout-photo.jpg";
import { Link } from "react-router";
const FashionAbout = () => {
  return (
    <div className="section">
      <div className="myContainer">
        <div className="about-container">
          <div className="about-details">
            <div className="title">The Art of Fashion</div>
            <p>
              <span className="main">Fashion is more than clothing — </span>it’s
              a complete expression of style, personality, and lifestyle. From
              elegant dresses and tailored suits to trendy streetwear, fashion
              combines comfort, creativity, and culture. Each outfit tells a
              story, reflecting who you are and how you want to be seen.
            </p>
            <p>
              True fashion is not only about apparel but also about the details
              that complete the look—jewelry, handbags, watches, shoes,
              sunglasses, and perfumes. Together, these elements create harmony
              between elegance and individuality, allowing you to step
              confidently into any occasion.
            </p>
            <p>
              Whether for daily wear, professional settings, or special events,
              fashion empowers you to blend style with identity. It evolves with
              time and trends, yet remains timeless in the way it defines
              confidence and beauty.
            </p>
            <div className="button-container">
              <Link href="#" className="button-content">
                <span>About Us</span> <span className="btn-icon"></span>
              </Link>
            </div>
          </div>

          <div className="about-photo">
            <img src={watchAboutImage} alt="Watch" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FashionAbout;
