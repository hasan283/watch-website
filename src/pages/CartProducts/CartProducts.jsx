import "./CartProducts.css";
import { useLoaderData } from "react-router";
import { useEffect, useState } from "react";
import { getStoreCart, removeFromCart } from "../../utilities/addToCart";
import CartProduct from "../CartProduct/CartProduct";

const CartProducts = () => {
  const [storeProduct, setStoreProduct] = useState([]);
  const data = useLoaderData();
  useEffect(() => {
    const storeProductData = getStoreCart();
    const convertedProductData = storeProductData.map((id) => parseInt(id));
    const myCartProduct = data.filter((product) =>
      convertedProductData.includes(product.id)
    );
    setStoreProduct(myCartProduct);
  }, [data]);

  const handleRemoveCart = (id) => {
    const remaining = storeProduct.filter((product) => product.id !== id);
    setStoreProduct(remaining);
    removeFromCart(id);
  };
  return (
    <div className="cart-section">
      <div className="myContainer">
        <h2 className="title">Cart product</h2>
        {storeProduct.map((cartProduct) => (
          <CartProduct
            key={cartProduct.id}
            cartProduct={cartProduct}
            handleRemoveCart={handleRemoveCart}
          ></CartProduct>
        ))}
      </div>
    </div>
  );
};

export default CartProducts;
