import React from 'react';
import './Breadcrums.css';
import arrow_icon from '../Assets/breadcrum_arrow.png';
import { Link } from 'react-router-dom';

const categoryRoutes = {
  mens: '/mens',
  womens: '/womens',
  kids: '/kids',
};

const Breadcrums = ({ product }) => {
  if (!product) return null; // render nothing if product is not passed

  const category = product.category ? product.category.toLowerCase() : 'shop';
  const categoryLink = categoryRoutes[category] || '/shop';
  const productName = product.name || '';

  return (
    <div className='breadcrums'>
      <Link to="/" className="crumb-link">HOME</Link>
      <img src={arrow_icon} alt="" />

      <Link to="/shop" className="crumb-link">SHOP</Link>
      <img src={arrow_icon} alt="" />

      {categoryLink && (
        <>
          <Link to={categoryLink} className="crumb-link">{product.category.toUpperCase()}</Link>
          <img src={arrow_icon} alt="" />
        </>
      )}

      <span className="crumb-active">{productName}</span>
    </div>
  );
};

export default Breadcrums;
