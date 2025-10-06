import { useLoaderData, useParams } from "react-router";
import "./ProductDetails.css";
import { addToCart } from "../../utilities/addToCart";
import { ToastContainer, toast } from "react-toastify";
const ProductDetails = () => {
  const { id } = useParams();
  const productId = parseInt(id);
  const data = useLoaderData();
  const singleProduct = data.find((product) => product.id === productId);
  const { name, image, tag, price, description } = singleProduct;

  const handlePurchased = (id) => {
    addToCart(id);
    toast("Add to cart");
  };

  return (
    <div className="productDetails-section">
      <div className="myContainer">
        <div className="details-container">
          <div className="product-photo">
            <img src={image} alt={name} />
          </div>
          <div className="product-details">
            <div className="name">{name}</div>
            <div className="tag">{tag}</div>
            <div className="price">Price ${price}</div>
            <div className="description">{description}</div>
            <div className="button-container">
              <button
                className="button-content"
                onClick={() => handlePurchased(id)}
              >
                <span>Purchase</span>
                <span className="btn-icon"></span>
              </button>
              {/* <button className="button-content">
                <span>Purchase</span>
                <span className="btn-icon"></span>
              </button> */}
              <ToastContainer />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
