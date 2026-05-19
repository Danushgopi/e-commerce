import React, { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import { useNavigate } from "react-router-dom";

const PaymentPage = () => {
  const { getTotalCartAmount, clearCart, cartItems } = useContext(ShopContext);
  const navigate = useNavigate();

  const handlePayment = () => {
    const totalAmount = getTotalCartAmount();

    if (totalAmount === 0) {
      alert("Your cart is empty!");
      return;
    }

    // Optional: check if cart has any valid items
    const hasItems = Object.values(cartItems).some(qty => qty > 0);
    if (!hasItems) {
      alert("No items in cart!");
      return;
    }

    // Show payment success alert first
    alert(`Payment Successful! Total Paid: ₹${totalAmount}`);

    // After alert, clear cart and redirect
    clearCart();
    navigate("/");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Payment</h1>
      <p>Total Amount: ₹{getTotalCartAmount()}</p>
      <button
        onClick={handlePayment}
        disabled={getTotalCartAmount() === 0}
        style={{
          padding: "10px 20px",
          background: getTotalCartAmount() === 0 ? "gray" : "black",
          color: "white",
          cursor: getTotalCartAmount() === 0 ? "not-allowed" : "pointer"
        }}
      >
        Pay Now
      </button>
    </div>
  );
};

export default PaymentPage;
