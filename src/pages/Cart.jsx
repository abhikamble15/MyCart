import { useContext } from "react";

import { CartContext } from "../context/CartContext";

import { Link } from "react-router-dom";

const Cart = () => {

  const {

    cartItems,

    removeFromCart,

    increaseQty,

    decreaseQty

  } = useContext(CartContext);

  const grandTotal = cartItems.reduce(

    (total, item) =>

      total + item.price * item.qty,

    0
  );

  return (

    <div>

      <h2 className="mb-4">
        Shopping Cart
      </h2>

      {

        cartItems.length === 0 ? (

          <div className="alert alert-warning">
            Cart is empty
          </div>

        ) : (

          <>

            <table className="table table-bordered">

              <thead>

                <tr>

                  <th>Image</th>

                  <th>Name</th>

                  <th>Price</th>

                  <th>Qty</th>

                  <th>Total</th>

                  <th>Action</th>

                </tr>

              </thead>

              <tbody>

                {

                  cartItems.map(item => (

                    <tr key={item.id}>

                      <td width="120">

                        <img
                          src={item.image}
                          alt={item.name}
                          className="cart-image"
                        />

                      </td>

                      <td>{item.name}</td>

                      <td>₹{item.price}</td>

                      {/* QUANTITY BUTTONS */}

                      <td>

                        <div className="d-flex align-items-center gap-2">

                          <button
                            className="btn btn-secondary btn-sm"

                            onClick={() =>
                              decreaseQty(item.id)
                            }
                          >
                            -
                          </button>

                          <strong>
                            {item.qty}
                          </strong>

                          <button
                            className="btn btn-secondary btn-sm"

                            onClick={() =>
                              increaseQty(item.id)
                            }
                          >
                            +
                          </button>

                        </div>

                      </td>

                      <td>
                        ₹{item.price * item.qty}
                      </td>

                      <td>

                        <button
                          className="btn btn-danger btn-sm"

                          onClick={() =>
                            removeFromCart(item.id)
                          }
                        >
                          Remove
                        </button>

                      </td>

                    </tr>

                  ))

                }

              </tbody>

            </table>

            <div className="text-end">

              <h4>

                Grand Total :

                <span className="text-success">

                  ₹{grandTotal}

                </span>

              </h4>

            </div>

            <div className="text-end mt-3">

              <Link
                to="/checkout"
                className="btn btn-success"
              >
                Proceed To Checkout
              </Link>

            </div>

          </>

        )

      }

    </div>

  );
};

export default Cart;