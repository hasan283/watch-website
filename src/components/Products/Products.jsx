import { Suspense } from "react";
import "./Products.css";
import ProductItems from "../ProductItems/ProductItems";

const Products = ({ displayProducts }) => {
  // Data Load UseEffect and UseState
  // const [products, setProducts] = useState([]);
  // useEffect(() => {
  //   fetch("products.json")
  //     .then((res) => res.json())
  //     .then((data) => setProducts(data));
  // }, []);

  // Data Load For Variable
  // const displayProducts = fetch("products.json")
  //   .then((res) => res.json())
  //   .then((data) => setProducts(data));

  return (
    <div className="section products-section">
      <div className="myContainer">
        <h2 className="section-title">Design for Love</h2>
        <div className="products-container">
          <Suspense fallback={<span>Loading....</span>}>
            {displayProducts.map((product) => (
              <ProductItems key={product.id} product={product}></ProductItems>
            ))}
          </Suspense>
        </div>
        <div className="button-container">
          <a href="#" className="button-content">
            <span>All Products</span>
            <span className="btn-icon"></span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Products;
