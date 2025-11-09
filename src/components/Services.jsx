import React from "react";
import "../styles/Services.css";

const services = [
  {
    title: "AI Chatbot Development",
    desc: "Building intelligent chatbots that enhance user interaction and automate support.",
  },
  {
    title: "Blockchain Solutions",
    desc: "Implementing secure and transparent blockchain systems for modern businesses.",
  },
  {
    title: "Mobile App UX Design",
    desc: "Designing user-friendly mobile interfaces for engaging digital experiences.",
  },
];

const Services = () => {
  return (
    <section id="services" className="services-section">
      <h2>Our Services</h2>
      <div className="services-grid">
        {services.map((service, i) => (
          <div className="service-card" key={i}>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;