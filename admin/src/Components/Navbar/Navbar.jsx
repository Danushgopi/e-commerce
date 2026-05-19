import React from 'react';
import './Navbar.css';
import logo from '../Assets/logo.png';
import navprofileIcon from '../Assets/nav-profile.svg';

const Navbar = () => {
  return (
    <div className='navbar'>
      {/* Logo + Name */}
      <div className="logo-container">
        <img src={logo} alt="logo" />
        <p>SHOPPY</p>
      </div>

      {/* Profile Icon */}
      <img src={navprofileIcon} className='nav-profile' alt="Profile" />
    </div>
  );
};

export default Navbar;
