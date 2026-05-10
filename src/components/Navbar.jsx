import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Navbar = () => {

  const { totalItems } = useContext(CartContext);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">

      <Link className="navbar-brand" to="/">
        MyShop
      </Link>

      <div className="ms-auto">
        <Link className="btn btn-success" to="/sign-up" >
          Sign Up
        </Link>
        <Link
          className="btn btn-outline-light position-relative"
          to="/cart"
        >

          <FaShoppingCart />

          <span className="badge bg-danger cart-badge">
            {totalItems}
          </span>

        </Link>

      </div>
    </nav>
  );
};

export default Navbar;