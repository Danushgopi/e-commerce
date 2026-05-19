import React, { useState, useEffect, useContext } from "react";
import { ShopContext } from "../../Context/ShopContext";
import { backend_url, currency } from "../../App";
import "./ProductDisplay.css";

const ProductDisplay = ({ product }) => {
  const { addToCart } = useContext(ShopContext);

  // Hooks MUST always be at the top
  const [mainImage, setMainImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("M");
  const [zoom, setZoom] = useState({ show: false, x: 0, y: 0 });

  // Update mainImage and selectedSize whenever product changes
  useEffect(() => {
    const firstImage = (product?.images && product.images[0]) || product?.image || "";
    setMainImage(firstImage);
    setSelectedSize("M");
  }, [product]);

  // After hooks → we can now safely handle missing product
  if (!product) {
    return (
      <div style={{ textAlign: "center", padding: "40px" }}>
        <h2>Product Not Found</h2>
      </div>
    );
  }

  const handleMouseMove = (e) => {
    const rect = e.target.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoom({ show: true, x, y });
  };

  const handleMouseLeave = () => setZoom({ show: false, x: 0, y: 0 });

  return (
    <div className="productdisplay">
      {/* LEFT SIDE */}
      <div className="productdisplay-left">
        {/* Vertical Thumbnails */}
        <div className="productdisplay-img-list-vertical">
          {product.images?.map((img, i) => (
            <img
              key={i}
              src={backend_url + img}
              alt={`thumb-${i}`}
              className={`thumbnail-img ${mainImage === img ? "selected-thumb" : ""}`}
              onClick={() => setMainImage(img)}
            />
          ))}
        </div>

        {/* Main Image */}
        <div
          className="productdisplay-img"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <img
            className="productdisplay-main-img"
            src={backend_url + mainImage}
            alt={product.name}
          />

          {zoom.show && (
            <div
              className="zoom-lens"
              style={{
                backgroundImage: `url(${backend_url + mainImage})`,
                backgroundPosition: `${zoom.x}% ${zoom.y}%`,
              }}
            />
          )}
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="productdisplay-right">
        <h1>{product.name}</h1>
        <p>{product.description || "No description available."}</p>

        {/* Prices */}
        <div className="productdisplay-prices">
          {product.old_price && (
            <span className="old-price">
              {currency}
              {product.old_price}
            </span>
          )}
          <span className="new-price">
            {currency}
            {product.new_price}
          </span>
        </div>

        {/* Size Selection */}
        <div className="productdisplay-size">
          <label>Select Size: </label>
          {["S", "M", "L", "XL", "XXL"].map((size) => (
            <button
              key={size}
              className={selectedSize === size ? "size-btn selected" : "size-btn"}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </button>
          ))}
        </div>

        {/* Add to Cart */}
        <button
          className="add-to-cart-btn"
          onClick={() => { addToCart(product.id, selectedSize); alert("Added to cart!"); }}
        >
          ADD TO CART
        </button>
      </div>
    </div>
  );
};

export default ProductDisplay;

