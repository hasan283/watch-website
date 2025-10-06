import { RiDeleteBinLine } from "react-icons/ri";
import "./CartProduct.css";

const CartProduct = ({ cartProduct, handleRemoveCart }) => {
  const { id, name, image, price, tag } = cartProduct;
  return (
    <div className="cart-item">
      <div className="cart-photo">
        <img src={image} alt={name} />
      </div>
      <div className="cart-details">
        <div className="name">{name}</div>
        <div className="tag">{tag}</div>
        <div className="price">Price: ${price}</div>
      </div>
      <button onClick={() => handleRemoveCart(id)}>
        <RiDeleteBinLine></RiDeleteBinLine>
      </button>
    </div>
  );
};

export default CartProduct;
