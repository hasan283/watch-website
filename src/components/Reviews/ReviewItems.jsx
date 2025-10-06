import "./ReviewItems.css";

const ReviewItems = ({ review }) => {
  const { client, subtitle, description, image } = review;
  return (
    <div className="review-item">
      <div className="q-icon">
        <i class="fa-solid fa-quote-right"></i>
      </div>
      <div className="description">{description}</div>
      <div className="client-info">
        <img src={image} alt={client} />
        <div className="info">
          <div className="client">{client}</div>
          <div className="subtitle">{subtitle}</div>
        </div>
      </div>
    </div>
  );
};

export default ReviewItems;
