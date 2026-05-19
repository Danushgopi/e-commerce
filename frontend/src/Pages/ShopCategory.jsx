import React, { useEffect, useState } from "react";
import "./CSS/ShopCategory.css";
import dropdown_icon from '../Components/Assets/dropdown_icon.png';
import Item from "../Components/Item/Item";
import { Link } from "react-router-dom";

const ShopCategory = (props) => {
  const [allProducts, setAllProducts] = useState([]);
  const [sortOrder, setSortOrder] = useState(""); // "" | "low" | "high"

  const fetchInfo = () => { 
    fetch('http://localhost:4000/allproducts')
      .then((res) => res.json())
      .then((data) => setAllProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  };

  useEffect(() => {
    fetchInfo();
  }, []);

  // Products of this category
  let categoryProducts = allProducts.filter(
    (item) => item.category === props.category
  );

  // Sorting
  if (sortOrder === "low") {
    categoryProducts.sort((a, b) => a.new_price - b.new_price);
  } else if (sortOrder === "high") {
    categoryProducts.sort((a, b) => b.new_price - a.new_price);
  }

  const totalProducts = allProducts.length; // total count across all categories
  const start = categoryProducts.length === 0 ? 0 : 1;
  const end = categoryProducts.length;

  return (
    <div className="shopcategory">
      <Link to='/mens' style={{ textDecoration: 'none' }}>{props.banner && <img src={props.banner} className="shopcategory-banner" alt="Category Banner" />}</Link>
      
      
      <div className="shopcategory-indexSort">
        <p>
          <span>Showing {start} - {end}</span> out of {totalProducts} Products
        </p>

        <div className="shopcategory-sort">
          <span>Sort by </span>
          <img src={dropdown_icon} alt="Dropdown Icon" />
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            style={{ marginLeft: "5px", padding: "2px 5px", cursor: "pointer" }}
          >
            <option value="">Default</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="shopcategory-products">
        {categoryProducts.length > 0 ? (
          categoryProducts.map((item) => (
            <Item
              id={item.id}
              key={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ))
        ) : (
          <p>No products available in this category.</p>
        )}
      </div>

      <div className="shopcategory-loadmore">
        <Link to='/' style={{ textDecoration: 'none' }}>Explore More</Link>
      </div>
    </div>
  );
};

export default ShopCategory;
