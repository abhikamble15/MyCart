import { useParams } from "react-router-dom";

import products from "../data/Products.json";

import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const ProductDetails = () => {

  const { id } = useParams();

  const { addToCart,formatAmount } = useContext(CartContext);

  const product = products.find(
    p => p.id === Number(id)
  );

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  return (
    <div className="row">

      <div className="col-md-6">

        <img
          src={product.image}
          alt={product.name}
          className="details-image"
        />

      </div>

      <div className="col-md-6">

        <h2>{product.name}</h2>

        <p className="text-muted">
          Brand : {product.brand}
        </p>

        <h4 className="text-success">
          ₹{formatAmount(product.price)}
        </h4>

        <p>
          Rating : ⭐ {product.rating}
        </p>

        <p>
          {product.description}
        </p>

        <button
          className="btn btn-primary btn-lg"
          onClick={() => addToCart(product)}
        >
          Add To Cart
        </button>

      </div>

    </div>
  );
};

export default ProductDetails;