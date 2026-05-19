import React from 'react'
import './Footer.css'

import footer_logo from '../Assets/logo_big.png'
import instagram_icon from '../Assets/instagram_icon.png'
import pintrest_icon from '../Assets/pintester_icon.png'
import whatsapp_icon from '../Assets/whatsapp_icon.png'

const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-logo">
        <img src={footer_logo} alt="" />
        <p>SHOPPY</p>
      </div>
      <ul className="footer-links">
        <li onClick={() => alert("Company is staterd newly")}>Company</li>
        <li onClick={() => alert("We are a new e-commerce platform offering a wide range of products Clothing ")}>Products</li>
        <li onClick={() => alert("Our offices are located in Vizag, Chennai, and Hyderabad.")}>Offices</li>
        <li onClick={() => alert("Learn more about our mission and values.")}>About</li>
        <li onClick={() => alert("Get in touch with us for any inquiries or support contact:9999999999")}>Contact</li>
      </ul>
      <div className="footer-social-icons">
  <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
    <div className="footer-icons-container">
      <img src={instagram_icon} alt="Instagram" />
    </div>
  </a>

  <a href="https://www.pinterest.com/" target="_blank" rel="noopener noreferrer">
    <div className="footer-icons-container">
      <img src={pintrest_icon} alt="Pinterest" />
    </div>
  </a>

  <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
    <div className="footer-icons-container">
      <img src={whatsapp_icon} alt="WhatsApp" />
    </div>
  </a>
</div>
      <div className="footer-copyright">
        <hr />
        <p>Copyright @ 2025 - All Right Reserved.</p>
      </div>
    </div>
  )
}

export default Footer
