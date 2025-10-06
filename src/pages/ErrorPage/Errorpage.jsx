import "./ErrorPage.css";
import ErrorImage1 from "../../assets/images/happy.gif";
const Errorpage = () => {
  return (
    <div className="errorPage">
      <div className="error-title">
        <img src={ErrorImage1} alt="Error Emoji" />
        <span>ops!</span>
      </div>
      <div className="error-subtitle">404 - Page Not Found</div>
      <div className="error-info">
        The page you are looking for might have been removed had its name
        changed or is temporarily unavailable.
      </div>
      <div className="button-container">
        <button className="button-content">
          <span>Go to Homepage</span> <span className="btn-icon"></span>
        </button>
      </div>
    </div>
  );
};

export default Errorpage;
