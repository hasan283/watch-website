import { useEffect, useState } from "react";
import "./SpecialProducts.css";
import SpecialProductsItems from "../SpecialProductsItems/SpecialProductsItems";
const SpecialProducts = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("specialProducts.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);
  return (
    <div className="new-products section">
      <div className="myContainer">
        <div className="section-title">Special Watch</div>
        <div className="newProducts-container">
          {products.map((product) => (
            <SpecialProductsItems
              key={product.id}
              product={product}
            ></SpecialProductsItems>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpecialProducts;
