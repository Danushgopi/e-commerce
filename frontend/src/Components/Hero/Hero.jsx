import React, { useRef } from "react"; // ✅ import useRef
import "./Hero.css";
import hero_image from "../Assets/hero_image.png";
import hand_icon from "../Assets/hand_icon.png";
import arrow_icon from "../Assets/arrow.png";

const Hero = () => {
  const endRef = useRef(null);

  const scrollToEnd = () => {
    endRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="hero">
      <div className="hero-left">
        <h2>NEW ARRIVALS ONLY</h2>
        <div>
          <div className="hero-hand-icon">
            <p>new</p>
            <img src={hand_icon} alt="" />
          </div>
          <p>collections</p>
          <p>for everyone</p>
        </div>
        <button className="hero-latest-btn" onClick={scrollToEnd}>
          <div>Latest Collection</div>
          <img src={arrow_icon} alt="" />
        </button>
      </div>
      <div className="hero-right">
        <img src={hero_image} alt="hero" />
      </div>

      {/* Scroll Target */}
      <div id="page-end-target" ref={endRef} style={{ marginTop: "100vh" }}>
        
      </div>
    </div>
  );
};

export default Hero;
