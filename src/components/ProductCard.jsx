import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
const ProductCard = ({ product }) => {

  const { addToCart } = useContext(CartContext);
  const { formatAmount } = useContext(CartContext);

  return (
    <div className="card h-100 shadow-sm">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="product-image card-img-top"
        />
      </Link>
      <div className="card-body">

        <h5>{product.name}</h5>

        <p className="fw-bold text-success">
          ₹{formatAmount(product.price)}
        </p>

        <button
          className="btn btn-primary w-100"
          onClick={() => addToCart(product)}
        >
          Add To Cart
        </button>

      </div>
    </div>
  );
};

export default ProductCard;