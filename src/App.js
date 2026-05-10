import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
import Registration from "./pages/Registration";
import { ToastContainer } from "react-toastify";

import 'react-toastify/dist/ReactToastify.css';


function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route
            path="/product/:id"
            element={<ProductDetails />}
          />
          <Route
            path="/checkout"
            element={<Checkout />}
          />
          <Route
            path="/sign-up"
            element={<Registration />}
          />
        </Routes>
        <ToastContainer />
      </div>
    </BrowserRouter>

  );
}

export default App;