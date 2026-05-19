import React, { useContext } from "react";
import { ShopContext } from "../../Context/ShopContext";
import { useNavigate } from "react-router-dom";
import "./CartItems.css";
import cross_icon from "../Assets/cart_cross_icon.png";
import { backend_url } from "../../App";

const CartItems = () => {
  const {
    cartItems,
    products,
    removeFromCart,
    updateCartItemSize,
    increaseQuantity,
    decreaseQuantity,
    getTotalCartAmount
  } = useContext(ShopContext);

  const navigate = useNavigate();

  const cartArray = Object.entries(cartItems)
    .filter(([key, qty]) => qty > 0)
    .map(([key, qty]) => {
      const [productId, size] = key.split("_");
      const productInfo = products.find(p => p.id === Number(productId));
      if (!productInfo) return null;
      return { key, productId: Number(productId), size, qty, productInfo };
    })
    .filter(Boolean);

  const subtotal = getTotalCartAmount();

  return (
    <div className="cartitems">
      {cartArray.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <button onClick={() => navigate("/")}>Shop Now</button>
        </div>
      ) : (
        <>
          {cartArray.map(({ key, productInfo, size, qty }) => (
            <div className="cartitem" key={key}>
              <img
                src={productInfo.image.startsWith("http") ? productInfo.image : backend_url + productInfo.image}
                alt={productInfo.name}
                className="cartitem-image"
              />
              <p className="cartitem-name">{productInfo.name}</p>
              <select
                value={size}
                onChange={(e) => updateCartItemSize(key, e.target.value)}
              >
                {["S", "M", "L", "XL", "XXL"].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <p>₹{productInfo.new_price.toFixed(2)}</p>
              <div className="cartitems-quantity-controls">
                <button onClick={() => decreaseQuantity(key)} disabled={qty === 1}>-</button>
                <span>{qty}</span>
                <button onClick={() => increaseQuantity(key)}>+</button>
              </div>
              <p>₹{(productInfo.new_price * qty).toFixed(2)}</p>
              <img
                className="remove-btn"
                src={cross_icon}
                alt="remove"
                onClick={() => removeFromCart(key)}
              />
            </div>
          ))}

          {/* Cart Totals */}
          <div className="cartitems-down">
            <div className="cartitems-total">
              <h1>Cart Totals</h1>
              <div className="cartitems-total-item">
                <p>Subtotal</p>
                <p>₹{subtotal.toFixed(2)}</p>
              </div>
              <hr />
              <div className="cartitems-total-item">
                <h3>Total</h3>
                <h3>₹{subtotal.toFixed(2)}</h3>
              </div>
              <button
                disabled={subtotal === 0}
                onClick={() => navigate("/payment")}
              >
                Proceed to Payment
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CartItems;
