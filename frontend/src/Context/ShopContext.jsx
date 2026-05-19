import React, { createContext, useEffect, useState } from "react";
import { backend_url } from "../App";

export const ShopContext = createContext(null);

const ShopContextProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState({}); // { "productId_size": quantity }

  useEffect(() => {
    fetch(`${backend_url}/allproducts`)
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const addToCart = (productId, size) => {
    const key = `${productId}_${size}`;
    setCartItems(prev => ({
      ...prev,
      [key]: prev[key] ? prev[key] + 1 : 1
    }));
  };

  const removeFromCart = (key) => {
    setCartItems(prev => {
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
  };

  const increaseQuantity = (key) => {
    setCartItems(prev => ({
      ...prev,
      [key]: prev[key] + 1
    }));
  };

  const decreaseQuantity = (key) => {
    setCartItems(prev => ({
      ...prev,
      [key]: prev[key] > 1 ? prev[key] - 1 : 0
    }));
  };

  const updateCartItemSize = (key, newSize) => {
    const [productId, oldSize] = key.split("_");
    const newKey = `${productId}_${newSize}`;
    setCartItems(prev => {
      const qty = prev[key];
      const copy = { ...prev };
      delete copy[key];
      copy[newKey] = (copy[newKey] || 0) + qty;
      return copy;
    });
  };

  const clearCart = () => {
    setCartItems({});
  };

  const getTotalCartAmount = () => {
    let total = 0;
    Object.entries(cartItems).forEach(([key, qty]) => {
      const [productId] = key.split("_");
      const product = products.find(p => p.id === Number(productId));
      if (product) total += qty * product.new_price;
    });
    return total;
  };

  const getTotalCartItems = () => {
    let totalQty = 0;
    Object.values(cartItems).forEach(qty => totalQty += qty);
    return totalQty;
  };

  return (
    <ShopContext.Provider value={{
      products,
      cartItems,
      addToCart,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      updateCartItemSize,
      clearCart,             // <- added here
      getTotalCartAmount,
      getTotalCartItems
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
