import "./SpecialProductsItems.css";
const SpecialProductsItems = ({ product }) => {
  const { tag, image, name } = product;
  return (
    <div className="product-item">
      <img src={image} alt={name} />
      <div className="tag-name">{tag}</div>
    </div>
  );
};

export default SpecialProductsItems;
