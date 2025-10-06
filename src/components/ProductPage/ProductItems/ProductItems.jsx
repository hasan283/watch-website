import { Link } from "react-router";
import "./productItems.css";
const ProductItems = ({ product }) => {
  const { id, name, price, image, rating } = product;

  return (
    <div className="product-item">
      <img src={image} alt={name} />
      <Link to={`productDetails/${id}`}>
        <div className="name">{name}</div>
      </Link>
      <div className="price">Price: ${price}</div>
      <div className="product-action">
        <div className="rating">
          <i className="fa-solid fa-star"></i> {rating}
        </div>
        <Link className="button" to={`productDetails/${id}`}>
          <i className="fa-solid fa-cart-shopping"></i>
        </Link>
      </div>
    </div>
  );
};

export default ProductItems;
