import React from "react";
import "../styles/Hero.css";

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <h1>Think. Build. Transform.</h1>
        <p>
          At EZ Frontend, we turn ideas into digital solutions that empower and inspire.
        </p>
        <button className="cta-btn">Let’s Build</button>
      </div>
    </section>
  );
};

export default Hero;