import React from "react";
import ContactForm from "../components/ContactForm";
import "../styles/Home.css";

const Home = () => {
  return (
    <div className="home-container">
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to EZ Labs</h1>
          <p>Innovating with Technology and Imagination</p>
          <button className="hero-btn">Learn More</button>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section">
        <h2>About Us</h2>
        <p>
          EZ Labs builds user-friendly digital experiences — turning complex
          ideas into smart solutions.
        </p>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section">
        <h2>Contact Us</h2>
        <ContactForm />
      </section>
    </div>
  );
};

export default Home;
