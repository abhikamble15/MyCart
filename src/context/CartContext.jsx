import {
  createContext,
  useEffect,
  useState
} from "react";
import { toast } from "react-toastify";


export const CartContext = createContext();

export const CartProvider = ({ children }) => {

  // LOAD CART FROM LOCALSTORAGE
  const storedCart =
    JSON.parse(localStorage.getItem("cart")) || [];

  const [cartItems, setCartItems] =
    useState(storedCart);

  // SAVE CART TO LOCALSTORAGE
  useEffect(() => {

    localStorage.setItem(
      "cart",
      JSON.stringify(cartItems)
    );

  }, [cartItems]);

  // ADD TO CART
  const addToCart = (product) => {

    const existingItem = cartItems.find(
      item => item.id === product.id
    );

    if (existingItem) {

      const updatedCart = cartItems.map(item =>

        item.id === product.id

          ? {
            ...item,
            qty: item.qty + 1
          }

          : item
      );

      setCartItems(updatedCart);

    } else {

      setCartItems([
        ...cartItems,
        {
          ...product,
          qty: 1
        }
      ]);

    }

    toast.success("Product added to cart");

  };

  // INCREASE QTY
  const increaseQty = (id) => {

    const updatedCart = cartItems.map(item =>

      item.id === id

        ? {
          ...item,
          qty: item.qty + 1
        }

        : item
    );

    setCartItems(updatedCart);
  };

  // DECREASE QTY
  const decreaseQty = (id) => {

    const updatedCart = cartItems
      .map(item =>

        item.id === id

          ? {
            ...item,
            qty: item.qty - 1
          }

          : item
      )

      // REMOVE IF QTY = 0
      .filter(item => item.qty > 0);

    setCartItems(updatedCart);
  };

  // REMOVE ITEM
  const removeFromCart = (id) => {

    const filtered = cartItems.filter(
      item => item.id !== id
    );

    setCartItems(filtered);
    toast.error("Product removed");
  };

  // CLEAR CART
  const clearCart = () => {
    setCartItems([]);
  };

  // TOTAL ITEMS
  const totalItems = cartItems.reduce(
    (total, item) => total + item.qty,
    0
  );

  const formatAmount = (amount) => {
    return parseFloat(amount).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  return (

    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQty,
        decreaseQty,
        removeFromCart,
        clearCart,
        totalItems, formatAmount
      }}
    >

      {children}

    </CartContext.Provider>

  );
};