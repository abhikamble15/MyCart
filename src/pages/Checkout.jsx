import { useContext, useState } from "react";

import { CartContext } from "../context/CartContext";

const Checkout = () => {

  const {
    cartItems,
    clearCart
  } = useContext(CartContext);

  const [customer, setCustomer] = useState({
    name: "",
    mobile: "",
    address: ""
  });

  const grandTotal = cartItems.reduce(
    (total, item) =>
      total + item.price * item.qty,
    0
  );

  const handleChange = (e) => {

    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });

  };

  const placeOrder = () => {

    const invoice = {

      invoiceNo:
        "INV-" + Date.now(),

      orderDate:
        new Date().toLocaleString(),

      customer,

      items: cartItems.map(item => ({
        id: item.id,
        name: item.name,
        qty: item.qty,
        price: item.price,
        total: item.qty * item.price
      })),

      grandTotal
    };

    console.log(invoice);

    alert("Order Placed Successfully");

    clearCart();
  };

  return (
    <div className="row">

      {/* CUSTOMER FORM */}

      <div className="col-md-6">

        <h3 className="mb-3">
          Customer Details
        </h3>

        <div className="mb-3">

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            className="form-control"

            onChange={handleChange}
          />

        </div>

        <div className="mb-3">

          <input
            type="text"
            name="mobile"
            placeholder="Enter Mobile"
            className="form-control"

            onChange={handleChange}
          />

        </div>

        <div className="mb-3">

          <textarea
            name="address"
            placeholder="Enter Address"
            className="form-control"

            onChange={handleChange}
          />

        </div>

      </div>

      {/* ORDER SUMMARY */}

      <div className="col-md-6">

        <h3 className="mb-3">
          Order Summary
        </h3>

        <table className="table table-bordered">

          <thead>

            <tr>
              <th>Product</th>
              <th>Qty</th>
              <th>Total</th>
            </tr>

          </thead>

          <tbody>

            {
              cartItems.map(item => (

                <tr key={item.id}>

                  <td>{item.name}</td>

                  <td>{item.qty}</td>

                  <td>
                    ₹{item.price * item.qty}
                  </td>

                </tr>

              ))
            }

          </tbody>

        </table>

        <h4 className="text-end">

          Grand Total :
          <span className="text-success">
            ₹{grandTotal}
          </span>

        </h4>

        <div className="text-end mt-3">

          <button
            className="btn btn-primary btn-lg"
            onClick={placeOrder}
          >
            Place Order
          </button>

        </div>

      </div>

    </div>
  );
};

export default Checkout;